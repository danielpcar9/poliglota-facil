/* Políglota Fácil v2 — service worker.
   Estrategia: red primero, caché de respaldo. Con conexión siempre
   llega la versión nueva (y se guarda); sin conexión, la app abre
   igual con lo último guardado. Así nadie se queda atrapado en una
   versión vieja. El caché lleva versión y los viejos se borran al
   activar. Si la red tarda demasiado, se sirve el caché para que
   la persona no se quede mirando una pantalla en blanco.

   Los audios van aparte, en su propio caché, que NO se borra con las
   versiones de la app: el de francés pesa casi 30 MB y no debe volver a
   bajarse por cambiar una pantalla. Llevan «?v=huella» en la dirección:
   si la grabación cambia, cambia la dirección. Por eso, lo guardado se
   usa directo, sin preguntarle a la red. */
'use strict';

var CACHE = 'poliglota-facil-v3-31';
// Este nombre no lleva la versión de la app. No cambiarlo: hacerlo
// obligaría a bajar otra vez todos los audios.
var AUDIO_CACHE = 'poliglota-facil-audio';
var FILES = [
  '.',
  'index.html',
  'style.css',
  'app.js',
  'data-fr.js',
  'levels-fr.js',
  'data-en.js',
  'data-it.js',
  'sentences-fr.js',
  'sentences-en.js',
  'sentences-it.js',
  'book-verne-fr.js',
  'songs.js',
  'dictionary.js',
  'audio-index.js',
  'manifest.webmanifest',
  'icon.svg',
  'icon-192.png',
  'icon-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // Uno por uno: si un archivo faltara, los demás igual quedan.
      return Promise.all(FILES.map(function (file) {
        return cache.add(new Request(file, { cache: 'reload' })).catch(function () { /* se guarda al primer uso */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

// Un audio con huella: audio/<algo>.mp3?v=…
function isVersionedAudio(url) {
  return /\.mp3$/.test(url.pathname) && url.searchParams.has('v');
}
// Guarda un audio y quita las grabaciones anteriores de ese mismo archivo.
function keepAudio(cache, request, response) {
  var url = new URL(request.url);
  return cache.put(request, response).then(function () {
    return cache.keys();
  }).then(function (keys) {
    return Promise.all(keys.map(function (k) {
      var u = new URL(k.url);
      return u.pathname === url.pathname && u.href !== url.href ? cache.delete(k) : null;
    }));
  });
}
// Las versiones de antes guardaban los audios junto con la app: los que
// ya tienen huella se pasan al caché de audios antes de borrar lo viejo.
function rescueAudio(name) {
  return Promise.all([caches.open(name), caches.open(AUDIO_CACHE)]).then(function (c) {
    return c[0].keys().then(function (keys) {
      return Promise.all(keys.map(function (request) {
        if (!isVersionedAudio(new URL(request.url))) return null;
        return c[1].match(request).then(function (have) {
          if (have) return null;
          return c[0].match(request).then(function (old) {
            return old && old.status === 200 ? keepAudio(c[1], request, old) : null;
          });
        });
      }));
    });
  }).catch(function () { /* si no cabe, se vuelve a bajar al usarlo */ });
}
// Borra de AUDIO_CACHE cualquier audio que ya no figure en audio-index.js
// (por ejemplo, fr-main.mp3 cuando se partió por nivel). Si no se puede
// leer el índice, no borra nada.
function pruneAudio() {
  return caches.open(CACHE).then(function (appCache) {
    return appCache.match('audio-index.js');
  }).then(function (res) {
    return res ? res.text() : '';
  }).then(function (src) {
    var m = src && src.match(/POLIGLOTA_AUDIO\s*=\s*(\{[\s\S]*\});/);
    if (!m) return null;
    var data = JSON.parse(m[1]);
    var valid = {};
    Object.keys(data).forEach(function (lang) {
      var files = (data[lang] && data[lang].files) || [];
      files.forEach(function (rel) {
        valid[new URL(rel, self.registration.scope).href] = true;
      });
    });
    if (!Object.keys(valid).length) return null;
    return caches.open(AUDIO_CACHE).then(function (audioCache) {
      return audioCache.keys().then(function (keys) {
        return Promise.all(keys.map(function (req) {
          return valid[req.url] ? null : audioCache.delete(req);
        }));
      });
    });
  }).catch(function () { /* fallo seguro: no borrar si falta o falla el índice */ });
}

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        if (name === CACHE || name === AUDIO_CACHE) return null;
        return rescueAudio(name).then(function () { return caches.delete(name); });
      }));
    }).then(function () { return pruneAudio(); })
      .then(function () { return self.clients.claim(); })
  );
});

// Lo guardado primero; si no está, se baja una vez y se queda.
function audioFirst(event) {
  var request = event.request;
  return caches.open(AUDIO_CACHE).then(function (cache) {
    return cache.match(request).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (response && response.status === 200) {
          event.waitUntil(keepAudio(cache, request, response.clone())
            .catch(function () { /* sin espacio: suena igual, solo no se guarda */ }));
        }
        return response;
      });
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isVersionedAudio(url)) {
    // Un pedazo suelto (Range) va directo a la red: no se puede guardar.
    if (!request.headers.has('range')) event.respondWith(audioFirst(event));
    return;
  }

  event.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(request).then(function (cached) {
        var isAudioIndex = /\/audio-index\.js$/.test(url.pathname);
        var network = fetch(request).then(function (response) {
          if (response && response.ok) {
            var putDone = cache.put(request, response.clone()).catch(function () { /* nada */ });
            if (isAudioIndex) {
              event.waitUntil(putDone.then(function () { return pruneAudio(); }));
            }
          }
          return response;
        });

        if (!cached) {
          return network.catch(function () {
            // Sin red y sin caché de eso: si es la página, la guardada.
            if (request.mode === 'navigate') return cache.match('index.html');
            throw new Error('sin conexión');
          });
        }

        // Red primero, pero si en 2.5 s no contesta, lo guardado
        // (y la red sigue en segundo plano actualizando el caché).
        var timeout = new Promise(function (resolve) {
          setTimeout(function () { resolve(cached); }, 2500);
        });
        return Promise.race([network.catch(function () { return cached; }), timeout]);
      });
    })
  );
});
