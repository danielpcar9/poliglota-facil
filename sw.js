/* Políglota Fácil v2 — service worker.
   Estrategia: red primero, caché de respaldo. Con conexión siempre
   llega la versión nueva (y se guarda); sin conexión, la app abre
   igual con lo último guardado. Así nadie se queda atrapado en una
   versión vieja. El caché lleva versión y los viejos se borran al
   activar. Si la red tarda demasiado, se sirve el caché para que
   la persona no se quede mirando una pantalla en blanco. */
'use strict';

var CACHE = 'poliglota-facil-v3-17';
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
        return cache.add(file).catch(function () { /* se guarda al primer uso */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        return name === CACHE ? null : caches.delete(name);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(request).then(function (cached) {
        var network = fetch(request).then(function (response) {
          if (response && response.ok) {
            cache.put(request, response.clone()).catch(function () { /* nada */ });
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
