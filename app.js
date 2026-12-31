/* =========================================================================
   Políglota Fácil v2 — motor de la aplicación
   Idiomas para una persona mayor, en celular, en español y sin prisas:
   una cosa por pantalla, letra grande, audio, avance guardado y
   repaso inteligente. Sin rachas, sin castigos, sin porcentajes.

   Los datos llegan en window.POLIGLOTA_DATA (data-fr.js / data-en.js /
   data-it.js, cargados antes que este archivo). Todo el texto de datos
   se mete al DOM con textContent y los botones con addEventListener,
   así que apóstrofos y comillas nunca rompen nada.
   ========================================================================= */
'use strict';

(function () {

  var DATA = window.POLIGLOTA_DATA || {};
  var LANG_ORDER = ['fr', 'en', 'it'];
  var KEYS = {
    // Avance guiado: un lugar por idioma, uno por libro y uno para «Crear
    // oraciones». «oldProgress» es la clave única de antes: solo se lee una
    // vez, para pasar ese avance al formato nuevo, y no se borra.
    progress: 'poliglota2.progressBy',
    oldProgress: 'poliglota2.progress',
    done: 'poliglota2.done',
    srs: 'poliglota2.srs',
    font: 'poliglota2.font',
    // Avance de «Crear oraciones», SEPARADO del progreso de la lección.
    sentences: 'poliglota2.sentences',
    // Prueba de cada nivel: veces que la hizo y su mejor resultado.
    tests: 'poliglota2.tests',
    // Crucigramas, lecturas del libro y canciones ya terminados.
    finished: 'poliglota2.finished',
    // Las últimas palabras que buscó en «¿Cómo se dice…?».
    searches: 'poliglota2.searches',
    // Fecha de la última copia guardada (no viaja dentro de la copia).
    backup: 'poliglota2.lastBackup'
  };
  var EXTRA = window.POLIGLOTA_EXTRA || {};
  // Libros (p. ej. book-verne-fr.js): cada parte se comporta como un tema.
  var BOOKS = window.POLIGLOTA_BOOKS || {};
  Object.keys(BOOKS).forEach(function (lang) {
    (BOOKS[lang] || []).forEach(function (book) {
      (book.parts || []).forEach(function (part) { part.bookId = book.id; });
    });
  });
  function booksFor(lang) { return BOOKS[lang] || []; }
  function bookById(lang, bookId) {
    var found = null;
    booksFor(lang).forEach(function (b) { if (b.id === bookId) found = b; });
    return found;
  }
  // Temas normales y partes de libros juntos: para buscar por id.
  function allThemes(lang) {
    var out = (DATA[lang] && DATA[lang].themes || []).slice();
    booksFor(lang).forEach(function (b) { out = out.concat(b.parts || []); });
    return out;
  }
  var INTERVALS = [1, 3, 7, 14]; // días del repaso inteligente
  // Niveles del Marco Europeo. Un tema sin «level» es A1.
  var LEVELS = [
    { id: 'A1', icon: '🌱', name: 'Nivel A1 · Principiante', desc: 'Lo básico para el día a día.' },
    { id: 'A2', icon: '🌿', name: 'Nivel A2 · Básico', desc: 'Contar lo que hizo, lo que hará y lo que necesita.' },
    { id: 'B1', icon: '🌳', name: 'Nivel B1 · Intermedio', desc: 'Opinar, aconsejar y platicar con soltura.' }
  ];
  function levelOf(theme) { return theme.level || 'A1'; }
  function levelInfo(id) { return LEVELS.filter(function (l) { return l.id === id; })[0] || LEVELS[0]; }
  function levelsOf(lang) {
    var ths = (DATA[lang] && DATA[lang].themes) || [];
    return LEVELS.map(function (lv) {
      return { info: lv, themes: ths.filter(function (t) { return levelOf(t) === lv.id; }) };
    }).filter(function (x) { return x.themes.length; });
  }

  // Nivel en el que va: el del tema guardado, o el primero sin terminar.
  function currentLevel(lang) {
    var here = getProgress(lang);
    if (here) return levelOf(here.theme);
    var done = storeGet(KEYS.done, {}) || {};
    var groups = levelsOf(lang);
    var open = groups.filter(function (g) {
      return g.themes.some(function (t) { return !done[lang + ':' + t.id]; });
    })[0];
    return (open || groups[groups.length - 1]).info.id;
  }
  /* Temas de un nivel. El nivel en que va se ve abierto; los demás
     quedan plegados tras «Ver nivel A2». Lo que la persona abre se queda
     abierto mientras no cierre la app. */
  var openLevels = {};
  var themesOpen = null; // idioma con la lista de temas abierta
  function levelCards(lang, group, current, drawTheme) {
    var box = stack();
    function fill(into) { group.themes.forEach(function (t) { into.appendChild(drawTheme(t)); }); }
    if (group.info.id === current) { fill(box); return box; }
    var key = lang + ':' + group.info.id;
    var list = stack();
    var toggle = button('btn btn-level', '', function () { openLevels[key] = !openLevels[key]; paint(); });
    function paint() {
      var open = !!openLevels[key];
      if (open && !list.childNodes.length) fill(list);
      list.hidden = !open;
      toggle.textContent = (open ? 'Cerrar nivel ' : 'Ver nivel ') + group.info.id;
      toggle.setAttribute('aria-expanded', String(open));
    }
    paint();
    return add(box, toggle, list);
  }

  var main = document.getElementById('app-main');
  var headerTitle = document.getElementById('header-title');
  var headerSubtitle = document.getElementById('header-subtitle');
  var headerBadge = document.getElementById('header-badge');
  var backBtn = document.getElementById('btn-back');
  var fontBtn = document.getElementById('btn-font');
  var backHandler = null;

  /* ------------------------- Utilidades básicas ------------------------- */

  function langKeys() {
    var keys = LANG_ORDER.filter(function (k) {
      return DATA[k] && Array.isArray(DATA[k].themes) && DATA[k].themes.length;
    });
    Object.keys(DATA).forEach(function (k) {
      if (keys.indexOf(k) === -1 && DATA[k] && Array.isArray(DATA[k].themes) && DATA[k].themes.length) keys.push(k);
    });
    return keys;
  }

  /* ------------------------- Quién practica -------------------------
     Hasta cuatro personas en el mismo celular, cada una con su nombre, su
     avance y su tamaño de letra. Los nombres se escriben en la app y solo
     viven en este celular: { list: [{ id, name }], cur, skipped }.
     La persona 1 usa las claves de siempre («poliglota2.done»), así el
     avance que ya había queda a su nombre; las demás usan «poliglota2-N.». */
  var PEOPLE_KEY = 'poliglota-personas';
  var STORE_PREFIX = 'poliglota2.';
  var MAX_PEOPLE = 4, MAX_NAME = 20;
  var people = (function () {
    var p = null;
    try { p = JSON.parse(window.localStorage.getItem(PEOPLE_KEY) || 'null'); } catch (e) { /* nada */ }
    var list = (p && Array.isArray(p.list) ? p.list : []).filter(function (x) {
      return x && typeof x.id === 'number' && typeof x.name === 'string' && x.name;
    });
    var cur = p && list.some(function (x) { return x.id === p.cur; }) ? p.cur : list.length ? list[0].id : 1;
    return { list: list, cur: cur, skipped: !!(p && p.skipped) };
  })();
  function savePeople() {
    try { window.localStorage.setItem(PEOPLE_KEY, JSON.stringify(people)); } catch (e) { /* sin guardar */ }
  }
  function personById(id) { return people.list.filter(function (x) { return x.id === id; })[0] || null; }
  function myName() { var p = personById(people.cur); return p ? p.name : ''; }
  // «, Nombre» para cerrar una felicitación; sin nombre no agrega nada.
  function callName() { return myName() ? ', ' + myName() : ''; }
  // En los ejercicios, solo en uno de cada tres: siempre cansaría.
  function callSometimes(n) { return n % 3 === 0 ? callName() : ''; }
  function storePrefix() { return people.cur === 1 ? STORE_PREFIX : 'poliglota2-' + people.cur + '.'; }
  function storeKey(key) {
    return key.indexOf(STORE_PREFIX) === 0 ? storePrefix() + key.slice(STORE_PREFIX.length) : key;
  }
  // Mira o cambia lo guardado de otra persona sin cambiar de persona.
  function asPerson(id, fn) {
    var before = people.cur;
    people.cur = id;
    try { return fn(); } finally { people.cur = before; }
  }

  // localStorage a prueba de modo privado: si falla, la app sigue viva.
  function storeGet(key, fallback) {
    try {
      var v = window.localStorage.getItem(storeKey(key));
      return v ? JSON.parse(v) : fallback;
    } catch (e) { return fallback; }
  }
  function storeSet(key, value) {
    try { window.localStorage.setItem(storeKey(key), JSON.stringify(value)); } catch (e) { /* sin guardar, ni modo */ }
  }

  function dateStr(d) {
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }
  function todayStr() { return dateStr(new Date()); }
  function parseDateStr(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function daysSince(str) {
    var d = parseDateStr(str);
    if (!d) return Infinity;
    return Math.floor((parseDateStr(todayStr()) - d) / 86400000);
  }
  var MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
    'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function prettyDate(str) {
    var d = parseDateStr(str);
    return d ? d.getDate() + ' de ' + MONTHS[d.getMonth()] + ' de ' + d.getFullYear() : 'fecha desconocida';
  }
  function inDays(n) {
    var d = new Date();
    d.setDate(d.getDate() + n);
    return dateStr(d);
  }

  /* Azar determinista: la misma semilla siempre da el mismo orden,
     así reanudar una lección cae exactamente en el mismo ejercicio. */
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rngFrom(seed) {
    var a = hashStr(seed);
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleSeeded(arr, seed) {
    var out = arr.slice();
    var rnd = rngFrom(seed);
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  /* ------------------------- Construcción del DOM ------------------------- */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function add(parent) {
    for (var i = 1; i < arguments.length; i++) {
      if (arguments[i]) parent.appendChild(arguments[i]);
    }
    return parent;
  }
  function stack() {
    var s = el('div', 'stack');
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) s.appendChild(arguments[i]);
    return s;
  }
  function button(cls, label, onClick) {
    var b = el('button', cls, label);
    b.type = 'button';
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }
  /* Componente con estado propio: build(draw) se vuelve a pintar
     cuando el ejercicio llama a draw() (acierto, error, revelar…). */
  function mount(build) {
    var box = el('div');
    function draw() {
      box.replaceChildren();
      var n = build(draw);
      if (n) box.appendChild(n);
    }
    draw();
    return box;
  }
  function show(node) {
    node.classList.add('fade-in');
    main.replaceChildren(node);
    window.scrollTo(0, 0);
  }
  /* «depth» dice qué tan adentro está la pantalla (Inicio es 0, un
     idioma es 1, su lección es 2…): lo usa el botón Atrás del celular. */
  function setHeader(title, subtitle, badge, back, depth) {
    headerTitle.textContent = title;
    headerSubtitle.textContent = subtitle || '';
    headerSubtitle.hidden = !subtitle;
    // El dibujo junto a «A+ Letra» parecía un botón que no hacía nada:
    // ya no se muestra arriba (cada pantalla lo lleva en su contenido).
    headerBadge.textContent = '';
    headerBadge.hidden = true;
    backHandler = back || null;
    backBtn.hidden = !back;
    document.getElementById('app-header').classList.toggle('has-back', !!back);
    syncHistory(depth || 0);
  }
  function goBack() {
    stopSpeaking();
    if (backHandler) backHandler();
  }
  backBtn.addEventListener('click', goBack);

  /* ------------------------- Botón Atrás del celular -------------------------
     El historial del navegador lleva una entrada por nivel de pantalla:
     Inicio es la 0 y cada pantalla más adentro suma una. Atrás hace lo
     mismo que «Volver» y solo se sale de la app desde Inicio. Volver a
     pintar la misma pantalla, o pasar al siguiente ejercicio, no agrega
     entradas porque la profundidad no cambia. */
  var navPos = 0;        // entrada del historial donde está el navegador
  var navDepth = 0;      // profundidad de la pantalla que se ve
  var navTimer = null;   // hay un history.go() propio en camino
  var navUnwinding = false;
  var holdReload = false;
  var SAME_KEY = 'poliglota-sigue';
  function samePersonAfterReload() {
    try {
      var v = window.sessionStorage.getItem(SAME_KEY);
      window.sessionStorage.removeItem(SAME_KEY);
      return v === String(people.cur);
    } catch (e) { return false; }
  }
  var hasHistory = !!(window.history && window.history.pushState);
  function historyPos() {
    var st = window.history.state;
    return st && typeof st.pf === 'number' ? st.pf : 0;
  }
  function syncHistory(depth) {
    navDepth = depth;
    if (!hasHistory || navTimer || navUnwinding) return;
    try {
      while (navPos < depth) { window.history.pushState({ pf: navPos + 1 }, ''); navPos++; }
      if (navPos > depth) travel(depth - navPos);
    } catch (e) { hasHistory = false; /* sin historial la app igual funciona */ }
  }
  function travel(n) {
    // Si el navegador no contesta, se deja de esperar (y no se insiste).
    navTimer = setTimeout(function () {
      navTimer = null;
      navPos = historyPos();
      if (updateReady && navDepth === 0) reloadForUpdate();
    }, 1000);
    window.history.go(n);
  }
  function startHistory() {
    if (!hasHistory) return;
    try {
      window.history.scrollRestoration = 'manual';
      // Tras recargar adentro de una pantalla se conserva la posición real
      // e Inicio regresa a la entrada 0. Si aquí se escribiera 0, quedarían
      // entradas viejas detrás y Atrás necesitaría toques de más para salir.
      if (!window.history.state || typeof window.history.state.pf !== 'number') {
        window.history.replaceState({ pf: 0 }, '');
      }
      navPos = historyPos();
    } catch (e) { hasHistory = false; return; }
    window.addEventListener('popstate', function () {
      navPos = historyPos();
      if (navTimer) { // era el regreso que pidió la propia app
        clearTimeout(navTimer); navTimer = null;
        if (updateReady && navDepth === 0 && navPos === 0 && reloadForUpdate()) return;
        syncHistory(navDepth);
        return;
      }
      // «Adelante» no tiene pantalla guardada: se regresa a donde estaba.
      if (navPos > navDepth) { travel(navDepth - navPos); return; }
      navUnwinding = true;
      while (navDepth > navPos && backHandler) {
        var before = navDepth;
        goBack();
        if (navDepth >= before) break;
      }
      navUnwinding = false;
      syncHistory(navDepth);
    });
  }

  function feedbackNode(kind, text, detail) {
    var f = el('div', 'feedback ' + (kind === 'good' ? 'feedback-good' : 'feedback-soft'));
    f.appendChild(el('p', null, text));
    if (detail) f.appendChild(el('p', 'detail', detail));
    return f;
  }
  /* Botón para avanzar: queda fijo abajo de la pantalla, así se ve
     aunque la felicitación o la ayuda empujen el contenido hacia abajo.
     Sin etiqueta propia es «terminó el ejercicio»: lo dice con letras.
     opts.done === false quita ese aviso; opts.inline lo deja en su lugar
     (para «Saltar», que no debe tapar el ejercicio que sigue abierto). */
  function nextButton(label, onClick, opts) {
    opts = opts || {};
    var bar = el('div', opts.inline ? 'next-bar inline' : 'next-bar');
    if (!label && opts.done !== false) bar.appendChild(el('p', 'next-done', '✅ Ejercicio terminado'));
    bar.appendChild(button('btn btn-green btn-next', label || 'Siguiente ejercicio\u00a0➜', onClick));
    return bar;
  }
  function progressNode(current, total, word) {
    var wrap = el('div', 'progress-wrap');
    wrap.appendChild(el('p', 'progress-label', (word || 'Paso') + ' ' + current + ' de ' + total));
    var bar = el('div', 'progress-bar');
    var fill = el('div', 'progress-fill');
    fill.style.width = Math.round((current / total) * 100) + '%';
    bar.appendChild(fill);
    wrap.appendChild(bar);
    return wrap;
  }

  /* ------------------------- Tamaño de la letra ------------------------- */

  var fontLevel = 1;
  function loadFont() {
    fontLevel = storeGet(KEYS.font, 1);
    if ([1, 2, 3].indexOf(fontLevel) === -1) fontLevel = 1;
    applyFont();
  }

  function fontButtonLabel() {
    if (fontLevel === 1) return 'A+  Letra más grande';
    if (fontLevel === 2) return 'A+  Letra todavía más grande';
    return 'A  Letra de tamaño normal';
  }
  function applyFont() {
    document.documentElement.classList.remove('fs-2', 'fs-3');
    if (fontLevel > 1) document.documentElement.classList.add('fs-' + fontLevel);
    fontBtn.textContent = fontLevel === 3 ? 'A Letra' : 'A+ Letra';
    fontBtn.setAttribute('aria-label', fontButtonLabel());
    var homeBtn = document.getElementById('btn-font-home');
    if (homeBtn) homeBtn.textContent = fontButtonLabel();
  }
  function cycleFont() {
    fontLevel = fontLevel === 3 ? 1 : fontLevel + 1;
    storeSet(KEYS.font, fontLevel);
    applyFont();
  }
  fontBtn.addEventListener('click', cycleFont);

  /* ------------------------- Audio (síntesis de voz) ------------------------- */

  var hasTTS = 'speechSynthesis' in window;
  if (hasTTS) {
    try { window.speechSynthesis.getVoices(); } catch (e) { /* nada */ }
  }
  /* ------------------------- Audio grabado -------------------------
     Las frases van grabadas con voces nativas en un mp3 por idioma y
     voz (audio/<idioma>-main.mp3 y -other.mp3, tools/make-sprites.py);
     audio-index.js trae, por hash de la frase, [archivo, inicio, fin].
     Se reproduce solo ese segmento. Si una frase falta o el audio no
     carga, se usa la voz del celular como antes. El sprite se pide con
     fetch para que el service worker lo guarde y suene sin internet. */
  var AUDIO = window.POLIGLOTA_AUDIO || {};
  // FNV-1a de 32 bits sobre UTF-8: el mismo cálculo que tools/make-audio.py.
  function audioHash(text) {
    var bytes = unescape(encodeURIComponent(text));
    var h = 0x811c9dc5;
    for (var i = 0; i < bytes.length; i++) {
      h ^= bytes.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  var activeAudioPart = {}; // idioma → parte abierta ('a1', 'a2', 'b1', 'verne')
  function clipFor(text, code, part) {
    var lang = (code || '').split('-')[0].toLowerCase();
    var a = AUDIO[lang];
    if (!a || !a.clips || !text) return null;
    var h = audioHash(text);
    var main = a.clips[h];
    if (!main || !a.files[main[0]]) return null;
    var chosen = main;
    var extras = a.alt && Array.isArray(a.alt[h]) ? a.alt[h] : null;
    if (extras && extras.length) {
      var cands = [main].concat(extras.filter(function (x) { return x && a.files[x[0]]; }));
      var wantPart = part ? String(part).toLowerCase() : activeAudioPart[lang];
      var match = null;
      if (wantPart) {
        var needle = '/' + lang + '-' + wantPart + '.';
        for (var i = 0; i < cands.length; i++) {
          if (a.files[cands[i][0]].indexOf(needle) !== -1) { match = cands[i]; break; }
        }
      }
      if (!match) {
        for (var j = 0; j < cands.length; j++) {
          var u = a.files[cands[j][0]];
          if (blobUrls[u] || downloads[u]) { match = cands[j]; break; }
        }
      }
      if (match) chosen = match;
    }
    // chosen[3] (opcional): inicio de cada palabra en segundos, contados desde
    // el inicio del segmento; sirve para resaltar el texto exacto.
    return { url: a.files[chosen[0]], ini: chosen[1], fin: chosen[2], words: Array.isArray(chosen[3]) ? chosen[3] : null };
  }
  function hasRecordedAudio(code) {
    var a = AUDIO[(code || '').split('-')[0].toLowerCase()];
    return !!a && !!a.clips && Object.keys(a.clips).length > 0;
  }
  /* Bajar un sprite: una sola descarga por archivo. Si «Escuchar» llega
     mientras la descarga adelantada sigue en camino, espera esa misma en
     vez de pedir el archivo otra vez (el de francés pesa casi 30 MB). */
  var blobUrls = {};       // archivo → ObjectURL ya listo
  var downloads = {};      // archivo → promesa de la descarga en curso
  function setBlob(url, blob) {
    var old = blobUrls[url];
    blobUrls[url] = URL.createObjectURL(blob);
    if (old) URL.revokeObjectURL(old); // el anterior ya no lo usa nadie
    return blobUrls[url];
  }
  function loadSprite(url) {
    if (blobUrls[url]) return Promise.resolve(blobUrls[url]);
    if (downloads[url]) return downloads[url];
    function finished() { delete downloads[url]; }
    downloads[url] = fetch(url).then(function (r) {
      if (!r.ok) throw new Error('sin audio');
      return r.blob();
    }).then(function (blob) { return setBlob(url, blob); });
    downloads[url].then(finished, finished); // si falló, el próximo toque reintenta
    return downloads[url];
  }
  function audioPartOf(theme) {
    if (!theme) return 'a1';
    if (theme.bookId) return String(theme.bookId).toLowerCase();
    return levelOf(theme).toLowerCase();
  }
  function preloadClip(text, code, part) {
    var clip = clipFor(text, code, part);
    if (!clip || !window.fetch) return;
    loadSprite(clip.url).catch(function () { /* sin internet: queda la voz del celular */ });
  }
  // Al entrar a un idioma se baja solo la parte activa (y la otra voz).
  // En idiomas sin partir (en, it) baja -main y -other. Las canciones van aparte.
  function preloadAudio(lang, part) {
    var a = AUDIO[lang];
    if (!a || !window.fetch) return;
    var files = a.files || [];
    var hasMain = files.some(function (u) { return u.indexOf('/' + lang + '-main.') !== -1; });
    var effPart = part ? String(part).toLowerCase() : (!hasMain ? currentLevel(lang).toLowerCase() : null);
    if (effPart) activeAudioPart[lang] = effPart;
    var target = effPart ? '/' + lang + '-' + effPart + '.' : null;
    files.forEach(function (url) {
      if (url.indexOf('-songs.') !== -1) return; // las canciones, al entrar a ellas
      if (!hasMain) {
        var isOther = url.indexOf('/' + lang + '-other.') !== -1;
        var isPart = target && url.indexOf(target) !== -1;
        if (!isOther && !isPart) return;
      }
      loadSprite(url).catch(function () { /* sin internet: queda la voz del celular */ });
    });
  }
  var player = null;
  var playerSrc = null;
  var playToken = 0;
  var stopTimer = null;
  // Si la grabación tarda en empezar, se avisa: así no parece que el
  // botón no hizo nada. Se quita en cuanto suena, falla o se detiene.
  var AUDIO_WAIT_MS = 300;
  var waitTimer = null;
  var waitNote = null;
  function showAudioWait() {
    hideAudioWait();
    waitTimer = setTimeout(function () {
      if (!waitNote) {
        waitNote = el('div', 'audio-wait');
        waitNote.setAttribute('role', 'status');
        document.body.appendChild(waitNote);
      }
      waitNote.textContent = '⏳ Cargando audio…';
      waitNote.hidden = false;
    }, AUDIO_WAIT_MS);
  }
  function hideAudioWait() {
    if (waitTimer) { clearTimeout(waitTimer); waitTimer = null; }
    if (waitNote) waitNote.hidden = true;
  }
  function playClip(clip, rate, fallback) {
    var token = ++playToken;
    var failed = false;
    function fail() {
      if (failed || token !== playToken) return;
      failed = true;
      hideAudioWait();
      fallback();
    }
    /* El corte cuenta desde donde va el audio de verdad. Si se programara
       antes de brincar al segmento, lo que tarde el brinco (se nota en el
       archivo de 30 MB) se le quitaría al final de la frase. */
    function scheduleStop() {
      if (stopTimer) clearTimeout(stopTimer);
      var now = player.seeking ? clip.ini : Math.max(player.currentTime, clip.ini);
      var left = clip.fin - now;
      stopTimer = setTimeout(function () {
        if (token !== playToken || player.paused) return;
        // Si se atoró a medio camino, se espera lo que falte.
        if (player.seeking || player.currentTime < clip.fin - 0.05) { scheduleStop(); return; }
        try { player.pause(); } catch (e) { /* nada */ }
      }, Math.max(0, left / rate) * 1000 + 90);
    }
    function seekAndPlay() {
      if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
      if (token !== playToken) return;
      try {
        player.currentTime = clip.ini;
        player.defaultPlaybackRate = rate;
        player.playbackRate = rate;
        player.preservesPitch = true;
        player.webkitPreservesPitch = true;
        // Parar al fin del segmento: temporizador (se programa cuando ya
        // está sonando, en onplaying) + timeupdate de respaldo.
        player.ontimeupdate = function () {
          if (token === playToken && !player.seeking && player.currentTime >= clip.fin + 0.05) player.pause();
        };
        var pr = player.play();
        if (pr && pr.catch) pr.catch(fail);
      } catch (e) { fail(); }
    }
    function start(src) {
      if (token !== playToken) return;
      try {
        if (!player) player = new Audio();
        player.pause();
        player.onerror = fail;
        player.onplaying = function () {
          if (token !== playToken) return;
          hideAudioWait();
          scheduleStop();
        };
        player.onseeked = function () {
          if (token !== playToken || player.paused) return;
          scheduleStop();
        };
        if (playerSrc !== src) {
          playerSrc = src;
          player.onloadedmetadata = function () { player.onloadedmetadata = null; seekAndPlay(); };
          player.src = src;
        } else {
          seekAndPlay();
        }
      } catch (e) { fail(); }
    }
    showAudioWait();
    if (blobUrls[clip.url]) { start(blobUrls[clip.url]); return; }
    if (!window.fetch || !window.URL || !URL.createObjectURL) { start(clip.url); return; }
    loadSprite(clip.url).then(start).catch(fail);
  }
  function stopSpeaking() {
    playToken++;
    hideAudioWait();
    if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
    if (player) { try { player.pause(); } catch (e) { /* nada */ } }
    if (hasTTS) { try { window.speechSynthesis.cancel(); } catch (e) { /* nada */ } }
  }
  /* ------------------------- Sonidos y «Bravo» -------------------------
     Un «din-don» corto al acertar y uno más festivo al terminar un tema,
     crucigrama, lectura… Los hace el celular (Web Audio), sin archivos.
     La voz que toque después espera a que acabe el sonido.
     Si el nombre de la persona está grabado (tools/lumenon-bravo.py), en
     lo festivo Sylvie y Ben, por turnos, le dicen «Bravo» con su nombre.
     En audio-index.js los nombres van por hash: aquí no se escriben. */
  var SOUND_KEY = 'poliglota2.sounds';
  var BRAVO_VOICES = ['sylvie', 'ben'];
  var bravoTurn = 0;
  var soundCtx = null;
  function soundsOn() { return storeGet(SOUND_KEY, true) !== false; }
  function playNotes(notes) { // [frecuencia, inicio, duración]
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!soundCtx) soundCtx = new AC();
      if (soundCtx.state !== 'running') soundCtx.resume();
      var t0 = soundCtx.currentTime + 0.02;
      notes.forEach(function (n) {
        var osc = soundCtx.createOscillator(), vol = soundCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = n[0];
        vol.gain.setValueAtTime(0.0001, t0 + n[1]);
        vol.gain.exponentialRampToValueAtTime(0.2, t0 + n[1] + 0.02);
        vol.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + n[2]);
        osc.connect(vol);
        vol.connect(soundCtx.destination);
        osc.start(t0 + n[1]);
        osc.stop(t0 + n[1] + n[2] + 0.02);
      });
    } catch (e) { /* el sonido es adorno, nunca debe tumbar la app */ }
  }
  // Lo que sigue al sonido no se dice si entretanto pasó a otra cosa.
  function soundThen(notes, wait, then) {
    stopSpeaking();
    playNotes(notes);
    if (!then) return;
    var token = playToken;
    setTimeout(function () { if (token === playToken) then(); }, wait);
  }
  function rightSound(then) {
    if (!soundsOn()) { if (then) then(); return; }
    soundThen([[659, 0, 0.18], [880, 0.11, 0.32]], 420, then);
  }
  function bravoClip(voice) {
    var first = myName().split(' ')[0].toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
    return first ? clipFor(voice + ':' + first, 'bravo') : null;
  }
  function partySound() {
    if (!soundsOn()) return;
    soundThen([[523, 0, 0.22], [659, 0.13, 0.22], [784, 0.26, 0.22], [1047, 0.39, 0.6]], 950, function () {
      var clip = bravoClip(BRAVO_VOICES[bravoTurn]);
      bravoTurn = (bravoTurn + 1) % BRAVO_VOICES.length;
      if (clip) playClip(clip, 1, function () { /* sin internet: solo el sonido */ });
    });
  }

  /* Elegir la voz más natural del celular para el idioma. Muchos
     celulares tienen varias: las «mejoradas», «premium», «naturales»
     o las de Google suenan casi humanas; las «compactas» y las voces
     de efecto (Eddy, Flo, Grandma…) suenan a robot. El navegador no
     las ordena por calidad, así que se puntúan aquí. */
  var ROBOTIC = /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|espeak)\b/i;
  function voiceScore(v, code) {
    var name = (v.name || '') + ' ' + (v.voiceURI || '');
    var lang = (v.lang || '').toLowerCase().replace('_', '-');
    var score = lang === (code || '').toLowerCase() ? 20 : 10;
    if (/premium/i.test(name)) score += 60;
    if (/enhanced|mejorad|amélior|ameliore|migliorat/i.test(name)) score += 50;
    if (/natural|neural/i.test(name)) score += 55;
    if (/siri/i.test(name)) score += 45;
    if (/google/i.test(name)) score += 30;
    if (/compact/i.test(name)) score -= 15;
    if (ROBOTIC.test(name)) score -= 100;
    return score;
  }
  var voiceCache = {};
  if (hasTTS && window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener('voiceschanged', function () { voiceCache = {}; });
  }
  function bestVoice(code) {
    if (!code) return null;
    if (voiceCache[code] !== undefined) return voiceCache[code];
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { /* nada */ }
    var prefix = code.split('-')[0].toLowerCase();
    var best = null, bestScore = -Infinity;
    voices.forEach(function (v) {
      if (!v.lang || v.lang.toLowerCase().indexOf(prefix) !== 0) return;
      var sc = voiceScore(v, code);
      if (sc > bestScore) { best = v; bestScore = sc; }
    });
    if (voices.length) voiceCache[code] = best; // sin lista aún: no se guarda
    return best;
  }
  /* speak(texto, idioma, velocidad, sigue): «sigue» es opcional y
     recibe qué palabra se está diciendo (onWord), qué tan abierta va la
     boca del avatar (onMouth, de 0 a 1) y cuándo termina (onEnd). */
  function speak(text, code, rate, follow) {
    if (!text) return;
    stopSpeaking();
    var clip = clipFor(text, code);
    if (clip) {
      // 0.95 = normal, 0.65 = lento: la grabación ya va pausada, así que
      // lo normal suena a su velocidad y lo lento un poco más despacio.
      playClip(clip, rate && rate < 0.8 ? 0.75 : 1, function () { speakTTS(text, code, rate, follow); });
      if (follow) followClip(text, code, clip, follow); // después: playClip cambia playToken
      return;
    }
    speakTTS(text, code, rate, follow);
  }
  function speakTTS(text, code, rate, follow) {
    if (!hasTTS || !text) { if (follow) endFollow(); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = code || 'es-MX';       // se intenta aunque no haya voz exacta
      u.rate = rate || 0.95;
      u.pitch = 1;
      var voice = bestVoice(code);
      if (voice) u.voice = voice;
      if (follow) followTTS(text, code, u, follow);
      window.speechSynthesis.speak(u);
    } catch (e) { /* el audio es ayuda, nunca debe tumbar la app */ }
  }
  /* Pausa del lector. pauseSpeaking() calla la voz y devuelve en qué
     segundo iba la grabación (null si era la voz del celular).
     speakFrom() sigue desde ahí: con grabación, desde ese segundo; con
     la voz del celular, desde la palabra «fromWord» (la voz del celular
     no sabe pausar bien en Android, así que vuelve a empezar desde esa
     palabra y el resaltado se corre para que cuadre). */
  function pauseSpeaking() {
    var at = null;
    if (player && playerSrc != null && !player.paused) at = player.currentTime;
    stopSpeaking();
    return at;
  }
  function speakFrom(text, code, rate, follow, fromTime, fromWord) {
    stopSpeaking();
    var lang = (code || '').split('-')[0].toLowerCase();
    var words = speechChunks(text, lang).filter(function (c) { return c.word; });
    var w = words[fromWord > 0 ? fromWord : 0];
    var offset = w ? fromWord : 0;
    var rest = w ? text.slice(w.at) : text;
    var shifted = follow && {
      onWord: function (i) { follow.onWord(i >= 0 ? i + offset : i); },
      onMouth: follow.onMouth, onEnd: follow.onEnd, awake: follow.awake
    };
    var clip = clipFor(text, code);
    if (clip) {
      var from = fromTime != null && fromTime > clip.ini && fromTime < clip.fin
        ? Math.max(clip.ini, fromTime - 0.15) : clip.ini;
      var part = { url: clip.url, ini: from, fin: clip.fin, words: clip.words };
      playClip(part, rate && rate < 0.8 ? 0.75 : 1, function () { speakTTS(rest, code, rate, shifted); });
      if (follow) followClip(text, code, clip, follow); // el resaltado mira el segundo real
      return;
    }
    speakTTS(rest, code, rate, shifted);
  }

  /* ------------------------- Seguir la voz -------------------------
     Para el lector con avatar: saber qué palabra va diciendo la voz.
     Con audio grabado se mira el tiempo real del reproductor; con la
     voz del celular, el tiempo desde que empezó (y, si el celular avisa
     de cada palabra, se re-sincroniza con ese aviso). Si el índice de
     audio no trae los tiempos de cada palabra, se reparten según las
     sílabas y las pausas de la puntuación: en frases cortas cuadra bien
     y en textos largos puede ir una palabra adelante o atrás. */
  var VOWEL_GROUPS = /[aeiouyàâäéèêëîïôöùûüœæ]+/g;
  function syllables(word, lang) {
    // Las cifras se dicen largas: «1866» = «mille huit cent soixante-six».
    var digits = (word.match(/[0-9]/g) || []).length;
    if (digits) return Math.max(1, Math.round(digits * 1.5));
    var w = word.toLowerCase().replace(/[^a-zà-ÿœæ]/g, '');
    var m = w.match(VOWEL_GROUPS);
    var n = m ? m.length : 1;
    // La «e» final casi no suena en francés ni en inglés (« lettre », « make »).
    if ((lang === 'fr' || lang === 'en') && n > 1 && /[^aeiouyàâäéèêëîïôöùûü]es?$/.test(w)) n--;
    return Math.max(1, n);
  }
  // Trozos del texto separados por espacios. Un trozo con letras o
  // números es una palabra (la que se resalta); la puntuación suelta
  // («:», «»», «!») solo cuenta como pausa.
  function speechChunks(text, lang) {
    var out = [], re = /\S+/g, m;
    while ((m = re.exec(text))) {
      var t = m[0];
      var isWord = /[0-9A-Za-zÀ-ÿœŒæÆ]/.test(t);
      var pause = /[.!?…]["»”)]*$/.test(t) ? 1.6 : /[,;:]["»”)]*$/.test(t) ? 0.9 : 0;
      out.push({ text: t, at: m.index, word: isWord, syl: isWord ? syllables(t, lang) : 0, pause: pause });
    }
    return out;
  }
  // Reparte «total» segundos entre las palabras: [[inicio, fin], …].
  function estimateTimes(chunks, total) {
    var units = 0;
    chunks.forEach(function (c) { units += c.syl + c.pause; });
    var k = total / Math.max(units, 1), t = 0, out = [];
    chunks.forEach(function (c) {
      if (c.word) { out.push([t, t + c.syl * k]); t += c.syl * k; }
      t += c.pause * k;
    });
    return out;
  }
  function wordSyllables(chunks) {
    return chunks.filter(function (c) { return c.word; }).map(function (c) { return c.syl; });
  }
  /* La pantalla no se apaga mientras se oye una lectura o una canción.
     El permiso se pierde al salir de la app: se pide otra vez al volver. */
  var awakeWanted = false, awakeLock = null, awakeAsking = false;
  function keepAwake(on) {
    awakeWanted = on;
    if (!on) {
      if (awakeLock) { var l = awakeLock; awakeLock = null; l.release().catch(function () { /* ya estaba suelta */ }); }
      return;
    }
    if (awakeLock || awakeAsking || !navigator.wakeLock || document.visibilityState !== 'visible') return;
    awakeAsking = true;
    navigator.wakeLock.request('screen').then(function (l) {
      awakeAsking = false;
      awakeLock = l;
      l.addEventListener('release', function () { if (awakeLock === l) awakeLock = null; });
      if (!awakeWanted) keepAwake(false);
    }).catch(function () { awakeAsking = false; /* batería baja o sin permiso: se apaga como siempre */ });
  }
  document.addEventListener('visibilitychange', function () { if (awakeWanted) keepAwake(true); });

  var following = null;
  function endFollow() {
    var f = following;
    following = null;
    keepAwake(false);
    if (f) { f.follow.onMouth(0); f.follow.onEnd(); }
  }
  // Bucle de dibujo: en cada cuadro pregunta el tiempo (now) y avisa de
  // la palabra y de la boca. Se detiene si cambia el audio (playToken).
  function runFollow(f) {
    if (following && following !== f) following = null; // el anterior se calla sin avisar
    following = f;
    keepAwake(!!f.follow.awake);
    var last = -2;
    var startedAt = Date.now();
    function frame() {
      if (following !== f) return;
      if (f.token !== playToken || f.done() || Date.now() - startedAt > f.maxMs) { endFollow(); return; }
      var t = f.now();
      if (t != null) {
        var i = -1, mouth = 0;
        for (var j = 0; j < f.times.length && t >= f.times[j][0]; j++) i = j;
        if (i >= 0 && t < f.times[i][1]) {
          var w = f.times[i];
          var ph = (t - w[0]) / Math.max(w[1] - w[0], 0.05) * (f.syl[i] || 1);
          mouth = Math.abs(Math.sin(Math.PI * ph));
        }
        if (i !== last) { last = i; f.follow.onWord(i); }
        f.follow.onMouth(mouth);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function followClip(text, code, clip, follow) {
    var lang = (code || '').split('-')[0].toLowerCase();
    var chunks = speechChunks(text, lang);
    var dur = clip.fin - clip.ini;
    var times;
    var n = wordSyllables(chunks).length;
    if (clip.words && clip.words.length === n) {
      times = clip.words.map(function (st, i) {
        var next = i + 1 < n ? clip.words[i + 1] : dur;
        return [st, Math.max(st + 0.05, next - 0.04)];
      });
    } else {
      // El segmento trae un poco de silencio al principio y al final.
      times = estimateTimes(chunks, Math.max(dur - 0.2, 0.2)).map(function (w) {
        return [w[0] + 0.08, w[1] + 0.08];
      });
    }
    var started = false;
    runFollow({
      token: playToken, follow: follow, times: times, syl: wordSyllables(chunks),
      maxMs: (dur / 0.75 + 15) * 1000,
      now: function () {
        if (!player || playerSrc == null) return null;
        var t = player.currentTime - clip.ini;
        if (t < -0.05 || t > dur + 0.3) return null; // aún no llega al segmento
        if (!player.paused) started = true;
        return started ? t : null;
      },
      done: function () { return started && (player.paused || player.currentTime >= clip.fin); }
    });
  }
  function followTTS(text, code, u, follow) {
    var lang = (code || '').split('-')[0].toLowerCase();
    var chunks = speechChunks(text, lang);
    // Unas 4.6 sílabas por segundo a velocidad normal (0.95).
    var units = 0;
    chunks.forEach(function (c) { units += c.syl + c.pause; });
    var total = units / (4.6 * (u.rate / 0.95));
    var times = estimateTimes(chunks, total);
    var wordAt = chunks.filter(function (c) { return c.word; }).map(function (c) { return c.at; });
    var t0 = Date.now(), ended = false;
    u.onstart = function () { t0 = Date.now(); };
    u.onend = u.onerror = function () { ended = true; };
    u.onboundary = function (e) {
      if (e.name && e.name !== 'word') return;
      var i = -1;
      for (var j = 0; j < wordAt.length && wordAt[j] <= e.charIndex; j++) i = j;
      if (i >= 0) t0 = Date.now() - times[i][0] * 1000; // re-sincroniza
    };
    runFollow({
      token: playToken, follow: follow, times: times, syl: wordSyllables(chunks),
      maxMs: (total * 2 + 6) * 1000,
      now: function () { return (Date.now() - t0) / 1000; },
      done: function () { return ended; }
    });
  }
  /* ¿Tiene el celular una voz para este idioma? null = todavía no se
     sabe (algunos navegadores cargan la lista de voces un poco después). */
  var onVoicesReady = null;
  if (hasTTS && window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener('voiceschanged', function () {
      if (onVoicesReady) onVoicesReady();
    });
  }
  function hasVoiceFor(code) {
    if (!hasTTS) return false;
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { /* nada */ }
    if (!voices.length) return null;
    var prefix = (code || '').split('-')[0].toLowerCase();
    return voices.some(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf(prefix) === 0;
    });
  }
  function voiceHelpLines() {
    var ua = navigator.userAgent || '';
    var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var android = /Android/.test(ua);
    var lines = [];
    if (ios || !android) {
      lines.push('📱 En iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → elija el idioma y descargue una voz.');
    }
    if (android || !ios) {
      lines.push('🤖 En Android: Ajustes → busque «Texto a voz» → Motor de Google → ⚙️ → Instalar datos de voz → elija el idioma.');
    }
    lines.push('Después cierre esta aplicación y vuelva a abrirla.');
    return lines;
  }
  // Aviso que aparece solo si falta la voz. Si el navegador todavía no
  // sabe qué voces hay, espera a que avise y entonces decide.
  // «always»: también avisa si el idioma tiene grabaciones (el diccionario usa
  // la voz del celular).
  function voiceNotice(L, always) {
    var box = el('div');
    if (!always && hasRecordedAudio(L.code)) return box; // con audio grabado no hace falta la voz del celular
    function fill() {
      if (box.childNodes.length) return;
      var ok = hasVoiceFor(L.code);
      if (ok !== false) return;
      var lang = L.name.toLowerCase();
      box.appendChild(mount(function (draw) {
        var c = el('div', 'note-card');
        c.appendChild(el('p', 'note-title', hasTTS
          ? '🔇 Su celular no tiene la voz en ' + lang
          : '🔇 Este navegador no puede leer en voz alta'));
        c.appendChild(el('p', null, hasTTS
          ? 'Sin esa voz, el audio puede no sonar o sonar con otro acento. Se arregla una sola vez.'
          : 'Pruebe abrir la aplicación en Chrome (Android) o en Safari (iPhone).'));
        if (hasTTS) {
          if (box.helpOpen) {
            var list = el('div', 'stack voice-help');
            voiceHelpLines().forEach(function (t) { list.appendChild(el('p', null, t)); });
            c.appendChild(list);
          } else {
            var help = button('btn', '¿Cómo la instalo?', function () { box.helpOpen = true; draw(); });
            help.style.marginTop = '.8rem';
            c.appendChild(help);
          }
        }
        return c;
      }));
    }
    fill();
    if (hasTTS && hasVoiceFor(L.code) === null) onVoicesReady = fill;
    return box;
  }
  function audioRow(text, code) {
    if (!hasTTS && !clipFor(text, code)) { var none = el('div'); none.hidden = true; return none; }
    var row = el('div', 'btn-row');
    row.appendChild(button('btn btn-primary', '🔊 Escuchar', function () { speak(text, code, 0.95); }));
    row.appendChild(button('btn', '🐢 Lento', function () { speak(text, code, 0.65); }));
    return row;
  }

  /* ------------------------- Repaso inteligente (SRS) ------------------------- */

  function getSRS() {
    var s = storeGet(KEYS.srs, {});
    return (s && typeof s === 'object') ? s : {};
  }
  function srsKey(lang, themeId, cw) { return lang + '|' + themeId + '|' + cw; }

  /* known=false  → mañana, desde cero.
     known en lección → sabida, vuelve mañana (sin bajar lo ya avanzado).
     known en repaso  → sube un escalón: 1 → 3 → 7 → 14 días. */
  function markWord(lang, theme, word, known, fromLesson) {
    var srs = getSRS();
    var key = srsKey(lang, theme.id, word.cw);
    var old = srs[key] || null;
    var stage;
    if (!known) {
      stage = 0;
    } else if (fromLesson) {
      stage = old ? (old.stage || 0) : 0;
    } else {
      stage = Math.min((old ? (old.stage || 0) : 0) + 1, INTERVALS.length - 1);
    }
    srs[key] = { stage: stage, due: inDays(INTERVALS[stage]), known: !!known };
    storeSet(KEYS.srs, srs);
  }

  /* Falló la palabra en el quiz de imagen o en el crucigrama: vuelve
     mañana, desde cero, aunque estuviera para dentro de 14 días. Si ya le
     tocaba hoy (o estaba atrasada), se queda en lo de hoy.
     Con soft=true (crucigramas sueltos), una palabra ya dominada
     (7 o 14 días) baja dos escalones sin quitarla de «ya sabe». Se llama
     una vez por pregunta: un segundo toque equivocado no baja más. */
  function missWord(lang, theme, word, soft) {
    var key = srsKey(lang, theme.id, word.cw);
    var old = getSRS()[key];
    if (soft && old && old.known && (old.stage || 0) >= 2) {
      var stage = Math.max(0, (old.stage || 0) - 2);
      var due = inDays(INTERVALS[stage]);
      if (old.due && old.due < due) due = old.due;
      var srs = getSRS();
      srs[key] = { stage: stage, due: due, known: true };
      storeSet(KEYS.srs, srs);
      return;
    }
    markWord(lang, theme, word, false, false);
    if (old && old.due && old.due < inDays(1)) {
      var srs2 = getSRS();
      srs2[key].due = old.due;
      storeSet(KEYS.srs, srs2);
    }
  }

  function srsEntries() {
    var srs = getSRS();
    var out = [];
    Object.keys(srs).forEach(function (key) {
      var p = key.split('|');
      if (p.length !== 3 || !DATA[p[0]]) return;
      var L = DATA[p[0]];
      var theme = null, word = null;
      allThemes(p[0]).forEach(function (t) { if (t.id === p[1]) theme = t; });
      if (!theme) return;
      theme.words.forEach(function (w) { if (w.cw === p[2]) word = w; });
      if (!word) return;
      out.push({ lang: p[0], L: L, theme: theme, word: word, rec: srs[key] });
    });
    return out;
  }
  function dueEntries(entries) {
    var today = todayStr();
    return entries
      .filter(function (e) { return e.rec && e.rec.due && e.rec.due <= today; })
      .sort(function (a, b) {
        return a.rec.due < b.rec.due ? -1 : a.rec.due > b.rec.due ? 1 :
          (a.lang + a.theme.id).localeCompare(b.lang + b.theme.id);
      });
  }

  /* ------------------------- Crucigrama -------------------------
     Intenta un cruce de verdad: prueba todas las combinaciones de 5
     palabras (56 con 8), cada palabra como base acostada y dos
     estrategias de colocación (compacta / más cruces). En cada paso
     coloca la palabra con menos lugares posibles, para no atascarse.
     Reglas limpias: las letras que se cruzan coinciden, nada queda
     pegado de lado ni encimado, y antes/después de cada palabra va
     vacío. Se queda con el tablero más compacto y angosto.
     Si ningún tema cruzara limpio, filas claras alineadas: nunca algo
     roto. Todo determinista, sin teclado: se toca la respuesta. */

  function cellMap(placements) {
    var cells = new Map();
    placements.forEach(function (p) {
      for (var i = 0; i < p.cw.length; i++) {
        var r = p.r + (p.dir === 'V' ? i : 0);
        var c = p.c + (p.dir === 'H' ? i : 0);
        cells.set(r + ',' + c, p.cw[i]);
      }
    });
    return cells;
  }
  function canPlace(cells, cw, r, c, dir) {
    var dr = dir === 'V' ? 1 : 0, dc = dir === 'H' ? 1 : 0;
    if (cells.has((r - dr) + ',' + (c - dc))) return 0;
    if (cells.has((r + dr * cw.length) + ',' + (c + dc * cw.length))) return 0;
    var crossings = 0;
    for (var i = 0; i < cw.length; i++) {
      var cr = r + dr * i, cc = c + dc * i;
      var ex = cells.get(cr + ',' + cc);
      if (ex) {
        if (ex !== cw[i]) return 0;
        crossings++;
      } else if (cells.has((cr + dc) + ',' + (cc + dr)) || cells.has((cr - dc) + ',' + (cc - dr))) {
        return 0; // quedaría pegada de lado a otra palabra
      }
    }
    return crossings;
  }
  function bbox(placements) {
    var minR = 1e9, maxR = -1e9, minC = 1e9, maxC = -1e9;
    placements.forEach(function (p) {
      var endR = p.r + (p.dir === 'V' ? p.cw.length - 1 : 0);
      var endC = p.c + (p.dir === 'H' ? p.cw.length - 1 : 0);
      minR = Math.min(minR, p.r); maxR = Math.max(maxR, endR);
      minC = Math.min(minC, p.c); maxC = Math.max(maxC, endC);
    });
    return { minR: minR, minC: minC, rows: maxR - minR + 1, cols: maxC - minC + 1 };
  }
  function crossCandidates(cells, item) {
    var seen = {}, out = [];
    ['H', 'V'].forEach(function (dir) {
      for (var i = 0; i < item.cw.length; i++) {
        cells.forEach(function (letter, key) {
          if (letter !== item.cw[i]) return;
          var parts = key.split(',');
          var r = Number(parts[0]), c = Number(parts[1]);
          var sr = dir === 'V' ? r - i : r;
          var sc = dir === 'H' ? c - i : c;
          var id = dir + '|' + sr + '|' + sc;
          if (seen[id]) return;
          seen[id] = true;
          var crossings = canPlace(cells, item.cw, sr, sc, dir);
          if (crossings > 0) {
            out.push({ wi: item.wi, cw: item.cw, r: sr, c: sc, dir: dir, crossings: crossings });
          }
        });
      }
    });
    return out;
  }
  function tryCombo(combo, baseIndex, strategy) {
    var base = combo[baseIndex];
    var placements = [{ wi: base.wi, cw: base.cw, r: 0, c: 0, dir: 'H', crossings: 0 }];
    var remaining = combo.filter(function (_, i) { return i !== baseIndex; });
    while (remaining.length) {
      var cells = cellMap(placements);
      var options = [];
      remaining.forEach(function (item) {
        var cands = crossCandidates(cells, item);
        if (cands.length) options.push({ item: item, cands: cands });
      });
      if (!options.length) return null;
      // Primero la palabra con menos lugares posibles (la más difícil).
      options.sort(function (a, b) {
        return a.cands.length - b.cands.length || b.item.cw.length - a.item.cw.length;
      });
      var chosen = options[0];
      chosen.cands.sort(function (a, b) {
        function score(p) {
          var b2 = bbox(placements.concat([p]));
          var area = b2.rows * b2.cols;
          return strategy === 0
            ? area + b2.cols * 2 - p.crossings * 4
            : area - p.crossings * 16 + b2.cols;
        }
        return score(a) - score(b);
      });
      placements.push(chosen.cands[0]);
      remaining = remaining.filter(function (x) { return x.wi !== chosen.item.wi; });
    }
    return placements;
  }
  function combinations(arr, n) {
    if (n >= arr.length) return [arr.slice()];
    var out = [];
    (function rec(start, picked) {
      if (picked.length === n) { out.push(picked.slice()); return; }
      for (var i = start; i <= arr.length - (n - picked.length); i++) {
        picked.push(arr[i]); rec(i + 1, picked); picked.pop();
      }
    })(0, []);
    return out;
  }
  function buildCrossword(theme, max) {
    var words = theme.words.map(function (w, i) {
      return { wi: i, cw: String(w.cw || '').toUpperCase().replace(/[^\p{L}]/gu, '') };
    }).filter(function (x) { return x.cw.length >= 2; });
    var want = Math.min(max || 5, words.length);
    var best = null, bestScore = Infinity;

    combinations(words, want).forEach(function (combo) {
      for (var b = 0; b < combo.length; b++) {
        for (var s = 0; s < 2; s++) {
          var placements = tryCombo(combo, b, s);
          if (!placements) continue;
          var box = bbox(placements);
          // Compacto y, sobre todo, angosto: es para celular.
          var score = box.rows * box.cols + box.cols * 2 + Math.max(0, box.cols - 9) * 25;
          if (score < bestScore) { bestScore = score; best = placements; }
        }
      }
    });

    if (best) {
      var box2 = bbox(best);
      best.forEach(function (p) { p.r -= box2.minR; p.c -= box2.minC; });
      return { mode: 'grid', placements: best, rows: box2.rows, cols: box2.cols };
    }
    // Respaldo digno: filas claras con las palabras más cortas.
    var rows = words.slice()
      .sort(function (a, b) { return a.cw.length - b.cw.length || a.wi - b.wi; })
      .slice(0, want)
      .sort(function (a, b) { return a.wi - b.wi; })
      .map(function (x, i) { return { wi: x.wi, cw: x.cw, r: i, c: 0, dir: 'H', crossings: 0 }; });
    return { mode: 'rows', placements: rows, rows: rows.length, cols: Math.max.apply(null, rows.map(function (p) { return p.cw.length; })) };
  }

  /* ------------------------- Pasos de una lección ------------------------- */

  var derivedCache = {};
  function derivedFor(lang, theme) {
    var key = lang + '|' + theme.id;
    if (derivedCache[key]) return derivedCache[key];
    var indices = theme.words.map(function (_, i) { return i; });
    var derived = {
      quiz: shuffleSeeded(indices, key + '|quiz').slice(0, Math.min(4, indices.length)),
      cross: buildCrossword(theme),
      // En la lección, un crucigrama corto (3 palabras) para no alargar el
      // final; el completo queda en la sección «Crucigramas».
      crossLesson: buildCrossword(theme, 3)
    };
    derivedCache[key] = derived;
    return derived;
  }

  function lessonSteps(lang, theme) {
    var d = derivedFor(lang, theme);
    var steps = [];
    theme.words.forEach(function (_, i) { steps.push({ type: 'card', i: i }); });
    d.quiz.forEach(function (wi) { steps.push({ type: 'quiz', i: wi }); });
    if (theme.grammar) steps.push({ type: 'grammar' });
    if (theme.reading) steps.push({ type: 'reading' });
    if (theme.blank) steps.push({ type: 'blank' });
    if (theme.build) steps.push({ type: 'build' });
    if (theme.complex) steps.push({ type: 'complex' });
    if (theme.conversation && theme.conversation.turns && theme.conversation.turns.length) {
      theme.conversation.turns.forEach(function (_, i) { steps.push({ type: 'turn', i: i }); });
      steps.push({ type: 'mic' });
    }
    if (theme.note) steps.push({ type: 'note' });
    d.crossLesson.placements.forEach(function (_, i) { steps.push({ type: 'cross', i: i }); });
    steps.push({ type: 'closing' });
    return steps;
  }

  /* Avance guiado. Cada idioma y cada libro guarda su propio paso, así
     cambiar de uno a otro no borra dónde iba en el primero:
     { by: { fr: {lang, themeId, step, at}, en: …, 'libro:verne': …,
             oraciones: … } }
     «at» dice cuál fue el último usado (el de «Seguir donde iba»). */
  var SENT_SLOT = 'oraciones';
  function bookSlot(bookId) { return 'libro:' + bookId; }
  function slotFor(lang, theme) { return theme.bookId ? bookSlot(theme.bookId) : lang; }
  function progressSlots() {
    var all = storeGet(KEYS.progress, null);
    return all && all.by && typeof all.by === 'object' ? all.by : {};
  }
  function saveProgress(slot, lang, themeId, step) {
    var by = progressSlots();
    var last = 0;
    Object.keys(by).forEach(function (k) { if (by[k] && by[k].at > last) last = by[k].at; });
    // Siempre mayor que los demás, aunque el reloj del celular se atrase.
    by[slot] = { lang: lang, themeId: themeId, step: step, at: Math.max(Date.now(), last + 1) };
    storeSet(KEYS.progress, { by: by });
  }
  function clearProgress(slot) {
    var by = progressSlots();
    delete by[slot];
    storeSet(KEYS.progress, { by: by });
  }
  /* Palabras repetidas que se quitaron de dos partes del libro (la misma
     ya se aprende en otra). Lo que la persona llevaba en el repaso se pasa
     a la que queda; si tiene las dos, se queda la que toca antes. */
  var MOVED_WORDS = [
    { from: 'fr|verne-perles|REQUIN', to: 'fr|verne-foret|REQUIN', theme: 'verne-perles', index: 3 },
    { from: 'fr|verne-pole|AIR', to: 'fr|verne-chasse|AIR', theme: 'verne-pole', index: 3 }
  ];
  function migrateWords() {
    var srs = getSRS(), changed = false;
    MOVED_WORDS.forEach(function (m) {
      var a = srs[m.from], b = srs[m.to];
      if (!a) return;
      if (!b || (a.due || '') < (b.due || '')) srs[m.to] = a;
      delete srs[m.from];
      changed = true;
    });
    if (changed) storeSet(KEYS.srs, srs);
  }
  // Pasa el avance de la clave única de antes a su lugar nuevo. Corre al
  // abrir la app y al recuperar una copia vieja; si ya se hizo, no hace nada.
  function migrateProgress() {
    if (storeGet(KEYS.progress, null)) return;
    var old = storeGet(KEYS.oldProgress, null);
    var theme = old && DATA[old.lang] ? themeById(old.lang, old.themeId) : null;
    if (!theme || typeof old.step !== 'number') return;
    // Esas dos partes tienen una tarjeta menos: el paso se recorre uno.
    var step = old.step;
    MOVED_WORDS.forEach(function (m) { if (m.theme === theme.id && step > m.index) step--; });
    saveProgress(slotFor(old.lang, theme), old.lang, theme.id, step);
  }
  function getProgress(slot) {
    var p = progressSlots()[slot];
    if (!p || !DATA[p.lang]) return null;
    var theme = themeById(p.lang, p.themeId);
    if (!theme || typeof p.step !== 'number') return null;
    var total = (slot === SENT_SLOT ? sentenceList(p.lang, theme) : lessonSteps(p.lang, theme)).length;
    if (p.step < 0 || p.step >= total) return null;
    return { slot: slot, lang: p.lang, theme: theme, step: p.step, total: total, at: p.at || 0 };
  }
  function lastProgress() {
    return Object.keys(progressSlots()).map(getProgress).filter(Boolean)
      .sort(function (a, b) { return b.at - a.at; })[0] || null;
  }

  /* ------------------------- Pantalla de inicio ------------------------- */

  // «✓ Listo» para los ejercicios que no son la lección guiada:
  // kind es 'cross', 'read', 'song', 'card' o 'sent' (Crear oraciones).
  function isFinished(kind, lang, id) {
    return !!(storeGet(KEYS.finished, {}) || {})[kind + ':' + lang + ':' + id];
  }
  function markFinished(kind, lang, id) {
    var f = storeGet(KEYS.finished, {}) || {};
    if (f[kind + ':' + lang + ':' + id]) return;
    f[kind + ':' + lang + ':' + id] = true;
    storeSet(KEYS.finished, f);
  }
  function arrowOrDone(kind, lang, id) {
    return isFinished(kind, lang, id) ? el('span', 'done-mark', '✓ Listo') : el('span', 'arrow', '➜');
  }

  function pickCard(icon, name, desc, right, onClick) {
    var b = el('button', desc ? 'pick' : 'pick pick-line');
    b.type = 'button';
    b.appendChild(el('span', 'big-icon', icon));
    var grow = el('span', 'grow');
    grow.appendChild(el('span', 'name', name));
    if (desc) grow.appendChild(el('div', 'desc', desc));
    b.appendChild(grow);
    if (right) b.appendChild(right);
    b.addEventListener('click', onClick);
    return b;
  }

  var updateReady = false; // hay una versión nueva esperando a Inicio

  function cleanName(v) {
    return String(v || '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME).trim();
  }
  function addPerson(name) {
    var id = 1;
    while (personById(id)) id++;
    people.list.push({ id: id, name: name });
    people.skipped = false;
    savePeople();
    return id;
  }
  function switchPerson(id) {
    people.cur = id;
    savePeople();
    migrateProgress();
    migrateWords();
    loadFont();
  }
  function greeting() {
    var h = new Date().getHours();
    return h >= 5 && h < 12 ? '¡Buenos días' : h >= 12 && h < 19 ? '¡Buenas tardes' : '¡Buenas noches';
  }

  // Un saludo que cambia solo: el celular puede dejar la app abierta desde la
  // mañana, y al volver en la noche ya no debe decir «Buenos días».
  function greetingNode(tag, cls, after) {
    var n = el(tag, cls, greeting() + after);
    n.greetingAfter = after;
    n.setAttribute('data-greeting', '');
    return n;
  }
  function refreshGreeting() {
    var n = document.hidden ? null : main.querySelector('[data-greeting]');
    if (n && n.textContent !== greeting() + n.greetingAfter) n.textContent = greeting() + n.greetingAfter;
  }
  document.addEventListener('visibilitychange', refreshGreeting);
  window.addEventListener('pageshow', refreshGreeting);
  setInterval(refreshGreeting, 60000);

  // Al abrir la app: si practican dos o más, primero se pregunta quién es.
  function renderStart() {
    if (!people.list.length && !people.skipped) { renderNameForm({ first: true }); return; }
    if (people.list.length > 1 && !samePersonAfterReload()) { renderWho(); return; }
    renderHome();
  }

  function renderWho() {
    setHeader('Políglota Fácil', '', '', null, 0);
    var s = stack();
    var hello = el('div', 'home-hello');
    hello.appendChild(greetingNode('h2', 'title', '! 👋'));
    hello.appendChild(el('p', 'lead', '¿Quién va a practicar? Toque su nombre.'));
    s.appendChild(hello);
    people.list.forEach(function (p) {
      var info = asPerson(p.id, function () {
        var prog = lastProgress();
        return prog ? 'Va en: ' + prog.theme.title : hasAdvance() ? '' : 'Empieza hoy';
      });
      var card = pickCard(p.name.charAt(0).toUpperCase(), p.name, info, el('span', 'arrow', '➜'),
        function () { switchPerson(p.id); renderHome(); });
      card.className += ' pick-person person-' + ((p.id - 1) % MAX_PEOPLE);
      s.appendChild(card);
    });
    s.appendChild(button('btn btn-quiet', '✏️ Agregar o corregir nombres', renderPeople));
    show(s);
  }

  function renderPeople() {
    var back = people.list.length > 1 ? renderWho : renderHome;
    setHeader('Nombres', 'Quiénes practican en este celular', '', back, 1);
    var s = stack();
    people.list.forEach(function (p) {
      var card = pickCard(p.name.charAt(0).toUpperCase(), p.name, 'Toque para corregir el nombre.',
        el('span', 'arrow', '✏️'), function () { renderNameForm({ edit: p.id }); });
      card.className += ' pick-person person-' + ((p.id - 1) % MAX_PEOPLE);
      s.appendChild(card);
    });
    if (people.list.length < MAX_PEOPLE) {
      s.appendChild(button('btn btn-green', '➕ Agregar a otra persona', function () { renderNameForm({}); }));
      s.appendChild(el('p', 'footer-note', 'Cada persona lleva su propio avance.'));
    }
    show(s);
  }

  /* Escribir un nombre. opts.first: primera vez que se abre; opts.second:
     la otra persona, enseguida de la primera; opts.edit: corregir. */
  function renderNameForm(opts) {
    var start = !!(opts.first || opts.second);
    if (start) holdReload = true; // que una versión nueva no recargue a medio nombre
    var editing = opts.edit ? personById(opts.edit) : null;
    setHeader(start ? 'Políglota Fácil' : editing ? 'Corregir nombre' : 'Otra persona', '', '',
      start ? null : renderPeople, start ? 0 : 2);
    var s = stack();
    if (opts.first) {
      var hello = el('div', 'home-hello');
      hello.appendChild(greetingNode('h2', 'title', '! 👋'));
      s.appendChild(hello);
    }
    var form = el('form', 'card name-card');
    var label = el('label', 'title', opts.first ? '¿Cómo se llama?'
      : editing ? 'Escriba bien el nombre' : '¿Cómo se llama la otra persona?');
    label.htmlFor = 'name-input';
    form.appendChild(label);
    // Queda a la vista mientras escribe: lo gris del recuadro se borra.
    form.appendChild(el('p', 'lead', 'Escriba ' + (opts.first ? 'su' : 'el') + ' nombre en el recuadro y toque «Guardar».'));
    if (opts.first && hasAdvance()) {
      form.appendChild(el('p', 'lead soft', 'Su avance no se pierde.'));
    }
    var input = el('input', 'name-input');
    input.id = 'name-input';
    input.type = 'text';
    input.maxLength = MAX_NAME;
    input.autocomplete = 'off';
    input.setAttribute('autocapitalize', 'words');
    input.setAttribute('enterkeyhint', 'done');
    input.spellcheck = false;
    input.value = editing ? editing.name : '';
    input.placeholder = opts.first ? 'Escriba su nombre' : 'Escriba el nombre';
    form.appendChild(input);
    var msg = el('div');
    msg.setAttribute('role', 'alert');
    form.appendChild(msg);
    var ok = button('btn btn-green', '✓ Guardar', function () { /* lo hace el formulario */ });
    ok.type = 'submit';
    form.appendChild(ok);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = cleanName(input.value);
      var taken = people.list.some(function (p) {
        return p !== editing && p.name.toLowerCase() === name.toLowerCase();
      });
      if (!name || taken) {
        msg.replaceChildren(feedbackNode('soft', name
          ? 'Ya hay alguien con el nombre ' + name + '. Escriba otro.'
          : 'Falta el nombre. Escríbalo en el recuadro.'));
        input.focus();
        return;
      }
      input.blur();
      if (editing) { editing.name = name; savePeople(); renderPeople(); return; }
      var id = addPerson(name);
      if (opts.first) { switchPerson(id); renderMorePeople(); return; }
      if (opts.second) { renderWho(); return; }
      renderPeople();
    });
    s.appendChild(form);
    if (opts.first) {
      s.appendChild(button('btn btn-quiet', 'Ahora no', function () {
        people.skipped = true; savePeople(); renderHome();
      }));
    } else if (opts.second) {
      s.appendChild(button('btn btn-quiet', 'Mejor no, solo yo', renderHome));
    } else if (editing && people.list.length > 1 && !asPerson(editing.id, hasAdvance)) {
      // Solo se puede quitar a quien no tiene avance: nada que perder.
      s.appendChild(button('btn btn-quiet', '🗑️ Quitar a ' + editing.name, function () {
        asPerson(editing.id, function () {
          ownKeys().forEach(function (k) { try { window.localStorage.removeItem(storeKey(k)); } catch (e) { /* nada */ } });
        });
        people.list = people.list.filter(function (p) { return p !== editing; });
        switchPerson(personById(people.cur) ? people.cur : people.list[0].id);
        renderPeople();
      }));
    }
    show(s);
  }

  function renderMorePeople() {
    setHeader('Políglota Fácil', '', '', null, 0);
    var s = stack();
    var card = el('div', 'card center');
    card.appendChild(el('h2', 'title', '¡Mucho gusto' + callName() + '! 😊'));
    card.appendChild(el('p', 'lead', '¿Alguien más va a practicar en este celular?'));
    s.appendChild(card);
    s.appendChild(button('btn btn-green', 'No, solo yo', renderHome));
    s.appendChild(button('btn btn-primary', '➕ Sí, agregar a otra persona', function () { renderNameForm({ second: true }); }));
    show(s);
  }

  function soundButton() {
    function text() { return soundsOn() ? '🔔 Sonidos al acertar: Sí' : '🔕 Sonidos al acertar: No'; }
    var b = button('btn btn-quiet', text(), function () {
      storeSet(SOUND_KEY, !soundsOn());
      b.textContent = text();
      rightSound(); // para que oiga cómo suena
    });
    return b;
  }

  function renderHome() {
    themesOpen = null;
    holdReload = false;
    var bravo = bravoClip(BRAVO_VOICES[0]);
    if (bravo && window.fetch) loadSprite(bravo.url).catch(function () { /* sin internet: solo el sonido */ });
    if (updateReady && navPos === 0 && reloadForUpdate()) return;
    setHeader('Políglota Fácil', '', '', null, 0);
    var s = stack();
    var entries = srsEntries();
    var due = dueEntries(entries);
    var knownCount = entries.filter(function (e) { return e.rec && e.rec.known; }).length;
    var progress = lastProgress();
    var done = storeGet(KEYS.done, {}) || {};

    // Un saludo corto y una sola pregunta: nada que leer dos veces.
    var hello = el('div', 'home-hello');
    hello.appendChild(greetingNode('h2', 'title', callName() + '! 👋'));
    if (!progress) hello.appendChild(el('p', 'lead', '¿Qué idioma quiere practicar? Toque uno.'));
    s.appendChild(hello);
    if (people.list.length > 1) {
      s.appendChild(button('btn btn-quiet btn-who', '👥 No soy ' + myName(), renderWho));
    }

    if (progress) {
      var PL = DATA[progress.lang];
      var isSent = progress.slot === SENT_SLOT;
      var resume = button('btn btn-huge', '▶ Seguir donde iba', function () {
        if (isSent) renderSentenceTheme(progress.lang, progress.theme.id, progress.step);
        else renderLesson(progress.lang, progress.theme.id, progress.step);
      });
      resume.appendChild(el('span', 'sub',
        PL.flag + ' ' + PL.name + ' · ' + (isSent ? 'Crear oraciones · ' : '') + progress.theme.title +
        (isSent ? ' · Oración ' : ' · Paso ') + (progress.step + 1) + ' de ' + progress.total));
      s.appendChild(resume);
    }

    s.appendChild(button('btn btn-dict', '🔎 ¿Cómo se dice…?', renderDictionary));

    // La primera vez no hay nada que repasar: ni «Repasar» ni contador.
    if (entries.length) {
      var reviewLabel = due.length
        ? '🔁 Repasar — le ' + (due.length === 1 ? 'toca 1 palabra' : 'tocan ' + Math.min(due.length, 15) + ' palabras') + ' hoy'
        : '🔁 Repasar';
      s.appendChild(button('btn btn-amber', reviewLabel, renderReview));
      if (!due.length) {
        s.appendChild(el('p', 'footer-note', 'Hoy no le toca ninguna palabra. Si quiere, puede practicar un ratito igual.'));
      }
      s.appendChild(el('div', 'counter-card',
        !knownCount ? '🌱 Palabras que ya sabe: 0 — hoy empezamos'
          : '🌱 ' + (myName() ? myName() + ', ya sabe ' : 'Ya sabe ') + knownCount + (knownCount === 1 ? ' palabra' : ' palabras')));
    }

    if (progress) s.appendChild(el('h2', 'title', 'O elija un idioma'));
    // Cada idioma en una fila corta: los tres caben en la pantalla, y cada
    // uno dice cómo va.
    langKeys().forEach(function (key) {
      var L = DATA[key];
      var listos = L.themes.filter(function (t) { return done[key + ':' + t.id]; }).length;
      var lv = levelsOf(key);
      var cur = lv.filter(function (g) { return g.themes.some(function (t) { return !done[key + ':' + t.id]; }); })[0];
      var own = getProgress(key);
      var status = own ? 'Va en: ' + own.theme.title
        : lv.length > 1 && cur ? 'Nivel ' + cur.info.id + ' · ' + cur.themes.filter(function (t) { return done[key + ':' + t.id]; }).length + ' de ' + cur.themes.length + ' temas'
        : listos ? listos + ' de ' + L.themes.length + ' temas listos'
        : L.themes.length + ' temas';
      var card = pickCard(L.flag, L.name, status, el('span', 'arrow', '➜'),
        function () { renderLang(key); });
      card.className += ' pick-lang';
      s.appendChild(card);
    });

    var lastBackup = storeGet(KEYS.backup, null);
    if (entries.length >= 5 && (!lastBackup || daysSince(lastBackup) >= 30)) {
      var remind = el('div', 'note-card');
      remind.appendChild(el('p', 'note-title', '💾 Proteja su avance'));
      remind.appendChild(el('p', null, lastBackup
        ? 'Hace más de un mes que no guarda una copia. Tarda un minuto.'
        : 'Ya lleva ' + entries.length + ' palabras. Guarde una copia por si cambia de celular.'));
      var rb = button('btn btn-primary', '💾 Guardar mi avance', renderBackup);
      rb.style.marginTop = '.8rem';
      remind.appendChild(rb);
      s.appendChild(remind);
    } else {
      s.appendChild(button('btn btn-quiet', '💾 Guardar o recuperar mi avance', renderBackup));
    }
    s.appendChild(soundButton());
    if (!people.list.length) {
      s.appendChild(button('btn btn-quiet', '👤 Poner mi nombre', function () { renderNameForm({ first: true }); }));
    } else if (people.list.length === 1) {
      s.appendChild(button('btn btn-quiet', '👥 Agregar a otra persona', renderPeople));
    }
    // La letra se agranda con «A+ Letra», arriba: un solo botón para eso.
    s.appendChild(el('p', 'footer-note', 'Sin prisas y a su ritmo.'));
    show(s);
  }

  /* ------------------------- ¿Cómo se dice…? -------------------------
     Diccionario de español a los tres idiomas (dictionary.js). Todo está
     guardado en el celular: busca mientras se escribe y sin internet. */
  var DICT_LANGS = ['fr', 'it', 'en']; // el orden de los renglones del archivo
  var dictEntries = null;
  var SMALL_WORDS = /^(una|uno|unos|unas|los|las|del|que|como|con|por|para|sin|mis|sus|muy|mas|este|esta|esto|ese|esa|eso|dice)$/;

  function plain(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  // Como suena, para perdonar faltas: «cosina», «sapato», «ueso», «kilo».
  function sounds(t) {
    return t.replace(/ch/g, '1').replace(/h/g, '').replace(/v/g, 'b').replace(/ll/g, 'y')
      .replace(/qu(?=[ei])/g, 'k').replace(/c(?=[ei])/g, 's').replace(/z/g, 's').replace(/[cq]/g, 'k')
      .replace(/g(?=[ei])/g, 'j').replace(/x/g, 'ks').replace(/n(?=[bp])/g, 'm').replace(/(.)\1/g, '$1');
  }
  function noArticle(t) {
    return t.replace(/^(el|la|los|las|un|una|unos|unas) (?=.)/, '');
  }
  // La palabra y sus formas sin plural ni femenino.
  function baseForms(q) {
    var out = [q];
    if (/ces$/.test(q)) out.push(q.slice(0, -3) + 'z');
    if (/es$/.test(q)) out.push(q.slice(0, -2));
    if (/s$/.test(q)) out.push(q.slice(0, -1));
    out.slice().forEach(function (w) { if (/a$/.test(w)) out.push(w.slice(0, -1) + 'o'); });
    return out.filter(function (w) { return w.length > 1 || w === q; });
  }
  function dictionary() {
    if (dictEntries) return dictEntries;
    dictEntries = [];
    String(window.POLIGLOTA_DICTIONARY || '').split('\n').forEach(function (line) {
      var cols = line.split('|');
      if (line.charAt(0) === '#' || cols.length !== 4) return;
      var names = cols[0].split(', ');
      var e = { name: names[0], raw: [], es: [], other: [], langs: {} };
      names.forEach(function (n) {
        var bare = n.replace(/\s*\([^)]*\)/g, '');
        e.raw.push(bare.toLowerCase());
        e.es.push(plain(bare));
      });
      e.snd = e.es.map(sounds);
      DICT_LANGS.forEach(function (lang, i) {
        var p = cols[i + 1].split('=');
        e.langs[lang] = { w: p[0], pron: p[1] || '' };
        p[0].split(', ').forEach(function (f) {
          e.other.push(plain(f).replace(/^(le|la|les|l|il|lo|i|gli|to) (?=.)/, ''));
        });
      });
      dictEntries.push(e);
    });
    return dictEntries;
  }
  // ¿A cuántas letras de distancia? Más de «max» da lo mismo cuánto.
  function editDistance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var row = [i];
      for (j = 1; j <= b.length; j++) {
        row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = row;
    }
    return prev[b.length];
  }
  /* Devuelve { exact, near }: «exact» es la palabra que escribió (también en
     plural, en femenino o con una falta que suena igual); «near», parecidas. */
  function searchDictionary(text) {
    var typed = String(text || '').toLowerCase().trim();
    var q = noArticle(plain(text).replace(/^como se dice (?=.)/, ''));
    var none = { exact: [], near: [], guess: false };
    if (!q) return none;
    var forms = baseForms(q), snds = forms.map(sounds);
    var found = [];
    dictionary().forEach(function (e, order) {
      var best = 9;
      e.es.forEach(function (w, i) {
        var bare = noArticle(w), score = 9;
        if (e.raw[i] === typed) score = 0;
        else if (w === q || bare === q) score = .1;
        else if (forms.indexOf(w) !== -1 || baseForms(w).indexOf(q) !== -1) score = .3;
        else if (q.length > 2 && snds.indexOf(e.snd[i]) !== -1) score = .5;
        else if (w.indexOf(q) === 0) score = 2;
        else if (q.length > 2 && (' ' + w).indexOf(' ' + q) !== -1) score = 3;
        if (score < 2) score += Math.min(i, 9) / 100;
        best = Math.min(best, score);
      });
      if (best > 1 && e.other.indexOf(q) !== -1) best = .9;
      if (best < 9) found.push({ e: e, score: best, len: e.es[0].length, order: order });
    });
    if (!found.length && q.length > 3) {
      var max = q.length > 6 ? 2 : 1, sq = sounds(q);
      dictionary().forEach(function (e, order) {
        var d = Math.min.apply(null, e.snd.map(function (w) { return editDistance(sq, w, max); }));
        if (d <= max) found.push({ e: e, score: 4 + d, len: e.es[0].length, order: order });
      });
    }
    found.sort(function (a, b) { return a.score - b.score || a.len - b.len || a.order - b.order; });
    var list = function (test) {
      return found.filter(test).map(function (x) { return x.e; });
    };
    return { exact: list(function (x) { return x.score < 1; }), near: list(function (x) { return x.score >= 1; }).slice(0, 6),
      guess: !!found.length && found[0].score >= 4 };
  }

  function sayWord(text, code, rate) { stopSpeaking(); speakTTS(text, code, rate); }

  function rememberSearch(name) {
    var last = storeGet(KEYS.searches, []);
    last = (Array.isArray(last) ? last : []).filter(function (n) { return n !== name; });
    last.unshift(name);
    storeSet(KEYS.searches, last.slice(0, 6));
  }

  // La palabra encontrada, en los tres idiomas y con su audio.
  function dictionaryCard(e) {
    var box = stack();
    var prog = lastProgress();
    var langs = DICT_LANGS.filter(function (l) { return DATA[l]; });
    if (prog) langs.sort(function (a, b) { return (b === prog.lang) - (a === prog.lang); });
    box.appendChild(el('h2', 'dict-title', '«' + e.name + '» se dice:'));
    langs.forEach(function (lang) {
      var L = DATA[lang], t = e.langs[lang];
      var card = el('div', 'card dict-card');
      card.appendChild(el('p', 'dict-lang', L.flag + ' ' + L.name));
      card.appendChild(el('p', 'dict-word', t.w));
      var pron = el('p', 'pron', 'Se pronuncia: ');
      pron.appendChild(el('span', 'dict-pron', '«' + t.pron + '»')); // sin partirse a media palabra
      card.appendChild(pron);
      if (hasTTS) {
        var row = el('div', 'btn-row compact');
        row.appendChild(button('btn btn-primary', '🔊 Escuchar', function () { rememberSearch(e.name); sayWord(t.w, L.code, 0.9); }));
        row.appendChild(button('btn', '🐢 Lento', function () { rememberSearch(e.name); sayWord(t.w, L.code, 0.6); }));
        card.appendChild(row);
      }
      card.appendChild(voiceNotice(L, true));
      box.appendChild(card);
    });
    return box;
  }

  function renderDictionary() {
    setHeader('🔎 ¿Cómo se dice…?', '', '', renderHome, 1);
    var s = stack();
    var form = el('form', 'dict-form');
    var input = el('input', 'name-input dict-input');
    input.type = 'text';
    input.placeholder = 'Escriba en español';
    input.setAttribute('aria-label', 'Escriba una palabra en español');
    input.autocomplete = 'off';
    input.maxLength = 60;
    input.setAttribute('autocapitalize', 'none');
    input.setAttribute('enterkeyhint', 'search');
    input.spellcheck = false;
    form.appendChild(input);
    var clear = button('btn dict-clear', '✕ Borrar', function () {
      stopSpeaking();
      input.value = '';
      update();
      input.focus();
    });
    form.appendChild(clear);
    s.appendChild(form);
    var results = el('div', 'stack');
    s.appendChild(results);
    var keep = null; // una palabra que se queda a la vista cuenta como buscada

    function wordRow(name, entry) {
      return button('btn dict-row', name, function () {
        input.value = name.replace(/\s*\([^)]*\)/g, '');
        input.blur();
        rememberSearch(name);
        update(entry);
        window.scrollTo(0, 0);
      });
    }
    function rows(title, entries) {
      if (!entries.length) return;
      results.appendChild(el('p', 'lead dict-more', title));
      entries.forEach(function (e) { results.appendChild(wordRow(e.name, e)); });
    }
    function byName(name) {
      return dictionary().filter(function (e) { return e.name === name; })[0];
    }
    function update(chosen) {
      clearTimeout(keep);
      results.replaceChildren();
      clear.hidden = !input.value;
      var text = input.value.trim();
      if (!text) {
        var last = storeGet(KEYS.searches, []);
        last = (Array.isArray(last) ? last : []).map(byName).filter(Boolean);
        rows(last.length ? 'Las últimas que buscó:' : 'Por ejemplo:',
          last.length ? last : ['computadora', 'cuchara', 'farmacia'].map(byName).filter(Boolean));
        return;
      }
      var r = searchDictionary(text);
      var main1 = chosen || r.exact[0];
      if (main1) {
        results.appendChild(dictionaryCard(main1));
        rows('También puede ser:', r.exact.filter(function (e) { return e !== main1; }).slice(0, 5));
        keep = setTimeout(function () { if (input.isConnected) rememberSearch(main1.name); }, 2500);
      } else if (r.near.length && !r.guess) {
        rows('Toque la que busca:', r.near);
      } else if (plain(text).length > 2) {
        // Escribió una frase: se ofrecen las palabras que sí están.
        var parts = [], words = plain(text).split(' ');
        if (words.length > 1) words.forEach(function (w) {
          var hit = w.length > 2 && !SMALL_WORDS.test(w) && searchDictionary(w).exact[0];
          if (hit && parts.indexOf(hit) === -1) parts.push(hit);
        });
        if (parts.length) { rows('Mejor una palabra a la vez. Toque la que busca:', parts.slice(0, 6)); return; }
        if (r.near.length) { rows('Toque la que busca:', r.near); return; }
        var no = el('div', 'note-card');
        no.appendChild(el('p', 'note-title', 'No encontré «' + text + '»'));
        no.appendChild(el('p', null, 'Revise cómo está escrita, o pruebe con otra palabra que signifique lo mismo.'));
        results.appendChild(no);
      }
    }
    input.addEventListener('input', function () { stopSpeaking(); update(); });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      input.blur(); // baja el teclado para que se vea la respuesta
    });
    update();
    show(s);
    input.focus();
  }

  /* ------------------------- Temas de un idioma ------------------------- */

  function renderLang(lang) {
    preloadAudio(lang, currentLevel(lang));
    var L = DATA[lang];
    var s = stack();
    var done = storeGet(KEYS.done, {}) || {};
    var progress = getProgress(lang);
    // Lo primero que ve: un solo botón grande que dice por dónde seguir.
    var here = progress ? progress.theme : null;
    var next = here || L.themes.filter(function (t) { return !done[lang + ':' + t.id]; })[0];
    // Si ya terminó todos los temas no hay botón verde que tocar.
    setHeader(L.flag + ' ' + L.name, next ? 'Toque el botón verde para empezar' : '✓ Terminó todos los temas. Elija qué practicar',
      L.flag, renderHome, 1);
    s.appendChild(voiceNotice(L));
    if (next) {
      var anyDone = L.themes.some(function (t) { return done[lang + ':' + t.id]; });
      var firstOfLevel = !here && levelOf(next) !== 'A1' &&
        L.themes.filter(function (t) { return levelOf(t) === levelOf(next); })[0] === next;
      var startLabel = here ? '▶ Seguir con este tema'
        : firstOfLevel ? '▶ Empezar el nivel ' + levelOf(next)
        : anyDone ? '▶ Siguiente tema' : '▶ Empezar aquí';
      var startBtn = button('btn btn-huge btn-start', startLabel, function () {
        renderLesson(lang, next.id, here ? progress.step : 0);
      });
      var lvThemes = L.themes.filter(function (t) { return levelOf(t) === levelOf(next); });
      var multi = levelsOf(lang).length > 1;
      startBtn.appendChild(el('span', 'sub', (next.icon || '📖') + ' ' + next.title +
        (here ? ' · Paso ' + (progress.step + 1) + ' de ' + progress.total
              : ' · ' + (multi ? 'Nivel ' + levelOf(next) + ', tema ' : 'Tema ') +
                (lvThemes.indexOf(next) + 1) + ' de ' + lvThemes.length)));
      s.appendChild(startBtn);
      s.appendChild(el('h2', 'title', 'O elija qué practicar'));
    }
    booksFor(lang).forEach(function (book) {
      var bc = pickCard(book.icon || '📚', 'Su libro: ' + book.title,
        '', getProgress(bookSlot(book.id)) ? el('span', 'saved-mark', '▶ Va aquí') : el('span', 'arrow', '➜'),
        function () { renderBook(lang, book.id); });
      bc.className += ' pick-section pick-book';
      s.appendChild(bc);
    });

    // Solo nombre y dibujo: así todo cabe casi sin bajar la pantalla.
    var secSent = pickCard('🧩', 'Crear oraciones', '',
      el('span', 'arrow', '➜'),
      function () { renderSectionThemes(lang, 'sentences'); });
    secSent.className += ' pick-section pick-sentences';
    s.appendChild(secSent);
    var secCross = pickCard('✏️', 'Crucigramas', '',
      el('span', 'arrow', '➜'),
      function () { renderSectionThemes(lang, 'cross'); });
    secCross.className += ' pick-section pick-cross';
    s.appendChild(secCross);
    if (songsFor(lang)) {
      var secSongs = pickCard('🎵', 'Aprender con canciones', '',
        el('span', 'arrow', '➜'),
        function () { renderSongs(lang); });
      secSongs.className += ' pick-section pick-songs';
      s.appendChild(secSongs);
    }

    var groups = levelsOf(lang);
    var current = currentLevel(lang);
    function themeCard(theme) {
      var isSaved = progress && progress.theme.id === theme.id;
      var right = isSaved ? el('span', 'saved-mark', '▶ Va aquí')
        : done[lang + ':' + theme.id] ? el('span', 'done-mark', '✓ Listo')
        : el('span', 'arrow', '➜');
      return pickCard(theme.icon || '📖', theme.title, theme.desc || '', right, function () {
        // Si era el guardado, reanuda; si es otro, empieza ese sin regañar.
        renderLesson(lang, theme.id, isSaved ? progress.step : 0);
      });
    }
    function doneIn(g) { return g.themes.filter(function (t) { return done[lang + ':' + t.id]; }).length; }
    function levelHead(g) {
      var n = doneIn(g);
      var head = el('div', 'level-head');
      head.appendChild(el('h2', 'title', g.info.icon + ' ' + g.info.name));
      head.appendChild(el('p', 'level-sub',
        n === g.themes.length ? '✓ ¡Nivel terminado!' : n + ' de ' + g.themes.length + ' temas listos.'));
      return head;
    }
    // Todos los temas, un nivel tras otro, con su prueba si ya lo terminó.
    function fillThemes(into) {
      groups.forEach(function (g) {
        into.appendChild(levelHead(g));
        into.appendChild(levelCards(lang, g, current, themeCard));
        if (doneIn(g) === g.themes.length) into.appendChild(testButton(lang, g.info.id));
      });
    }
    /* A la vista queda solo el nivel en que va; la lista de temas sale con
       un botón. Se queda abierta al volver de un tema y se cierra al
       pasar por Inicio. */
    var nowHead = levelHead(groups.filter(function (g) { return g.info.id === current; })[0]);
    var list = stack();
    var toggle = button('btn btn-level', '', function () { themesOpen = themesOpen === lang ? null : lang; paintThemes(); });
    function paintThemes() {
      var open = themesOpen === lang;
      if (open && !list.childNodes.length) fillThemes(list);
      list.hidden = !open;
      nowHead.hidden = open;
      toggle.textContent = open ? 'Cerrar los temas' : '📖 Ver todos los temas';
      toggle.setAttribute('aria-expanded', String(open));
    }
    if (!next) themesOpen = lang; // ya terminó: ahí están las pruebas
    paintThemes();
    add(s, nowHead, toggle, list);
    show(s);
  }

  /* ------------------------- Aprender con canciones -------------------------
     Canciones de dominio público con la letra completa: se escuchan
     recitadas (la voz no canta) y se va marcando cada palabra, con
     pausa, y si se quiere, la pronunciación de la línea que va sonando,
     en grande, como karaoke. Las que tienen derechos de autor («cards»)
     no llevan letra, solo sus palabras clave. Todo se queda en la app:
     sin enlaces que la saquen a otro lado. */

  var SONGS = window.POLIGLOTA_SONGS || {};
  function songsFor(lang) {
    var d = SONGS[lang];
    return d && ((d.songs || []).length || (d.cards || []).length) ? d : null;
  }
  // Karaoke: mientras suena, la pronunciación de la línea va en grande.
  // Se recuerda si la persona lo apagó.
  var KARAOKE_KEY = 'poliglota2.karaoke';
  function karaokeOn() { return storeGet(KARAOKE_KEY, true) !== false; }
  // El archivo de canciones solo se baja al entrar aquí, no con el idioma.
  function preloadSongs(lang) {
    var a = AUDIO[lang];
    if (!a || !window.fetch) return;
    (a.files || []).forEach(function (url) {
      if (url.indexOf('-songs.') === -1) return;
      loadSprite(url).catch(function () { /* sin internet: queda la voz del celular */ });
    });
  }

  function renderSongs(lang) {
    preloadSongs(lang);
    var L = DATA[lang], d = songsFor(lang);
    setHeader('🎵 Canciones', L.flag + ' ' + L.name, '🎵', function () { renderLang(lang); }, 2);
    var s = stack();
    s.appendChild(el('p', 'footer-note',
      'Toque una canción. La voz la dice despacio y la letra se va marcando; puede pausarla cuando quiera.'));
    (d.cards || []).forEach(function (c) {
      var b = pickCard(c.icon || '🎶', c.title, c.artist + ' · Sus palabras clave, con audio.',
        arrowOrDone('card', lang, c.id), function () { renderSongCard(lang, c.id); });
      b.className += ' pick-section pick-songs';
      s.appendChild(b);
    });
    (d.songs || []).forEach(function (song) {
      s.appendChild(pickCard(song.icon || '🎶', song.title, song.desc || '',
        arrowOrDone('song', lang, song.id), function () { renderSong(lang, song.id); }));
    });
    show(s);
  }

  // La letra por líneas, con la traducción y la pronunciación debajo
  // si se piden. Las palabras se numeran igual que speechChunks() sobre
  // el texto completo, para que el resaltado de la voz caiga en su lugar.
  function songLyrics(song, code, st, showEs, showPron) {
    var lang = (code || '').split('-')[0].toLowerCase();
    var card = el('div', 'card reader song-card');
    var badge = el('div', 'song-badge', '🎵');
    badge.setAttribute('aria-hidden', 'true');
    var head = el('div', 'reader-head');
    head.appendChild(badge);
    var name = el('div', 'reader-name');
    name.appendChild(el('strong', null, 'Siga la letra'));
    name.appendChild(el('span', 'soft small', 'Toque una palabra para oírla sola.'));
    head.appendChild(name);
    card.appendChild(head);
    var box = el('div', 'reading-text reader-text song-lines');
    box.lang = code;
    var spans = [];
    st.lineOf = [];   // para cada palabra, su línea
    st.lines = [];
    song.stanzas.forEach(function (stanza) {
      var sb = el('div', 'song-stanza');
      stanza.forEach(function (line) {
        var lineNo = st.lines.length;
        st.lines.push(line);
        var ln = el('p', 'song-line');
        speechChunks(line.t, lang).forEach(function (c, k) {
          if (k) ln.appendChild(document.createTextNode(' '));
          if (!c.word) { ln.appendChild(document.createTextNode(c.text)); return; }
          var w = el('span', 'rw', c.text);
          var wi = spans.length, said = cleanWord(c.text);
          st.lineOf.push(lineNo);
          if (hasTTS || clipFor(said, code)) {
            w.addEventListener('click', function () { st.tapWord(wi, said, code); });
          }
          spans.push(w);
          ln.appendChild(w);
        });
        sb.appendChild(ln);
        if (showPron && line.pron) sb.appendChild(el('p', 'song-pron', '«' + line.pron + '»'));
        if (showEs && line.es) sb.appendChild(el('p', 'song-es', '🇲🇽 ' + line.es));
      });
      box.appendChild(sb);
    });
    card.appendChild(box);
    st.attach(spans, badge);
    return card;
  }

  function renderSong(lang, id) {
    preloadSongs(lang);
    var L = DATA[lang], d = songsFor(lang);
    var song = (d.songs || []).filter(function (x) { return x.id === id; })[0];
    if (!song) { renderSongs(lang); return; }
    var text = window.POLIGLOTA_SONG_TEXT(song);
    setHeader(song.title, L.flag + ' ' + L.name + ' · Canciones', song.icon || '🎵',
      function () { renderSongs(lang); }, 3);
    var showEs = false, showPron = false;
    var rd = readerState();
    show(mount(function (draw) {
      var s = stack();
      s.appendChild(el('p', 'instruction', '🎵 Escuche y siga la letra'));
      s.appendChild(songLyrics(song, L.code, rd, showEs, showPron));
      // Recuadro de karaoke: va arriba de «Pausar», fijo abajo mientras suena.
      var kara = el('div', 'karaoke');
      kara.setAttribute('aria-live', 'polite');
      var kPron = el('p', 'karaoke-pron');
      var kLine = el('p', 'karaoke-line');
      kLine.lang = L.code;
      kara.appendChild(kPron);
      kara.appendChild(kLine);
      var shownLine = -1;
      function paintKaraoke(i) {
        var n = i >= 0 ? rd.lineOf[i] : -1;
        if (n == null || n < 0 || n === shownLine) return;
        shownLine = n;
        var line = rd.lines[n];
        kPron.textContent = line.pron || line.t;
        kLine.textContent = line.t;
      }
      rd.onWordHook = function (i) {
        paintKaraoke(i);
        // Llegó a la última palabra: la canción queda escuchada completa.
        if (i >= 0 && i === rd.lineOf.length - 1) markFinished('song', lang, song.id);
      };
      rd.topPanel = karaokeOn() ? kara : null;
      paintKaraoke(rd.mode !== 'idle' ? rd.lastWord : 0);
      s.appendChild(readerButtons(text, L.code, rd));
      s.appendChild(button('btn', karaokeOn() ? '🎤 Pronunciación al ir sonando: Sí' : '🎤 Pronunciación al ir sonando: No',
        function () { storeSet(KARAOKE_KEY, !karaokeOn()); draw(); }));
      var row = el('div', 'btn-row long');
      row.appendChild(button('btn', showEs ? '🙈 Quitar traducción' : '👀 Ver traducción',
        function () { showEs = !showEs; draw(); }));
      row.appendChild(button('btn', showPron ? '🙈 Quitar pronunciación' : '🗣️ Cómo se pronuncia',
        function () { showPron = !showPron; draw(); }));
      s.appendChild(row);
      s.appendChild(el('p', 'footer-note',
        'La voz la dice despacio y sin música, para entender cada palabra.'));
      return s;
    }));
  }

  function renderSongCard(lang, id) {
    preloadSongs(lang);
    var L = DATA[lang], d = songsFor(lang);
    var c = (d.cards || []).filter(function (x) { return x.id === id; })[0];
    if (!c) { renderSongs(lang); return; }
    setHeader(c.title, L.flag + ' ' + L.name + ' · Canciones', c.icon || '🎵',
      function () { renderSongs(lang); }, 3);
    var s = stack();
    // Encabezado corto: así el video se ve sin bajar la pantalla.
    var head = el('div', 'song-head');
    head.appendChild(el('span', 'song-head-icon', c.icon || '🎵'));
    var ht = el('div');
    ht.appendChild(el('p', 'song-head-artist', c.artist));
    if (c.version) ht.appendChild(el('p', 'song-head-version', c.version));
    head.appendChild(ht);
    s.appendChild(head);
    if (c.video) {
      // El video se ve aquí mismo (reproductor de YouTube incrustado, sin
      // cookies). Necesita internet; se carga cuando llega a la pantalla.
      var vbox = el('div', 'song-video');
      var fr = document.createElement('iframe');
      fr.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(c.video) + '?rel=0&playsinline=1';
      fr.title = c.title + ' — ' + (c.version || c.artist);
      fr.loading = 'lazy';
      fr.allow = 'encrypted-media; picture-in-picture; fullscreen';
      fr.referrerPolicy = 'strict-origin-when-cross-origin';
      vbox.appendChild(fr);
      s.appendChild(vbox);
      s.appendChild(el('p', 'footer-note', '▶️ Toque el video para escuchar la canción. Necesita internet.'));
    }
    s.appendChild(el('div', 'tip-card', '💡 ' + c.note));
    s.appendChild(el('h2', 'title', '🔑 Palabras de la canción'));
    s.appendChild(el('p', 'footer-note', 'Toque una palabra para oírla.'));
    var list = el('div', 'song-words');
    var heard = {}, nHeard = 0;
    c.words.forEach(function (w, wi) {
      var b = el('button', 'song-word');
      b.type = 'button';
      b.lang = L.code;
      b.appendChild(el('span', 'song-word-fr', '🔊 ' + w.t));
      b.appendChild(el('span', 'song-word-pron', '«' + w.pron + '»'));
      b.appendChild(el('span', 'song-word-es', w.es));
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(list.querySelectorAll('.song-word.on'), function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        // Al oír todas las palabras clave, la tarjeta queda terminada.
        if (!heard[wi]) { heard[wi] = true; nHeard++; }
        if (nHeard === c.words.length) markFinished('card', lang, c.id);
        speak(w.t, L.code, 0.95, { onWord: function () {}, onMouth: function () {},
          onEnd: function () { b.classList.remove('on'); } });
      });
      list.appendChild(b);
    });
    s.appendChild(list);
    show(s);
  }

  /* ------------------------- Tarjeta de palabra -------------------------
     La misma para la lección y para el repaso: imagen enorme, audio,
     y la traducción solo cuando la persona la pide. */

  function wordCard(opts) {
    var revealed = false;
    return mount(function (draw) {
      var s = stack();
      if (opts.topLabel) s.appendChild(el('p', 'instruction', opts.topLabel));

      var stage = el('div', 'emoji-stage stage-' + ((opts.colorIndex || 0) % 6));
      stage.appendChild(el('span', 'emoji-huge', opts.word.emoji || '💬'));
      stage.appendChild(el('p', 'word-big', opts.word.w));
      stage.appendChild(el('p', 'pron', 'Se pronuncia: «' + opts.word.pron + '»'));
      s.appendChild(stage);
      s.appendChild(audioRow(opts.word.w, opts.L.code));

      if (!revealed) {
        s.appendChild(button('btn btn-primary', '👀 Ver qué significa', function () {
          revealed = true; draw();
        }));
        s.appendChild(el('p', 'footer-note', 'Primero escúchela y mírela. Cuando quiera, vea el significado.'));
      } else {
        var card = el('div', 'card center');
        card.appendChild(el('p', 'translation', '🇲🇽 ' + opts.word.es));
        s.appendChild(card);
        var row = el('div', 'btn-row');
        row.appendChild(button('btn btn-green', '✓ Lo sé', opts.onKnow));
        row.appendChild(button('btn btn-amber', '🔁 Repasar', opts.onReview));
        s.appendChild(row);
        s.appendChild(el('p', 'footer-note', 'Sin miedo: «Repasar» solo hace que la palabra vuelva mañana.'));
      }
      return s;
    });
  }

  /* ------------------------- Ejercicios de la lección ------------------------- */

  function quizStep(ctx, wi) {
    var theme = ctx.theme, word = theme.words[wi];
    var seed = ctx.lang + '|' + theme.id;
    var others = theme.words.map(function (_, i) { return i; }).filter(function (i) { return i !== wi; });
    var options = shuffleSeeded(
      [wi].concat(shuffleSeeded(others, seed + '|quizopt|' + word.cw).slice(0, 2)),
      seed + '|quizpos|' + word.cw);
    var tried = {}, solved = false, wrong = false;

    return mount(function (draw) {
      var s = stack();
      s.appendChild(el('p', 'instruction', '👂 Escuche y toque la imagen'));
      if (hasTTS || clipFor(word.w, ctx.L.code)) {
        s.appendChild(button('btn btn-primary btn-audio-huge', '🔊 Escuchar la palabra', function () {
          speak(word.w, ctx.L.code, 0.95);
        }));
        s.appendChild(button('btn', '🐢 Escucharla lento', function () {
          speak(word.w, ctx.L.code, 0.65);
        }));
      } else {
        var card = el('div', 'card center');
        card.appendChild(el('p', 'word-big', word.w));
        card.appendChild(el('p', 'pron', 'Se pronuncia: «' + word.pron + '»'));
        s.appendChild(card);
      }

      var grid = el('div', 'emoji-choices');
      options.forEach(function (oi) {
        var b = button('emoji-btn' + (solved && oi === wi ? ' right' : tried[oi] ? ' tried' : ''),
          theme.words[oi].emoji || '💬', function () {
            if (solved) return;
            if (oi === wi) { solved = true; wrong = false; rightSound(); }
            else { tried[oi] = true; wrong = true; missWord(ctx.lang, theme, word); }
            draw();
          });
        if (tried[oi] || solved) b.disabled = true;
        grid.appendChild(b);
      });
      s.appendChild(grid);

      if (solved) {
        s.appendChild(feedbackNode('good', '🎉 ¡Muy bien' + callSometimes(wi) + '!',
          word.w + ' — ' + word.es + '  ·  «' + word.pron + '»'));
        s.appendChild(nextButton(null, ctx.next));
      } else if (wrong) {
        s.appendChild(feedbackNode('soft', 'Casi. Escúchela otra vez e inténtelo de nuevo. 💪'));
      }
      return s;
    });
  }

  function blankStep(ctx, data, seed) {
    var d = data || ctx.theme.blank;
    var options = shuffleSeeded(d.options, ctx.lang + '|' + ctx.theme.id + '|' + (seed || 'blank'));
    var tried = {}, solved = false, wrong = false;
    var full = d.before + d.answer + d.after;

    return mount(function (draw) {
      var s = stack();
      s.appendChild(el('p', 'instruction', '🧩 ¿Qué palabra falta?'));
      var card = el('div', 'card center');
      var phrase = el('p', 'phrase');
      phrase.appendChild(document.createTextNode(d.before));
      phrase.appendChild(el('span', 'blank-slot', solved ? d.answer : '____'));
      phrase.appendChild(document.createTextNode(d.after));
      card.appendChild(phrase);
      card.appendChild(el('p', 'translation', '🇲🇽 ' + d.es));
      if (solved && d.pron) card.appendChild(el('p', 'pron', 'Se pronuncia: «' + d.pron + '»'));
      s.appendChild(card);

      if (solved) {
        s.appendChild(feedbackNode('good', '🎉 ¡Eso es' + callSometimes(full.length) + '!'));
        s.appendChild(audioRow(full, ctx.L.code));
        s.appendChild(nextButton(null, ctx.next));
      } else {
        options.forEach(function (opt) {
          var b = button('option-btn' + (tried[opt] ? ' tried' : ''), opt, function () {
            if (opt === d.answer) { solved = true; wrong = false; rightSound(function () { speak(full, ctx.L.code, 0.95); }); }
            else { tried[opt] = true; wrong = true; }
            draw();
          });
          if (tried[opt]) b.disabled = true;
          s.appendChild(b);
        });
        if (wrong) s.appendChild(feedbackNode('soft', 'Casi. Fíjese en lo que dice en español y pruebe otra. 💪'));
      }
      return s;
    });
  }

  // En francés «!», «?» y «:» van separados por un espacio. Solos no son una
  // palabra, así que van en la misma ficha que la palabra anterior.
  function joinSigns(words) {
    var out = [];
    words.forEach(function (w) {
      if (out.length && /^[!?:;.,…»]+$/.test(w)) out[out.length - 1] += ' ' + w;
      else out.push(w);
    });
    return out;
  }

  function sentenceStep(ctx, d, kind, seed) {
    var words = joinSigns(d.words);
    var tokens = words.map(function (t, i) { return { id: i, t: t }; })
      .concat((d.distractors || []).map(function (t, i) { return { id: words.length + i, t: t }; }));
    var pool = shuffleSeeded(tokens, ctx.lang + '|' + ctx.theme.id + '|' + (seed || kind));
    // Que no salga ya armada de casualidad.
    if (pool.slice(0, words.length).map(function (x) { return x.t; }).join(' ') === d.target && pool.length > 1) {
      pool.push(pool.shift());
    }
    var byId = {};
    tokens.forEach(function (t) { byId[t.id] = t; });
    var selected = [], errors = 0, solved = false, helpShown = false, feedback = null;

    function check(draw) {
      if (!selected.length) {
        feedback = { kind: 'soft', text: 'Toque las palabras de abajo para ir armando la oración.' };
        draw(); return;
      }
      var built = selected.map(function (id) { return byId[id].t; }).join(' ');
      if (built === d.target) {
        solved = true;
        feedback = { kind: 'good', text: '🎉 ¡Excelente' + callSometimes(d.target.length) + '! La armó sin ayuda.' };
        rightSound(function () { speak(d.target, ctx.L.code, 0.95); });
        draw(); return;
      }
      errors++;
      var prefix = 0;
      while (prefix < selected.length && prefix < words.length &&
             byId[selected[prefix]].t === words[prefix]) prefix++;
      var hint;
      if (prefix === words.length) {
        hint = 'La oración ya está, pero sobra alguna palabra. Toque la que sobre para quitarla.';
      } else if (prefix === selected.length) {
        hint = 'Va muy bien, pero todavía faltan palabras.';
      } else if (prefix === 1) {
        hint = 'La primera palabra va bien. Revise la que sigue.';
      } else if (prefix > 1) {
        hint = 'Las primeras ' + prefix + ' palabras van bien. Revise lo que sigue.';
      } else {
        hint = 'La primera palabra es otra. Toque una palabra ya puesta para quitarla.';
      }
      feedback = { kind: 'soft', text: 'Casi, casi. ' + hint };
      draw();
    }

    return mount(function (draw) {
      var s = stack();
      s.appendChild(el('p', 'instruction',
        kind === 'complex' ? '⭐ Ahora una oración más completa' : '🧩 Arme la oración'));
      var card = el('div', 'card center');
      card.appendChild(el('p', 'soft small', 'En español dice:'));
      card.appendChild(el('p', 'phrase', d.es));
      s.appendChild(card);
      if (kind === 'complex' && d.tip) s.appendChild(el('div', 'tip-card', '💡 ' + d.tip));

      var zone = el('div', 'answer-zone');
      if (!selected.length) {
        zone.appendChild(el('p', 'placeholder', 'Toque las palabras de abajo, en orden 👇'));
      } else {
        selected.forEach(function (id) {
          var b = button('tile placed', byId[id].t, function () {
            if (solved) return;
            selected = selected.filter(function (x) { return x !== id; });
            feedback = null; draw();
          });
          zone.appendChild(b);
        });
      }
      s.appendChild(zone);

      if (!solved) {
        var poolBox = el('div', 'tile-pool');
        pool.filter(function (t) { return selected.indexOf(t.id) === -1; }).forEach(function (t) {
          poolBox.appendChild(button('tile', t.t, function () {
            selected.push(t.id); feedback = null; draw();
          }));
        });
        s.appendChild(poolBox);
      }

      if (feedback) s.appendChild(feedbackNode(feedback.kind, feedback.text, feedback.detail));
      if (helpShown) {
        s.appendChild(el('div', 'tip-card',
          '🆘 Empieza con «' + words[0] + '». Se pronuncia: «' + d.pron + '»'));
      }

      if (solved) {
        var done = el('div', 'card center');
        done.appendChild(el('p', 'phrase', d.target));
        done.appendChild(el('p', 'pron', 'Se pronuncia: «' + d.pron + '»'));
        s.appendChild(done);
        s.appendChild(audioRow(d.target, ctx.L.code));
        s.appendChild(nextButton(null, ctx.next));
      } else {
        var row = el('div', 'btn-row');
        row.appendChild(button('btn btn-green', '✓ Revisar', function () { check(draw); }));
        row.appendChild(button('btn', '↺ Limpiar', function () {
          selected = []; feedback = null; draw();
        }));
        s.appendChild(row);
        if (errors >= 2 && !helpShown) {
          s.appendChild(button('btn btn-amber', '🆘 Ver una ayuda', function () {
            helpShown = true; draw();
          }));
        }
      }
      return s;
    });
  }

  function turnStep(ctx, i) {
    var conv = ctx.theme.conversation;
    var turn = conv.turns[i];
    var options = shuffleSeeded(turn.options, ctx.lang + '|' + ctx.theme.id + '|turn|' + i);
    var tried = {}, solved = false, wrong = false;

    return mount(function (draw) {
      var s = stack();
      s.appendChild(el('p', 'instruction', '💬 ' + conv.title));
      var bubble = el('div', 'speech-bubble');
      bubble.appendChild(el('p', 'speaker', 'Le dicen'));
      bubble.appendChild(el('p', 'phrase', turn.other));
      if (turn.otherPron) bubble.appendChild(el('p', 'pron', 'Se pronuncia: «' + turn.otherPron + '»'));
      bubble.appendChild(el('p', 'translation', '🇲🇽 ' + turn.otherEs));
      s.appendChild(bubble);
      var ar = audioRow(turn.other, ctx.L.code);
      ar.className += ' compact';
      s.appendChild(ar);
      s.appendChild(el('p', 'instruction', '¿Qué responde usted?'));

      if (solved) {
        s.appendChild(feedbackNode('good', '🎉 ¡Eso es' + callSometimes(turn.answer.length) + '! Muy buena respuesta.', turn.answer));
        s.appendChild(audioRow(turn.answer, ctx.L.code));
        s.appendChild(nextButton(null, ctx.next));
      } else {
        options.forEach(function (opt) {
          var b = button('option-btn left' + (tried[opt.t] ? ' tried' : ''), opt.t, function () {
            if (opt.t === turn.answer) { solved = true; wrong = false; rightSound(); }
            else { tried[opt.t] = true; wrong = true; }
            draw();
          });
          if (opt.es) b.appendChild(el('span', 'opt-es', opt.es));
          if (tried[opt.t]) b.disabled = true;
          s.appendChild(b);
        });
        if (wrong) s.appendChild(feedbackNode('soft', 'Casi. Esa respuesta no va aquí; pruebe otra, con calma. 💪'));
      }
      return s;
    });
  }

  function normWords(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/).filter(Boolean);
  }

  function micStep(ctx) {
    var turns = ctx.theme.conversation.turns;
    var last = turns[turns.length - 1];
    var correct = null;
    last.options.forEach(function (o) { if (o.t === last.answer) correct = o; });
    var phrase = last.answer;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    var listening = false, feedback = null, attempted = false;

    return mount(function (draw) {
      var s = stack();
      s.appendChild(el('p', 'instruction', '🎤 Ahora usted, en voz alta'));
      var card = el('div', 'card center');
      card.appendChild(el('p', 'soft small', 'Su última respuesta fue:'));
      card.appendChild(el('p', 'phrase', phrase));
      // Sale en cuanto la respuesta traiga su guía («pron») en los datos.
      if (correct && correct.pron) card.appendChild(el('p', 'pron', 'Se pronuncia: «' + correct.pron + '»'));
      if (correct && correct.es) card.appendChild(el('p', 'translation', '🇲🇽 ' + correct.es));
      s.appendChild(card);
      s.appendChild(audioRow(phrase, ctx.L.code));

      if (SR) {
        var mic = button('btn btn-mic' + (listening ? ' listening' : ''),
          listening ? '👂 Lo estoy escuchando…' : '🎤 Tocar y decirla', function () {
            if (listening) return;
            var rec;
            try { rec = new SR(); } catch (e) { return; }
            rec.lang = ctx.L.code;
            rec.continuous = false;
            rec.interimResults = false;
            rec.maxAlternatives = 1;
            listening = true; feedback = null; draw();
            rec.onresult = function (ev) {
              attempted = true;
              var heard = '';
              try { heard = ev.results[0][0].transcript || ''; } catch (e) { /* nada */ }
              var target = normWords(phrase);
              var heardSet = {};
              normWords(heard).forEach(function (w) { heardSet[w] = true; });
              var hits = target.filter(function (w) { return heardSet[w]; }).length;
              feedback = (target.length && hits / target.length >= 0.5)
                ? { kind: 'good', text: '🎉 ¡Muy bien dicho' + callName() + '!', detail: heard ? 'Le oí: «' + heard + '»' : null }
                : { kind: 'soft', text: 'Buen intento. Escúchela y pruebe otra vez. 💪', detail: heard ? 'Le oí: «' + heard + '»' : null };
              if (feedback.kind === 'good') rightSound();
            };
            rec.onerror = function () {
              attempted = true;
              feedback = { kind: 'soft', text: 'No lo alcancé a oír. No pasa nada: escúchela y pruebe otra vez, o siga.' };
            };
            rec.onend = function () { listening = false; draw(); };
            try { rec.start(); } catch (e) { listening = false; draw(); }
          });
        if (listening) mic.disabled = true;
        s.appendChild(mic);
        s.appendChild(el('p', 'footer-note', 'Si el celular pide permiso para el micrófono, toque «Permitir». Es opcional, ¿eh?'));
      } else {
        var note = el('div', 'note-card');
        note.appendChild(el('p', 'note-title', '🗣️ Dígala en voz alta'));
        note.appendChild(el('p', null, 'Este celular no trae micrófono para la app, pero no hace falta: escúchela, dígala usted en voz alta un par de veces y siga. Así se aprende.'));
        s.appendChild(note);
      }

      if (feedback) s.appendChild(feedbackNode(feedback.kind, feedback.text, feedback.detail));
      if (attempted) s.appendChild(nextButton(null, ctx.next));
      else if (!SR) s.appendChild(nextButton(null, ctx.next, { done: false }));
      else s.appendChild(nextButton('Saltar y seguir ➜', ctx.next, { inline: true }));
      return s;
    });
  }

  /* Una regla en español sencillo, con ejemplos que se pueden oír. */
  function grammarStep(ctx) {
    var g = ctx.theme.grammar;
    var s = stack();
    s.appendChild(el('p', 'instruction', '💡 Cómo se dice'));
    var card = el('div', 'grammar-card');
    card.appendChild(el('h3', 'title', g.title));
    // La regla en renglones cortos, uno por idea.
    [].concat(g.text).forEach(function (line) { card.appendChild(el('p', null, line)); });
    s.appendChild(card);
    (g.examples || []).forEach(function (ex) {
      var b = button('option-btn left grammar-ex', '🔊 ' + ex.t, function () { speak(ex.t, ctx.L.code, 0.95); });
      if (ex.pron) b.appendChild(el('span', 'pron', '«' + ex.pron + '»'));
      b.appendChild(el('span', 'opt-es', ex.es));
      s.appendChild(b);
    });
    s.appendChild(el('p', 'footer-note', 'Toque cada ejemplo para oírlo.'));
    // En su lugar, después de los ejemplos: así no tapa la regla.
    s.appendChild(nextButton(null, ctx.next, { done: false, inline: true }));
    return s;
  }

  function noteStep(ctx) {
    var s = stack();
    var note = el('div', 'note-card');
    note.appendChild(el('p', 'note-title', '💡 En la calle'));
    note.appendChild(el('p', null, ctx.theme.note));
    s.appendChild(note);
    s.appendChild(el('p', 'footer-note', 'Esto no viene en los libros, pero es lo que de verdad se oye.'));
    s.appendChild(nextButton(null, ctx.next, { done: false }));
    return s;
  }

  /* ------------------------- Crucigrama en pantalla ------------------------- */

  function cellSize(cols) {
    if (cols <= 7) return 46;
    if (cols <= 9) return 40;
    if (cols <= 11) return 36;
    return 34;
  }

  /* Tamaño del cuadrito: el de siempre, pero si la pantalla es angosta
     (o la letra está en grande) se achica para que quepa la fila entera
     y el último cuadrito no se salga de la pantalla. */
  function fitCellSize(cols, extra, rows) {
    var size = cellSize(cols);
    // Y que el tablero no pase del 42 % del alto: así caben también la
    // pista, el mensaje y el botón de seguir.
    if (rows) size = Math.max(22, Math.min(size, Math.floor((window.innerHeight * 0.42 - (rows - 1) * 3) / rows)));
    var main = document.getElementById('app-main');
    if (!main || !main.clientWidth) return size;
    var cs = window.getComputedStyle(main);
    var avail = main.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      - 12 /* margen de .cross-scroll */ - (extra || 0);
    var fit = Math.floor((avail - (cols - 1) * 3) / cols);
    return Math.min(size, Math.max(24, fit));
  }

  function crossGridNode(cross, current, solvedSet, fitHeight) {
    var longest = 0;
    cross.placements.forEach(function (p) { longest = Math.max(longest, p.cw.length); });
    var rowNumW = 0;
    if (cross.mode === 'rows') {
      var fsz = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
      rowNumW = 1.3 * fsz + 3;
    }
    var size = fitCellSize(cross.mode === 'rows' ? longest : cross.cols, rowNumW,
      fitHeight && cross.mode !== 'rows' ? cross.rows : 0);
    if (fitHeight && cross.fit && cross.fit.key === crossFitKey()) size = Math.min(size, cross.fit.size);
    size += 'px';

    if (cross.mode === 'rows') {
      var rowsBox = el('div', 'cross-rows');
      cross.placements.forEach(function (p, pi) {
        var row = el('div', 'cross-row');
        row.appendChild(el('span', 'row-num', String(pi + 1)));
        for (var i = 0; i < p.cw.length; i++) {
          var cls = 'cell ' + (solvedSet[pi] ? 'solved-cell' : pi === current ? 'current-cell' : 'filled-cell');
          var cell = el('div', cls, solvedSet[pi] ? p.cw[i] : '');
          cell.style.setProperty('--cell', size);
          row.appendChild(cell);
        }
        rowsBox.appendChild(row);
      });
      var scrollR = el('div', 'cross-scroll');
      scrollR.appendChild(rowsBox);
      return scrollR;
    }

    var info = {};
    cross.placements.forEach(function (p, pi) {
      for (var i = 0; i < p.cw.length; i++) {
        var r = p.r + (p.dir === 'V' ? i : 0);
        var c = p.c + (p.dir === 'H' ? i : 0);
        var key = r + ',' + c;
        if (!info[key]) info[key] = { letter: p.cw[i], of: [], nums: [] };
        info[key].of.push(pi);
        if (i === 0) info[key].nums.push(pi + 1);
      }
    });

    var grid = el('div', 'cross-grid');
    grid.style.setProperty('--cell', size);
    grid.style.gridTemplateColumns = 'repeat(' + cross.cols + ', var(--cell))';
    grid.setAttribute('role', 'img');
    grid.setAttribute('aria-label', 'Cuadrícula del crucigrama');
    for (var r = 0; r < cross.rows; r++) {
      for (var c = 0; c < cross.cols; c++) {
        var cellInfo = info[r + ',' + c];
        if (!cellInfo) { grid.appendChild(el('div', 'cell')); continue; }
        var isCurrent = cellInfo.of.indexOf(current) !== -1;
        var isSolved = cellInfo.of.some(function (pi) { return solvedSet[pi]; });
        var cls2 = 'cell ' + (isCurrent && !solvedSet[current] ? 'current-cell'
          : isSolved ? 'solved-cell' : 'filled-cell');
        var cell2 = el('div', cls2);
        if (cellInfo.nums.length) cell2.appendChild(el('span', 'cell-num', cellInfo.nums.join('·')));
        if (isSolved) cell2.appendChild(document.createTextNode(cellInfo.letter));
        grid.appendChild(cell2);
      }
    }
    var scroll = el('div', 'cross-scroll');
    scroll.appendChild(grid);
    return scroll;
  }

  /* Después de contestar: acomoda la pantalla para que se vean juntos la
     pista, el tablero y el mensaje, arriba del botón fijo. Si no caben,
     achica un poco los cuadritos, y ese tamaño se queda para el resto
     del crucigrama (cross.fit) para que no ande cambiando. */
  function crossFitKey() { return [fontLevel, window.innerWidth, window.innerHeight].join('|'); }
  function revealCross(box, cross) {
    window.requestAnimationFrame(function () {
      var clue = box.querySelector('.clue-card'), msg = box.querySelector('.feedback');
      if (!clue || !msg || !document.body.contains(box)) return;
      var next = box.querySelector('.next-bar');
      var bottom = window.innerHeight - (next ? next.offsetHeight : 0);
      var top = Math.max(0, stickyHeaderBottom());
      var grid = box.querySelector('.cross-grid');
      var extra = msg.getBoundingClientRect().bottom - clue.getBoundingClientRect().top + 8 - (bottom - top);
      if (grid && extra > 0) {
        var size = Math.max(22, Math.floor(parseFloat(grid.style.getPropertyValue('--cell')) - extra / cross.rows));
        cross.fit = { key: crossFitKey(), size: size };
        grid.style.setProperty('--cell', size + 'px');
      }
      var c = clue.getBoundingClientRect(), m = msg.getBoundingClientRect();
      if (c.top >= top && m.bottom <= bottom) return; // ya se ve todo
      var move = c.top - top - 6;
      // Si de plano no cabe todo, lo que manda es el mensaje completo.
      if (m.bottom - move > bottom) move = m.bottom - bottom;
      window.scrollTo(0, window.pageYOffset + move);
    });
  }

  function crossStep(ctx, i) {
    var cross = ctx.cross || derivedFor(ctx.lang, ctx.theme).cross;
    var placement = cross.placements[i];
    var word = ctx.theme.words[placement.wi];
    var seed = ctx.lang + '|' + ctx.theme.id;

    /* Distractores: palabras del tema que no son respuesta pendiente
       (las de fuera del crucigrama y las ya resueltas). Únicas siempre. */
    var pending = {};
    cross.placements.forEach(function (p, pi) { if (pi >= i) pending[p.wi] = true; });
    var pool = ctx.theme.words.map(function (w, wi) { return { wi: wi, cw: w.cw }; })
      .filter(function (x) { return !pending[x.wi]; });
    var options = shuffleSeeded(
      [{ wi: placement.wi, cw: word.cw }].concat(shuffleSeeded(pool, seed + '|cwopt|' + i).slice(0, 2)),
      seed + '|cwpos|' + i);
    var tried = {}, solved = false, wrong = false, missed = false;

    var box = mount(function (draw) {
      var s = stack();
      s.classList.add('cross-step');
      s.appendChild(el('p', 'instruction', '✏️ Crucigrama, sin teclado'));
      s.appendChild(el('p', 'footer-note',
        'Palabra ' + (i + 1) + ' de ' + cross.placements.length + ' — solo toque la respuesta.'));
      if (hasTTS || clipFor(word.w, ctx.L.code)) {
        s.appendChild(button('btn btn-primary', '🔊 Escuchar la palabra', function () {
          speak(word.w, ctx.L.code, 0.95);
        }));
      }

      // Pista, tablero y mensaje van juntos, sin nada en medio.
      var clue = el('div', 'clue-card');
      clue.appendChild(el('span', 'clue-emoji', word.emoji || '💬'));
      var clueText = el('div', 'clue-text');
      clueText.appendChild(el('p', 'clue-es', word.es));
      clueText.appendChild(el('p', 'pron', 'Se pronuncia: «' + word.pron + '»'));
      clueText.appendChild(el('p', 'soft small',
        placement.cw.length + ' letras' +
        (cross.mode === 'grid' ? (placement.dir === 'H' ? ' · va acostada ➜' : ' · va parada ⬇') : '')));
      clue.appendChild(clueText);
      s.appendChild(clue);

      var solvedSet = {};
      cross.placements.forEach(function (_, pi) { if (pi < i || (pi === i && solved)) solvedSet[pi] = true; });
      s.appendChild(crossGridNode(cross, i, solvedSet, true));

      if (solved) {
        s.appendChild(feedbackNode('good', '🎉 ¡Muy bien' + callSometimes(i) + '! Ya quedó en el crucigrama.',
          word.w + ' — ' + word.es));
        s.appendChild(nextButton(null, ctx.next));
      } else {
        if (wrong) s.appendChild(feedbackNode('soft', 'Casi. Mire la imagen y las letras que ya se cruzan. 💪'));
        options.forEach(function (opt) {
          var b = button('option-btn' + (tried[opt.cw] ? ' tried' : ''), opt.cw, function () {
            if (opt.wi === placement.wi) { solved = true; wrong = false; rightSound(); }
            else {
              tried[opt.cw] = true; wrong = true;
              if (!missed) { missed = true; missWord(ctx.lang, ctx.theme, word, ctx.standalone); }
            }
            draw();
            revealCross(box, cross);
          });
          if (tried[opt.cw]) b.disabled = true;
          s.appendChild(b);
        });
      }
      return s;
    });
    return box;
  }

  function closingStep(ctx) {
    partySound();
    var s = stack();
    var card = el('div', 'card celebrate');
    card.appendChild(el('span', 'party', '🎉'));
    card.appendChild(el('h2', 'title', '¡Lo logró' + callName() + '!'));
    card.appendChild(el('p', 'lead',
      'Terminó «' + ctx.theme.title + '» en ' + ctx.L.name + '. Palabras, oraciones, conversación y hasta crucigrama.'));
    card.appendChild(el('p', 'learned-emojis',
      ctx.theme.words.map(function (w) { return w.emoji || ''; }).join(' ')));
    card.appendChild(el('p', 'soft', 'Sus palabras quedaron guardadas. Las que marcó para repasar vuelven mañana, solitas.'));
    s.appendChild(card);
    if (!ctx.theme.bookId) {
      var doneMap = storeGet(KEYS.done, {}) || {};
      var lvId = levelOf(ctx.theme);
      var mates = ctx.L.themes.filter(function (t) { return levelOf(t) === lvId; });
      var nDone = mates.filter(function (t) { return doneMap[ctx.lang + ':' + t.id]; }).length;
      if (nDone < mates.length) {
        card.appendChild(el('p', 'lead', '🌱 Ya lleva ' + nDone + ' de ' + mates.length +
          ' temas del nivel ' + lvId + '.'));
      }
      if (mates.every(function (t) { return doneMap[ctx.lang + ':' + t.id]; })) {
        var lvCard = el('div', 'note-card level-done');
        lvCard.appendChild(el('p', 'note-title', '🏅 ¡' + (myName() ? myName() + ', terminó' : 'Terminó') + ' el ' + levelInfo(lvId).name + '!'));
        var nextLv = LEVELS[LEVELS.indexOf(levelInfo(lvId)) + 1];
        lvCard.appendChild(el('p', null, nextLv && levelsOf(ctx.lang).some(function (g) { return g.info.id === nextLv.id; })
          ? 'Ya puede pasar al ' + nextLv.name + '. Lo encuentra con el botón verde.'
          : 'Completó todos los temas de este nivel. ¡Felicidades!'));
        lvCard.appendChild(el('p', null, 'Si quiere, haga una prueba corta de ' + TEST_SIZE + ' preguntas para ver cuánto aprendió.'));
        lvCard.appendChild(testButton(ctx.lang, lvId));
        s.appendChild(lvCard);
      }
    }
    s.appendChild(button('btn btn-green', ctx.theme.bookId ? '📚 Otra parte del libro' : '📖 Otro tema',
      function () { backToThemes(ctx.lang, ctx.theme); }));
    s.appendChild(button('btn', '🏠 Inicio', renderHome));
    return s;
  }

  /* ------------------------- Prueba del nivel -------------------------
     Diez preguntas de los temas de un nivel: qué quiere decir una
     palabra, qué palabra falta y qué responder en una conversación (sin
     la traducción, para que sea prueba de verdad). Una sola oportunidad
     por pregunta y al final cuántas acertó, con los temas que conviene
     repasar. Cada vez salen otras preguntas. Solo guarda KEYS.tests. */
  var TEST_SIZE = 10, TEST_PASS = 7;
  function testRecord(lang, levelId) {
    return (storeGet(KEYS.tests, {}) || {})[lang + ':' + levelId] || { tries: 0 };
  }
  function testButton(lang, levelId) {
    var rec = testRecord(lang, levelId);
    var b = button('btn btn-primary btn-test', '📝 Prueba del nivel ' + levelId, function () {
      renderLevelTest(lang, levelId);
    });
    b.appendChild(el('span', 'sub', rec.best != null
      ? (rec.best >= TEST_PASS ? '✓ Aprobada · ' : '') + 'Su mejor resultado: ' + rec.best + ' de ' + TEST_SIZE
      : TEST_SIZE + ' preguntas, sin prisas'));
    return b;
  }
  function testQuestions(lang, levelId, seed) {
    var g = levelsOf(lang).filter(function (x) { return x.info.id === levelId; })[0];
    var th = shuffleSeeded(g ? g.themes : [], seed + '|temas');
    var n = th.length, qs = [];
    if (!n) return qs;
    // 4 palabras, 3 huecos y 3 respuestas, cada una de un tema distinto.
    for (var i = 0; i < 4; i++) {
      var t = th[i % n];
      var w = shuffleSeeded(t.words, seed + '|w' + i)[0];
      var wrong = [];
      for (var k = 1; wrong.length < 2 && k <= n + 2; k++) {
        var o = shuffleSeeded(th[(i + k) % n].words, seed + '|o' + i + k)[0];
        if (o.es !== w.es && wrong.indexOf(o.es) === -1) wrong.push(o.es);
      }
      qs.push({ kind: 'word', theme: t, word: w, answer: w.es,
        options: shuffleSeeded([w.es].concat(wrong), seed + '|wo' + i) });
    }
    for (var j = 0; j < 3; j++) {
      var tb = th[(4 + j) % n], d = tb.blank;
      qs.push({ kind: 'blank', theme: tb, blank: d, answer: d.answer,
        options: shuffleSeeded(d.options, seed + '|bo' + j) });
    }
    for (var c = 0; c < 3; c++) {
      var tc = th[(7 + c) % n], turns = tc.conversation.turns;
      var turn = turns[Math.floor(rngFrom(seed + '|t' + c)() * turns.length)];
      qs.push({ kind: 'turn', theme: tc, turn: turn, answer: turn.answer,
        options: shuffleSeeded(turn.options.map(function (x) { return x.t; }), seed + '|to' + c) });
    }
    return shuffleSeeded(qs, seed + '|orden');
  }
  function renderLevelTest(lang, levelId) {
    preloadAudio(lang, levelId);
    var L = DATA[lang], code = L.code;
    var rec = testRecord(lang, levelId);
    var qs = testQuestions(lang, levelId, lang + '|' + levelId + '|prueba|' + rec.tries);
    var i = 0, right = 0, missed = [], picked = null;
    setHeader('Prueba del nivel ' + levelId, L.flag + ' ' + L.name, L.flag, function () { renderLang(lang); }, 2);

    function question() {
      var q = qs[i], s = stack();
      s.appendChild(progressNode(i + 1, qs.length, 'Pregunta'));
      if (q.kind === 'word') {
        s.appendChild(el('p', 'instruction', '🤔 ¿Qué quiere decir?'));
        var card = el('div', 'card center');
        card.appendChild(el('p', 'word-big', q.word.w));
        if (picked !== null) card.appendChild(el('p', 'pron', 'Se pronuncia: «' + q.word.pron + '»'));
        s.appendChild(card);
        s.appendChild(audioRow(q.word.w, code));
      } else if (q.kind === 'blank') {
        s.appendChild(el('p', 'instruction', '🧩 ¿Qué palabra falta?'));
        var bc = el('div', 'card center'), ph = el('p', 'phrase');
        ph.appendChild(document.createTextNode(q.blank.before));
        ph.appendChild(el('span', 'blank-slot', picked !== null ? q.answer : '____'));
        ph.appendChild(document.createTextNode(q.blank.after));
        bc.appendChild(ph);
        bc.appendChild(el('p', 'translation', '🇲🇽 ' + q.blank.es));
        s.appendChild(bc);
      } else {
        s.appendChild(el('p', 'instruction', '💬 ¿Qué responde usted?'));
        var bubble = el('div', 'speech-bubble');
        bubble.appendChild(el('p', 'speaker', 'Le dicen'));
        bubble.appendChild(el('p', 'phrase', q.turn.other));
        if (q.turn.otherPron) bubble.appendChild(el('p', 'pron', 'Se pronuncia: «' + q.turn.otherPron + '»'));
        if (picked !== null) bubble.appendChild(el('p', 'translation', '🇲🇽 ' + q.turn.otherEs));
        s.appendChild(bubble);
        var ar = audioRow(q.turn.other, code);
        ar.className += ' compact';
        s.appendChild(ar);
      }
      if (picked === null) {
        q.options.forEach(function (opt) {
          s.appendChild(button('option-btn' + (q.kind === 'turn' ? ' left' : ''), opt, function () {
            picked = opt;
            if (opt === q.answer) right++;
            else if (missed.indexOf(q.theme) === -1) missed.push(q.theme);
            var say = q.kind === 'blank' ? q.blank.before + q.answer + q.blank.after
              : q.kind === 'turn' ? q.answer : '';
            var sayIt = say ? function () { speak(say, code, 0.95); } : null;
            if (opt === q.answer) rightSound(sayIt);
            else if (sayIt) sayIt();
            show(question());
          }));
        });
      } else {
        // Ya contestó: solo el resultado, sin botones que tapen nada.
        // Un renglón corto, para que el botón de abajo no lo tape.
        var good = picked === q.answer;
        s.appendChild(feedbackNode(good ? 'good' : 'soft', (good ? '🎉 ¡Correcto! ' : '') +
          (q.kind === 'word' ? 'Quiere decir: «' + q.answer + '»'
            : good ? '' : 'La respuesta es: «' + q.answer + '»')));
        var last = i === qs.length - 1;
        s.appendChild(nextButton(last ? 'Ver mi resultado\u00a0➜' : 'Siguiente pregunta\u00a0➜', function () {
          stopSpeaking();
          if (last) { show(result()); return; }
          i++; picked = null; show(question());
        }, { done: false }));
      }
      return s;
    }

    function result() {
      var tests = storeGet(KEYS.tests, {}) || {};
      var key = lang + ':' + levelId, before = tests[key] || { tries: 0 };
      tests[key] = { tries: (before.tries || 0) + 1, best: Math.max(before.best || 0, right) };
      storeSet(KEYS.tests, tests);
      var passed = right >= TEST_PASS;
      if (passed) partySound();
      var s = stack(), card = el('div', 'card celebrate');
      card.appendChild(el('span', 'party', passed ? '🏅' : '💪'));
      card.appendChild(el('h2', 'title', passed ? '¡Prueba aprobada' + callName() + '!' : '¡Buen intento' + callName() + '!'));
      card.appendChild(el('p', 'lead', 'Acertó ' + right + ' de ' + qs.length + '.' +
        (passed ? '' : ' Con ' + TEST_PASS + ' se aprueba.')));
      if (passed) {
        var nextLv = LEVELS[LEVELS.indexOf(levelInfo(levelId)) + 1];
        var hasNext = nextLv && levelsOf(lang).some(function (g) { return g.info.id === nextLv.id; });
        card.appendChild(el('p', 'soft', hasNext
          ? 'Ya puede pasar al ' + nextLv.name + '. Lo encuentra con el botón verde.'
          : 'Domina todo lo que hay en este nivel. ¡Felicidades!'));
      }
      s.appendChild(card);
      if (missed.length) {
        s.appendChild(el('h2', 'title', passed ? 'Para quedar perfecto, repase:' : 'Le conviene repasar:'));
        missed.forEach(function (t) {
          s.appendChild(pickCard(t.icon || '📖', t.title, t.desc || '', el('span', 'arrow', '➜'), function () {
            renderLesson(lang, t.id, 0);
          }));
        });
      }
      s.appendChild(button('btn btn-green', '📖 Volver a los temas', function () { renderLang(lang); }));
      s.appendChild(button('btn', '🔁 Hacer otra prueba', function () { renderLevelTest(lang, levelId); }));
      return s;
    }

    show(question());
  }

  /* ------------------------- La lección guiada ------------------------- */

  /* Descanso a media lección. No es un paso (los pasos guardados no se
     recorren): sale al pasar la mitad, donde cambia el tipo de ejercicio.
     Las lecciones cortas no lo llevan. */
  var REST_FROM = 16;
  function restStep(steps) {
    if (steps.length < REST_FROM) return -1;
    var half = steps.length / 2, best = -1;
    for (var i = 1; i < steps.length - 1; i++) {
      if (steps[i].type === steps[i - 1].type) continue;
      if (best < 0 || Math.abs(i - half) < Math.abs(best - half)) best = i;
    }
    return best;
  }
  function renderRest(lang, theme, stepIndex) {
    // Se guarda ya el paso que sigue: descanse o cierre la app, ahí vuelve.
    saveProgress(slotFor(lang, theme), lang, theme.id, stepIndex);
    var s = stack();
    var card = el('div', 'card center');
    card.appendChild(el('span', 'party', '☕'));
    card.appendChild(el('h2', 'title', '¡Va muy bien' + callName() + '!'));
    card.appendChild(el('p', 'lead', 'Ya va a la mitad y todo quedó guardado.'));
    s.appendChild(card);
    // Fijo abajo: con letra grande también se ve sin bajar la pantalla.
    s.appendChild(nextButton('▶ Seguir', function () { renderLesson(lang, theme.id, stepIndex); }, { done: false }));
    s.appendChild(button('btn', '🏠 Descansar', renderHome));
    show(s);
  }

  function renderLesson(lang, themeId, stepIndex) {
    var L = DATA[lang];
    var theme = null;
    allThemes(lang).forEach(function (t) { if (t.id === themeId) theme = t; });
    if (!theme) { renderHome(); return; }
    preloadAudio(lang, audioPartOf(theme));
    var steps = lessonSteps(lang, theme);
    stepIndex = Math.max(0, Math.min(stepIndex, steps.length - 1));
    var step = steps[stepIndex];

    if (step.type === 'closing') {
      var done = storeGet(KEYS.done, {}) || {};
      done[lang + ':' + theme.id] = true;
      storeSet(KEYS.done, done);
      clearProgress(slotFor(lang, theme));
    } else {
      saveProgress(slotFor(lang, theme), lang, theme.id, stepIndex);
    }

    setHeader(theme.title, theme.bookId ? '📚 ' + bookById(lang, theme.bookId).title + (theme.resumen ? ' · Resumen' : '') : L.flag + ' ' + L.name,
      theme.icon || L.flag, function () {
        backToThemes(lang, theme); // vuelve a temas sin perder el paso guardado
      }, theme.bookId ? 3 : 2);

    var ctx = {
      lang: lang, L: L, theme: theme,
      cross: derivedFor(lang, theme).crossLesson,
      reader: theme.bookId ? null : '🔊 Lectura en voz alta',
      next: function () {
        stopSpeaking();
        if (stepIndex + 1 === restStep(steps)) renderRest(lang, theme, stepIndex + 1);
        else renderLesson(lang, themeId, stepIndex + 1);
      }
    };

    var s = stack();
    if (stepIndex === 0) s.appendChild(voiceNotice(L));
    s.appendChild(progressNode(stepIndex + 1, steps.length, 'Paso'));

    if (step.type === 'card') {
      var word = theme.words[step.i];
      s.appendChild(el('p', 'instruction', '📖 Palabra nueva'));
      s.appendChild(wordCard({
        L: L, word: word, colorIndex: step.i,
        onKnow: function () { markWord(lang, theme, word, true, true); ctx.next(); },
        onReview: function () { markWord(lang, theme, word, false, true); ctx.next(); }
      }));
    } else if (step.type === 'quiz') s.appendChild(quizStep(ctx, step.i));
    else if (step.type === 'blank') s.appendChild(blankStep(ctx));
    else if (step.type === 'build') s.appendChild(sentenceStep(ctx, theme.build, 'build'));
    else if (step.type === 'complex') s.appendChild(sentenceStep(ctx, theme.complex, 'complex'));
    else if (step.type === 'turn') s.appendChild(turnStep(ctx, step.i));
    else if (step.type === 'mic') s.appendChild(micStep(ctx));
    else if (step.type === 'note') s.appendChild(noteStep(ctx));
    else if (step.type === 'grammar') s.appendChild(grammarStep(ctx));
    else if (step.type === 'reading') s.appendChild(readingStep(ctx, theme.reading));
    else if (step.type === 'cross') s.appendChild(crossStep(ctx, step.i));
    else s.appendChild(closingStep(ctx));

    show(s);
  }


  /* ------------------------- Secciones sueltas -------------------------
     «Crear oraciones» y «Crucigramas» con puerta propia, para entrar
     directo sin recorrer la lección. NUNCA tocan el progreso de la
     lección guiada: las oraciones guardan su propio avance
     en KEYS.sentences (y su lugar aparte en KEYS.progress, para «Seguir
     donde iba») y el crucigrama solo manda al repaso lo que se falla. */

  function sentenceList(lang, theme) {
    var extra = theme.extra || (EXTRA[lang] && EXTRA[lang][theme.id]) || {};
    var list = [];
    function add(type, items, tag) {
      (items || []).forEach(function (d, i) {
        if (d) list.push({ type: type, d: d, seed: tag + '|' + i });
      });
    }
    // En orden de dificultad: huecos, armar, completas.
    add('blank', [theme.blank].concat(extra.blanks || []), 'sec-blank');
    add('build', [theme.build].concat(extra.builds || []), 'sec-build');
    add('complex', [theme.complex].concat(extra.complexes || []), 'sec-complex');
    return list;
  }

  function sentenceSaved(lang, themeId) {
    var all = storeGet(KEYS.sentences, {}) || {};
    var n = all[lang + ':' + themeId];
    return typeof n === 'number' && n > 0 ? n : 0;
  }
  // Terminado y «dónde va» se guardan aparte, para que hacerlas otra vez
  // no quite el ✓. Antes solo había el índice: si está al final, cuenta.
  function sentencesDone(lang, themeId, total) {
    return isFinished('sent', lang, themeId) || (total > 0 && sentenceSaved(lang, themeId) >= total);
  }
  function sentenceSave(lang, themeId, n) {
    var all = storeGet(KEYS.sentences, {}) || {};
    all[lang + ':' + themeId] = n;
    storeSet(KEYS.sentences, all);
  }

  function renderSectionThemes(lang, section, bookId) {
    var L = DATA[lang];
    var book = bookId ? bookById(lang, bookId) : null;
    var isSent = section === 'sentences';
    setHeader(isSent ? '🧩 Crear oraciones' : '✏️ Crucigramas',
      book ? '📚 ' + book.title : L.flag + ' ' + L.name + ' · Toque un tema', book ? book.icon : L.flag,
      function () { if (book) renderBook(lang, book.id); else renderLang(lang); }, book ? 3 : 2);
    var s = stack();
    s.appendChild(el('p', 'lead center', isSent
      ? 'Primero la palabra que falta, luego armar la oración y al final las más completas. Su avance se guarda solo.'
      : 'Solo toque la respuesta correcta. Sin teclado y sin prisas.'));
    function themeCard(theme) {
      var right = el('span', 'arrow', '➜'), desc;
      if (isSent) {
        var total = sentenceList(lang, theme).length;
        var saved = sentenceSaved(lang, theme.id);
        desc = total + ' oraciones';
        if (sentencesDone(lang, theme.id, total)) {
          right = el('span', 'done-mark', '✓ Listo');
          // Las está haciendo otra vez: sigue listo y además dice dónde va.
          if (saved > 0 && saved < total) desc += ' · Otra vez: va en la ' + (saved + 1);
        } else if (saved > 0) right = el('span', 'saved-mark', '▶ Va en la ' + (saved + 1) + ' de ' + total);
      } else {
        desc = 'Crucigrama de ' + derivedFor(lang, theme).cross.placements.length + ' palabras';
        if (isFinished('cross', lang, theme.id)) right = el('span', 'done-mark', '✓ Listo');
      }
      return pickCard(theme.icon || '📖', theme.title, desc, right, function () {
        if (isSent) {
          var t = sentenceList(lang, theme).length;
          var sv = sentenceSaved(lang, theme.id);
          renderSentenceTheme(lang, theme.id, sv < t ? sv : 0);
        } else renderCrossTheme(lang, theme.id, 0);
      });
    }
    var groups = book ? [] : levelsOf(lang);
    if (groups.length > 1) {
      var lastSent = isSent ? getProgress(SENT_SLOT) : null;
      var current = lastSent && lastSent.lang === lang && !lastSent.theme.bookId
        ? levelOf(lastSent.theme) : currentLevel(lang);
      groups.forEach(function (g) {
        var head = el('div', 'level-head');
        head.appendChild(el('h2', 'title', g.info.icon + ' ' + g.info.name));
        s.appendChild(head);
        s.appendChild(levelCards(lang, g, current, themeCard));
      });
    } else if (book) {
      bookPartList(s, book, themeCard);
    } else {
      L.themes.forEach(function (t) { s.appendChild(themeCard(t)); });
    }
    show(s);
  }

  function themeById(lang, themeId) {
    var theme = null;
    allThemes(lang).forEach(function (t) { if (t.id === themeId) theme = t; });
    return theme;
  }

  function renderSentenceTheme(lang, themeId, idx) {
    var L = DATA[lang];
    var theme = themeById(lang, themeId);
    if (!theme) { renderHome(); return; }
    preloadAudio(lang, audioPartOf(theme));
    var list = sentenceList(lang, theme);
    setHeader('🧩 Crear oraciones', L.flag + ' ' + L.name + ' · ' + theme.title,
      theme.icon || L.flag, function () { renderSectionThemes(lang, 'sentences', theme.bookId); },
      theme.bookId ? 4 : 3);

    if (idx >= list.length || sentencesDone(lang, theme.id, list.length)) markFinished('sent', lang, theme.id);
    if (idx >= list.length) {
      sentenceSave(lang, theme.id, list.length);
      partySound();
      clearProgress(SENT_SLOT);
      var done = stack();
      var card = el('div', 'card celebrate');
      card.appendChild(el('span', 'party', '🎉'));
      card.appendChild(el('h2', 'title', '¡Todas las oraciones' + callName() + '!'));
      card.appendChild(el('p', 'lead',
        'Terminó las ' + list.length + ' oraciones de «' + theme.title + '» en ' + L.name + '. Eso ya es formar frases de verdad.'));
      done.appendChild(card);
      done.appendChild(button('btn btn-green', '🧩 Otro tema de oraciones',
        function () { renderSectionThemes(lang, 'sentences', theme.bookId); }));
      done.appendChild(button('btn', '↺ Hacerlas otra vez',
        function () { renderSentenceTheme(lang, themeId, 0); }));
      done.appendChild(button('btn', '🏠 Inicio', renderHome));
      show(done);
      return;
    }

    idx = Math.max(0, idx);
    sentenceSave(lang, theme.id, idx); // avance propio, no el de la lección
    saveProgress(SENT_SLOT, lang, theme.id, idx); // para «Seguir donde iba»
    var item = list[idx];
    var ctx = {
      lang: lang, L: L, theme: theme,
      next: function () { stopSpeaking(); renderSentenceTheme(lang, themeId, idx + 1); }
    };
    var s = stack();
    s.appendChild(progressNode(idx + 1, list.length, 'Oración'));
    if (item.type === 'blank') s.appendChild(blankStep(ctx, item.d, item.seed));
    else s.appendChild(sentenceStep(ctx, item.d, item.type, item.seed));
    show(s);
  }

  function renderCrossTheme(lang, themeId, i) {
    var L = DATA[lang];
    var theme = themeById(lang, themeId);
    if (!theme) { renderHome(); return; }
    preloadAudio(lang, audioPartOf(theme));
    var cross = derivedFor(lang, theme).cross;
    setHeader('✏️ Crucigramas', L.flag + ' ' + L.name + ' · ' + theme.title,
      theme.icon || L.flag, function () { renderSectionThemes(lang, 'cross', theme.bookId); },
      theme.bookId ? 4 : 3);

    if (i >= cross.placements.length) {
      markFinished('cross', lang, theme.id);
      partySound();
      var done = stack();
      var card = el('div', 'card celebrate');
      card.appendChild(el('span', 'party', '🎉'));
      card.appendChild(el('h2', 'title', '¡Crucigrama completo' + callName() + '!'));
      card.appendChild(el('p', 'lead', 'Así quedó el de «' + theme.title + '»:'));
      done.appendChild(card);
      var solvedSet = {};
      cross.placements.forEach(function (_, pi) { solvedSet[pi] = true; });
      done.appendChild(crossGridNode(cross, -1, solvedSet));
      done.appendChild(button('btn btn-green', '✏️ Otro crucigrama',
        function () { renderSectionThemes(lang, 'cross', theme.bookId); }));
      done.appendChild(button('btn', '🏠 Inicio', renderHome));
      show(done);
      return;
    }

    var ctx = {
      lang: lang, L: L, theme: theme, standalone: true,
      next: function () { stopSpeaking(); renderCrossTheme(lang, themeId, i + 1); }
    };
    var s = stack();
    s.appendChild(crossStep(ctx, i));
    show(s);
  }

  /* ------------------------- Repasar -------------------------
     De TODOS los idiomas juntos, para que haya un solo botón y cero
     decisiones: cada tarjeta dice con bandera de qué idioma es.
     Primero lo vencido; si no hay, práctica tranquila de lo aprendido. */

  function renderReview() {
    var entries = srsEntries();
    var due = dueEntries(entries);

    if (!entries.length) {
      setHeader('Repasar', 'Todavía no hay palabras guardadas', '🔁', renderHome, 1);
      var s = stack();
      var card = el('div', 'card center');
      card.appendChild(el('span', 'party', '🌱'));
      card.appendChild(el('h2', 'title', 'Aquí van a vivir sus palabras'));
      card.appendChild(el('p', 'lead', 'En cuanto haga su primera lección, las palabras se guardan aquí y vuelven solitas cuando toque repasarlas.'));
      s.appendChild(card);
      s.appendChild(button('btn btn-green', '🌍 Ver los idiomas', renderHome));
      show(s);
      return;
    }

    var queue = due.length ? due.slice(0, 15) : entries.slice().sort(function (a, b) {
      return (a.rec.due || '') < (b.rec.due || '') ? -1 : 1;
    }).slice(0, 10);
    renderReviewCard(queue, 0, due.length > 0);
  }

  function renderReviewCard(queue, i, isDue) {
    setHeader('Repasar',
      isDue ? 'Lo que le toca hoy, de todos sus idiomas' : 'Práctica tranquila de lo que ya aprendió',
      '🔁', renderHome, 1);

    if (i >= queue.length) {
      partySound();
      var s = stack();
      var card = el('div', 'card celebrate');
      card.appendChild(el('span', 'party', '🎉'));
      card.appendChild(el('h2', 'title', '¡Muy bien' + callName() + '!'));
      card.appendChild(el('p', 'lead',
        'Repasó ' + queue.length + (queue.length === 1 ? ' palabra' : ' palabras') +
        '. Así, de a poquito, se queda todo.'));
      s.appendChild(card);
      s.appendChild(button('btn btn-green', '🏠 Inicio', renderHome));
      show(s);
      return;
    }

    var entry = queue[i];
    var curPart = audioPartOf(entry.theme);
    activeAudioPart[entry.lang] = curPart;
    preloadClip(entry.word.w, entry.L.code, curPart);
    if (queue[i + 1]) preloadClip(queue[i + 1].word.w, queue[i + 1].L.code, audioPartOf(queue[i + 1].theme));
    var s2 = stack();
    s2.appendChild(progressNode(i + 1, queue.length, 'Tarjeta'));
    s2.appendChild(wordCard({
      L: entry.L,
      word: entry.word,
      colorIndex: i,
      topLabel: entry.L.flag + ' ' + entry.L.name + ' · ' + entry.theme.title,
      onKnow: function () {
        markWord(entry.lang, entry.theme, entry.word, true, false);
        renderReviewCard(queue, i + 1, isDue);
      },
      onReview: function () {
        markWord(entry.lang, entry.theme, entry.word, false, false);
        renderReviewCard(queue, i + 1, isDue);
      }
    }));
    show(s2);
  }

  /* ------------------------- Libros -------------------------
     Para acompañar el libro que la persona está leyendo: la historia
     en partes (cada una es un tema con su lección), sus crucigramas,
     sus oraciones y lecturas cortas con preguntas. */

  function backToThemes(lang, theme) {
    if (theme && theme.bookId) renderBook(lang, theme.bookId);
    else renderLang(lang);
  }

  // Lectura corta: texto con audio, traducción a pedido y preguntas de
  // comprensión, una por una. Sirve en la lección y suelta.
  /* ------------------------- Lector con avatar -------------------------
     Un personaje dibujado lee el texto en voz alta: mueve la boca al
     ritmo de la voz y la palabra que va diciendo se marca en el texto,
     como karaoke. Tocar una palabra la dice sola. Todo es local: no
     necesita internet ni servicios de pago. */
  var AVATAR_SVG =
    '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" focusable="false">' +
    '<defs><clipPath id="pf-av-clip"><circle cx="60" cy="60" r="56.5"/></clipPath>' +
    '<clipPath id="pf-shirt"><path d="M16 122 C18 100 36 92 60 92 C84 92 102 100 104 122 Z"/></clipPath></defs>' +
    '<circle cx="60" cy="60" r="58" fill="#e3f1f3" stroke="#2a7f8a" stroke-width="3"/>' +
    '<g clip-path="url(#pf-av-clip)">' +
      '<path d="M16 122 C18 100 36 92 60 92 C84 92 102 100 104 122 Z" fill="#fff"/>' +
      '<g clip-path="url(#pf-shirt)" stroke="#1e3a5f" stroke-width="4">' +
        '<line x1="0" y1="102" x2="120" y2="102"/><line x1="0" y1="111" x2="120" y2="111"/>' +
        '<line x1="0" y1="120" x2="120" y2="120"/></g>' +
      '<rect x="52" y="78" width="16" height="16" fill="#e8b48c"/>' +
      '<path d="M51 92 L60 102 L69 92 Z" fill="#e8b48c"/>' +
      '<circle cx="35" cy="62" r="5.5" fill="#f3c9a0"/><circle cx="85" cy="62" r="5.5" fill="#f3c9a0"/>' +
      '<ellipse cx="60" cy="61" rx="25" ry="27" fill="#f3c9a0"/>' +
      '<path d="M35 56 C35 44 44 40 60 40 C76 40 85 44 85 56 C81 49 72 46 60 46 C48 46 39 49 35 56 Z" fill="#5b3a24"/>' +
      '<rect x="34" y="36" width="52" height="9" rx="4" fill="#1e3a5f"/>' +
      '<ellipse cx="60" cy="34" rx="28" ry="8" fill="#fff" stroke="#1e3a5f" stroke-width="2"/>' +
      '<circle cx="60" cy="25" r="6" fill="#d33a2c"/>' +
      '<path d="M44 53 Q50 49.5 55 52.5" stroke="#5b3a24" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M65 52.5 Q70 49.5 76 53" stroke="#5b3a24" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<g class="pf-eyes"><ellipse cx="50" cy="60" rx="3.3" ry="4.2" fill="#1c2b3a"/>' +
        '<ellipse cx="70" cy="60" rx="3.3" ry="4.2" fill="#1c2b3a"/>' +
        '<circle cx="51.2" cy="58.6" r="1.1" fill="#fff"/><circle cx="71.2" cy="58.6" r="1.1" fill="#fff"/></g>' +
      '<path d="M60 62 Q63.5 68 59 70" stroke="#c98b62" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="43" cy="72" r="5" fill="#f19c9c" opacity=".45"/><circle cx="77" cy="72" r="5" fill="#f19c9c" opacity=".45"/>' +
      '<path class="pf-smile" d="M51 77 Q60 84.5 69 77" stroke="#8a2f2f" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
      '<g class="pf-mouth" transform="translate(60 78) scale(1 0) translate(-60 -78)">' +
        '<ellipse cx="60" cy="79" rx="8.5" ry="6" fill="#7a1f2b"/>' +
        '<ellipse cx="60" cy="82.5" rx="4.8" ry="2.2" fill="#e57b7b"/></g>' +
    '</g></svg>';

  // Hasta dónde tapa el encabezado cuando está fijo (con letra grande o
  // en pantallas bajas no lo está, y entonces no tapa nada).
  function stickyHeaderBottom() {
    var header = document.getElementById('app-header');
    if (!header || window.getComputedStyle(header).position !== 'sticky') return 0;
    return header.getBoundingClientRect().bottom;
  }

  // Estado del lector, aparte del DOM: si la pantalla se vuelve a
  // pintar (traducción, preguntas) mientras habla, sigue marcando.
  function readerState() {
    var st = { cur: -1, tap: -1, mouth: 0, talking: false, spans: [], av: null, mouthEl: null, smileEl: null,
      mode: 'idle', lastWord: 0, rate: 0.95, pausedAt: null, onMode: null };
    st.setMode = function (m) { st.mode = m; if (st.onMode) st.onMode(); };
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function mark(i, on) { if (st.spans[i]) st.spans[i].classList.toggle('on', on); }
    function keepVisible(span) {
      if (!span || !span.getBoundingClientRect) return;
      var r = span.getBoundingClientRect();
      var top = stickyHeaderBottom();
      // La barra de «Pausar» también tapa: la palabra debe quedar arriba.
      var bar = document.querySelector('.reading-now');
      var bottom = Math.min(window.innerHeight - 24, bar ? bar.getBoundingClientRect().top : Infinity);
      if (r.top < top + 8 || r.bottom > bottom) {
        try { span.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); }
        catch (e) { span.scrollIntoView(); }
      }
    }
    function paintMouth() {
      if (!st.mouthEl) return;
      var m = st.mouth;
      st.mouthEl.setAttribute('transform', 'translate(60 78) scale(1 ' + m.toFixed(2) + ') translate(-60 -78)');
      st.smileEl.style.opacity = m > 0.12 ? '0' : '1';
    }
    st.attach = function (spans, av) {
      st.spans = spans;
      st.av = av;
      st.mouthEl = av.querySelector('.pf-mouth');
      st.smileEl = av.querySelector('.pf-smile');
      mark(st.cur, true);
      mark(st.tap, true);
      av.classList.toggle('talking', st.talking);
      paintMouth();
    };
    st.follow = {
      awake: true,
      onWord: function (i) {
        if (!st.talking) { st.talking = true; if (st.av) st.av.classList.add('talking'); }
        mark(st.cur, false);
        st.cur = i;
        mark(i, true);
        if (i >= 0) { st.lastWord = i; keepVisible(st.spans[i]); }
        if (st.onWordHook) st.onWordHook(i);
      },
      onMouth: function (m) {
        st.mouth = st.mouth * 0.45 + m * 0.55;
        if (m === 0 && st.mouth < 0.05) st.mouth = 0;
        paintMouth();
      },
      onEnd: function () {
        if (st.mode === 'playing') st.setMode('idle');
        mark(st.cur, false);
        // En pausa la palabra donde se quedó sigue marcada, para saber dónde va.
        st.cur = st.mode === 'paused' ? st.lastWord : -1;
        mark(st.cur, true);
        st.talking = false;
        st.mouth = 0;
        if (st.av) st.av.classList.remove('talking');
        paintMouth();
      }
    };
    st.tapWord = function (i, text, code) {
      st.follow.onEnd();          // si estaba leyendo, se corta la lectura
      mark(st.tap, false);
      st.tap = i;
      mark(i, true);
      var mine = i;
      speak(text, code, 0.8, {
        onWord: function () {}, onMouth: st.follow.onMouth,
        onEnd: function () { st.follow.onMouth(0); }
      });
      setTimeout(function () { if (st.tap === mine) { mark(mine, false); st.tap = -1; } }, 1400);
    };
    return st;
  }
  function cleanWord(t) {
    return t.replace(/^[«"“(¿¡]+/, '').replace(/[»"”),.;:!?…]+$/, '');
  }
  function readerCard(text, code, who, st, extra) {
    var lang = (code || '').split('-')[0].toLowerCase();
    var card = el('div', 'card reader');
    var head = el('div', 'reader-head');
    var av = el('div', 'avatar');
    av.setAttribute('aria-hidden', 'true');
    av.innerHTML = AVATAR_SVG;
    head.appendChild(av);
    var name = el('div', 'reader-name');
    name.appendChild(el('strong', null, who));
    name.appendChild(el('span', 'soft small', 'Toque una palabra para oírla sola.'));
    head.appendChild(name);
    card.appendChild(head);
    var body = el('div', 'reader-body');
    var p = el('p', 'reading-text reader-text');
    p.lang = code;
    var spans = [];
    speechChunks(text, lang).forEach(function (c, k) {
      if (k) p.appendChild(document.createTextNode(' '));
      if (!c.word) { p.appendChild(document.createTextNode(c.text)); return; }
      var s = el('span', 'rw', c.text);
      var wi = spans.length;
      var said = cleanWord(c.text);
      if (hasTTS || clipFor(said, code)) {
        s.addEventListener('click', function () { st.tapWord(wi, said, code); });
      }
      spans.push(s);
      p.appendChild(s);
    });
    body.appendChild(p);
    if (extra) body.appendChild(extra);
    card.appendChild(body);
    st.attach(spans, av);
    return card;
  }
  // «above»: los botones van antes del texto (lecturas). Al leer, «Pausar»
  // se fija abajo y su lugar de arriba se conserva para que nada brinque.
  function readerButtons(text, code, st, above) {
    if (!hasTTS && !clipFor(text, code)) { var none = el('div'); none.hidden = true; return none; }
    var row = el('div', 'btn-row reader-controls' + (above ? ' above' : ''));
    var holder = above ? add(el('div'), row) : row;
    function play(rate) {
      st.rate = rate; st.lastWord = 0; st.pausedAt = null;
      st.setMode('playing');
      speak(text, code, rate, st.follow);
    }
    function render() {
      if (above) {
        if (st.mode === 'playing' && holder.offsetHeight) st.rowHeight = holder.offsetHeight;
        holder.style.minHeight = st.mode === 'playing' && st.rowHeight ? st.rowHeight + 'px' : '';
      }
      row.innerHTML = '';
      // Mientras lee, «Pausar» queda fijo abajo: el texto se va
      // desplazando y el botón no debe quedarse fuera de la pantalla.
      row.classList.toggle('reading-now', st.mode === 'playing');
      if (st.topPanel && st.mode !== 'idle') row.appendChild(st.topPanel);
      if (st.mode === 'playing') {
        row.appendChild(button('btn btn-primary btn-pause', '⏸ Pausar', function () {
          st.setMode('paused');
          st.pausedAt = pauseSpeaking();
        }));
      } else if (st.mode === 'paused') {
        row.appendChild(button('btn btn-primary', '▶️ Seguir leyendo', function () {
          st.setMode('playing');
          speakFrom(text, code, st.rate, st.follow, st.pausedAt, st.lastWord);
        }));
        row.appendChild(button('btn', '↺ Desde el inicio', function () { play(st.rate); }));
      } else {
        row.appendChild(button('btn btn-primary', '🔊 Escuchar', function () { play(0.95); }));
        row.appendChild(button('btn', '🐢 Lento', function () { play(0.65); }));
      }
    }
    st.onMode = render;
    render();
    return holder;
  }

  function readingStep(ctx, r) {
    var qi = 0, tried = {}, solved = false, wrong = false, showEs = false;
    var questions = r.questions || [];
    var rd = readerState();
    return mount(function (draw) {
      var s = stack();
      s.appendChild(el('p', 'instruction', '📖 Lea con calma: ' + r.title));
      var es = showEs ? el('p', 'translation reading-es', '🇲🇽 ' + r.es) : null;
      s.appendChild(readerButtons(r.fr, ctx.L.code, rd, true));
      s.appendChild(readerCard(r.fr, ctx.L.code, ctx.reader || 'Conseil le lee', rd, es));
      if (!showEs) {
        s.appendChild(button('btn', '👀 Ver la traducción', function () { showEs = true; draw(); }));
      }
      var q = questions[qi];
      if (!q) { s.appendChild(nextButton(null, ctx.next, { done: false })); return s; }

      var qc = el('div', 'card');
      qc.appendChild(el('p', 'soft small', 'Pregunta ' + (qi + 1) + ' de ' + questions.length));
      qc.appendChild(el('h3', 'title', q.q));
      s.appendChild(qc);
      if (solved) {
        s.appendChild(feedbackNode('good', '🎉 ¡Eso es' + callSometimes(qi) + '!', q.answer));
        var last = qi === questions.length - 1;
        s.appendChild(nextButton(last ? null : 'Siguiente pregunta ➜', function () {
          if (last) { ctx.next(); return; }
          qi++; tried = {}; solved = false; wrong = false; draw();
        }));
      } else {
        shuffleSeeded(q.options, ctx.lang + '|' + ctx.theme.id + '|read|' + qi).forEach(function (opt) {
          var b = button('option-btn left' + (tried[opt] ? ' tried' : ''), opt, function () {
            if (opt === q.answer) { solved = true; wrong = false; rightSound(); }
            else { tried[opt] = true; wrong = true; }
            draw();
          });
          if (tried[opt]) b.disabled = true;
          s.appendChild(b);
        });
        if (wrong) s.appendChild(feedbackNode('soft', 'Casi. Vuelva a leer el texto con calma: la respuesta está ahí.'));
      }
      return s;
    });
  }

  /* Las partes del libro en dos grupos: las que van con los capítulos y,
     aparte y bien marcado, el resumen de lo que falta de la historia. */
  function bookPartList(s, book, partCard) {
    var rest = book.parts.filter(function (p) { return p.resumen; });
    if (rest.length && book.chapters) s.appendChild(el('h2', 'title', '📖 ' + book.chapters));
    book.parts.forEach(function (p) { if (!p.resumen) add(s, partCard(p)); });
    if (!rest.length) return;
    var note = el('div', 'note-card book-rest');
    note.appendChild(el('p', 'note-title', '📕 Resumen del resto de la historia'));
    note.appendChild(el('p', null, 'Estas ' + rest.length + ' partes no son los capítulos que siguen: cuentan en corto ' +
      'lo que pasa después, hasta el final del libro.'));
    s.appendChild(note);
    rest.forEach(function (p) {
      var card = partCard(p);
      if (!card) return;
      card.querySelector('.grow').appendChild(el('span', 'rest-tag', 'Resumen'));
      card.classList.add('pick-rest');
      s.appendChild(card);
    });
  }

  function renderBook(lang, bookId) {
    stopSpeaking();
    var L = DATA[lang];
    var book = bookById(lang, bookId);
    if (!book) { renderLang(lang); return; }
    preloadAudio(lang, book.id);
    setHeader('Su libro', book.title, book.icon || '📚', function () { renderLang(lang); }, 2);
    var s = stack();
    var done = storeGet(KEYS.done, {}) || {};
    var progress = getProgress(bookSlot(book.id));

    var restCount = book.parts.filter(function (p) { return p.resumen; }).length;
    var intro = el('div', 'card center');
    intro.appendChild(el('h2', 'title', book.title));
    intro.appendChild(el('p', 'lead', book.author + (book.titleEs ? ' · «' + book.titleEs + '»' : '')));
    intro.appendChild(el('p', 'soft small',
      (restCount
        ? book.chapters + ' en ' + (book.parts.length - restCount) + ' partes, y un resumen del resto de la historia'
        : 'La historia en ' + book.parts.length + ' partes') +
      ', en francés sencillo, para practicar mientras lee el libro.'));
    s.appendChild(intro);

    var secCross = pickCard('✏️', 'Crucigramas del libro',
      'Las palabras de la historia, sin teclado.', el('span', 'arrow', '➜'),
      function () { renderSectionThemes(lang, 'cross', book.id); });
    secCross.className += ' pick-section pick-cross';
    s.appendChild(secCross);
    var secRead = pickCard('📖', 'Lecturas con preguntas',
      'Un texto corto de cada parte, con audio y preguntas.', el('span', 'arrow', '➜'),
      function () { renderReadingList(lang, book.id); });
    secRead.className += ' pick-section pick-book';
    s.appendChild(secRead);
    var secSent = pickCard('🧩', 'Oraciones del libro',
      'Arme frases de la historia tocando palabras.', el('span', 'arrow', '➜'),
      function () { renderSectionThemes(lang, 'sentences', book.id); });
    secSent.className += ' pick-section pick-sentences';
    s.appendChild(secSent);

    s.appendChild(el('h2', 'title', '🗺️ La historia, parte por parte'));
    s.appendChild(el('p', 'footer-note',
      'Cada parte trae palabras con audio, una lectura, oraciones, una conversación con los personajes y su crucigrama.'));
    bookPartList(s, book, function (part) {
      var isSaved = progress && progress.theme.id === part.id;
      var right = isSaved ? el('span', 'saved-mark', '▶ Va aquí')
        : done[lang + ':' + part.id] ? el('span', 'done-mark', '✓ Listo')
        : el('span', 'arrow', '➜');
      return pickCard(part.icon || '📖', part.title, part.desc || '', right, function () {
        renderLesson(lang, part.id, isSaved ? progress.step : 0);
      });
    });
    show(s);
  }

  function renderReadingList(lang, bookId) {
    stopSpeaking();
    var book = bookById(lang, bookId);
    if (!book) { renderLang(lang); return; }
    preloadAudio(lang, book.id);
    setHeader('📖 Lecturas', book.title, book.icon || '📚', function () { renderBook(lang, book.id); }, 3);
    var s = stack();
    s.appendChild(el('p', 'lead center', 'Escuche el texto, léalo con calma y conteste las preguntas.'));
    bookPartList(s, book, function (part) {
      if (!part.reading) return null;
      return pickCard(part.icon || '📖', part.title, '«' + part.reading.title + '» · ' +
        part.reading.questions.length + ' preguntas', arrowOrDone('read', lang, part.id),
        function () { renderReading(lang, part.id); });
    });
    show(s);
  }

  function renderReading(lang, partId) {
    var L = DATA[lang];
    var part = themeById(lang, partId);
    if (!part || !part.reading) { renderHome(); return; }
    preloadAudio(lang, audioPartOf(part));
    setHeader('📖 Lecturas', (part.resumen ? 'Resumen · ' : '') + part.title, part.icon || '📚', function () {
      stopSpeaking(); renderReadingList(lang, part.bookId);
    }, 4);
    var ctx = {
      lang: lang, L: L, theme: part,
      next: function () {
        stopSpeaking();
        markFinished('read', lang, part.id);
        partySound();
        var s = stack();
        var card = el('div', 'card celebrate');
        card.appendChild(el('span', 'party', '🎉'));
        card.appendChild(el('h2', 'title', '¡Lectura terminada' + callName() + '!'));
        card.appendChild(el('p', 'lead', 'Entendió «' + part.reading.title + '» en francés.'));
        s.appendChild(card);
        s.appendChild(button('btn btn-green', '📖 Otra lectura', function () { renderReadingList(lang, part.bookId); }));
        s.appendChild(button('btn', '📚 Volver al libro', function () { renderBook(lang, part.bookId); }));
        show(s);
      }
    };
    show(stack(readingStep(ctx, part.reading)));
  }

  /* ------------------------- Copia del avance -------------------------
     El avance vive en el navegador de este celular. Esta pantalla lo
     guarda en un archivo de texto (que se puede mandar por WhatsApp o
     correo) y lo recupera en otro celular. */

  // Las claves de la persona que está practicando, con su nombre de
  // siempre: así una copia sirve para cualquiera y en cualquier celular.
  function ownKeys() {
    var keys = [], prefix = storePrefix();
    try {
      for (var i = 0; i < window.localStorage.length; i++) {
        var k = window.localStorage.key(i);
        if (k && k.indexOf(prefix) === 0) keys.push(STORE_PREFIX + k.slice(prefix.length));
      }
    } catch (e) { /* nada */ }
    return keys;
  }
  // ¿Hay algo de avance? El tamaño de la letra y demás ajustes no cuentan.
  function hasAdvance() {
    return [KEYS.done, KEYS.srs, KEYS.sentences, KEYS.tests, KEYS.finished].some(function (k) {
      return Object.keys(storeGet(k, {}) || {}).length > 0;
    }) || Object.keys(progressSlots()).length > 0;
  }
  function collectBackup() {
    var data = {};
    ownKeys().forEach(function (k) {
      if (k === KEYS.backup) return;
      try { data[k] = window.localStorage.getItem(storeKey(k)); } catch (e) { /* nada */ }
    });
    return { app: 'poliglota-facil', version: 1, name: myName(), date: todayStr(), data: data };
  }
  function parseBackup(text) {
    var obj;
    try { obj = JSON.parse(text); } catch (e) { return null; }
    if (!obj || obj.app !== 'poliglota-facil' || !obj.data || typeof obj.data !== 'object') return null;
    var clean = {};
    var n = 0;
    Object.keys(obj.data).forEach(function (k) {
      var v = obj.data[k];
      if (k.indexOf(STORE_PREFIX) !== 0 || k === KEYS.backup || typeof v !== 'string') return;
      try { JSON.parse(v); } catch (e) { return; }
      clean[k] = v;
      n++;
    });
    if (!n) return null;
    return {
      date: typeof obj.date === 'string' ? obj.date : '',
      name: typeof obj.name === 'string' ? cleanName(obj.name) : '',
      data: clean
    };
  }
  function knownInBackup(b) {
    var srs = {};
    try { srs = JSON.parse(b.data[KEYS.srs] || '{}') || {}; } catch (e) { /* nada */ }
    return Object.keys(srs).filter(function (k) { return srs[k] && srs[k].known; }).length;
  }
  function applyBackup(b) {
    try {
      // Primero se escribe lo nuevo y después se borra lo que sobra:
      // si algo falla a medias, no se queda sin nada.
      Object.keys(b.data).forEach(function (k) { window.localStorage.setItem(storeKey(k), b.data[k]); });
      ownKeys().forEach(function (k) {
        if (k !== KEYS.backup && !Object.prototype.hasOwnProperty.call(b.data, k)) window.localStorage.removeItem(storeKey(k));
      });
    } catch (e) { return false; }
    storeSet(KEYS.backup, todayStr());
    if (b.name && !myName() && !people.list.length) { addPerson(b.name); }
    migrateProgress(); // la copia puede ser de antes del avance por idioma
    migrateWords();
    loadFont();
    return true;
  }
  function downloadText(text, name) {
    var url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  }
  // done('shared' | 'downloaded' | 'cancel')
  function saveBackup(done) {
    var text = JSON.stringify(collectBackup());
    var who = myName().toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '');
    var name = 'poliglota-copia-' + (who ? who + '-' : '') + todayStr() + '.txt';
    var file = null;
    try { file = new File([text], name, { type: 'text/plain' }); } catch (e) { /* nada */ }
    if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'Copia de Políglota Fácil' }).then(function () {
        done('shared');
      }).catch(function (err) {
        if (err && err.name === 'AbortError') { done('cancel'); return; }
        downloadText(text, name);
        done('downloaded', name);
      });
      return;
    }
    downloadText(text, name);
    done('downloaded', name);
  }

  function renderBackup() {
    stopSpeaking();
    setHeader('Guardar mi avance', 'Para no perderlo nunca', '💾', renderHome, 1);
    var state = { saved: null, fileName: '', error: '', pending: null, restored: false, empty: false };

    var input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt,text/plain,.json,application/json';
    input.hidden = true;

    show(stack(input, mount(function (draw) {
      input.onchange = function () {
        var f = input.files && input.files[0];
        input.value = '';
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function () {
          var b = parseBackup(String(reader.result || ''));
          state.error = b ? '' : 'Ese archivo no es una copia de Políglota Fácil. Busque el que se llama «poliglota-copia…».';
          state.pending = b;
          draw();
        };
        reader.onerror = function () { state.error = 'No se pudo abrir ese archivo. Pruebe otra vez.'; draw(); };
        reader.readAsText(f);
      };

      var s = stack();

      if (state.restored) {
        s.appendChild(feedbackNode('good', '¡Listo! Ya tiene su avance de vuelta. 🎉'));
        s.appendChild(nextButton('Ir al inicio ➜', renderHome));
        return s;
      }

      if (state.pending) {
        var b = state.pending;
        var c = el('div', 'card center');
        c.appendChild(el('h2', 'title', '📥 ¿Recuperar esta copia?'));
        c.appendChild(el('p', 'lead', 'Copia del ' + prettyDate(b.date) + ', con ' + knownInBackup(b) + ' palabras que ya sabía.'));
        // Que nadie pise el avance del otro sin darse cuenta.
        if (b.name && myName() && b.name !== myName()) {
          c.appendChild(el('p', 'lead', '⚠️ Esta copia es de ' + b.name + ', y aquí está practicando ' + myName() + '.'));
        }
        c.appendChild(el('p', 'lead soft', people.list.length > 1
          ? 'El avance de ' + myName() + ' en este celular se cambia por lo de la copia.'
          : 'Lo que tenga ahora en este celular se cambia por lo de la copia.'));
        s.appendChild(c);
        s.appendChild(button('btn btn-green', '✓ Sí, recuperar mi avance', function () {
          if (applyBackup(b)) { state.restored = true; state.pending = null; }
          else { state.error = 'No se pudo guardar en este celular. Revise que no esté en modo incógnito.'; state.pending = null; }
          draw();
        }));
        s.appendChild(button('btn', 'No, dejarlo como está', function () { state.pending = null; draw(); }));
        return s;
      }

      var intro = el('div', 'card');
      intro.appendChild(el('h2', 'title', '💾 Una copia de su avance' + callName()));
      intro.appendChild(el('p', 'lead', 'Su avance vive solo en este celular. Si cambia de teléfono o se borra el navegador, se pierde. Con una copia, lo recupera.'));
      var last = storeGet(KEYS.backup, null);
      intro.appendChild(el('p', 'lead soft', last
        ? 'Última copia: ' + prettyDate(last) + '.'
        : 'Todavía no ha guardado ninguna copia.'));
      if (people.list.length > 1) {
        intro.appendChild(el('p', 'lead soft', 'Es solo el avance de ' + myName() + '. Cada persona guarda la suya.'));
      }
      s.appendChild(intro);

      var save = button('btn btn-huge', '📤 Guardar una copia', function () {
        if (!hasAdvance()) { state.empty = true; draw(); return; }
        saveBackup(function (how, name) {
          if (how === 'cancel') return;
          storeSet(KEYS.backup, todayStr());
          state.saved = how;
          state.fileName = name || '';
          state.error = '';
          draw();
        });
      });
      save.appendChild(el('span', 'sub', 'Mándesela a su WhatsApp o a su correo'));
      s.appendChild(save);

      if (state.empty) {
        s.appendChild(feedbackNode('soft', 'Todavía no tiene avance que guardar.'));
      } else if (state.saved === 'shared') {
        s.appendChild(feedbackNode('good', '¡Listo! Copia guardada. 💛',
          'Déjela en un lugar seguro, por ejemplo en su propio chat de WhatsApp.'));
      } else if (state.saved === 'downloaded') {
        s.appendChild(feedbackNode('good', '¡Listo! Copia guardada. 💛',
          'Quedó en «Descargas» con el nombre ' + state.fileName + '.'));
      }

      s.appendChild(el('h2', 'title', '📥 Recuperar una copia'));
      s.appendChild(el('p', 'lead', 'Si cambió de celular, toque aquí y elija el archivo «poliglota-copia…» que guardó.'));
      s.appendChild(button('btn btn-primary', '📥 Abrir una copia', function () { input.click(); }));
      if (state.error) s.appendChild(feedbackNode('soft', state.error));
      return s;
    })));
  }

  /* ------------------------- Arranque ------------------------- */

  loadFont();
  migrateProgress();
  migrateWords();
  startHistory();
  if (!langKeys().length) {
    setHeader('Políglota Fácil', 'Idiomas a su ritmo', '🌍', null);
    var s = stack();
    var card = el('div', 'card center');
    card.appendChild(el('h2', 'title', 'Un momentito…'));
    card.appendChild(el('p', 'lead', 'No se cargaron las lecciones. Revise su conexión y vuelva a abrir la aplicación, por favor.'));
    s.appendChild(card);
    show(s);
  } else {
    renderStart();
  }

  // Pide al navegador que no borre el avance por falta de espacio o por
  // días sin uso. En Firefox eso abre una pregunta confusa: ahí no.
  if (navigator.storage && navigator.storage.persist && !/Firefox\//.test(navigator.userAgent || '')) {
    navigator.storage.persisted().then(function (yes) {
      if (!yes) return navigator.storage.persist();
    }).catch(function () { /* nada */ });
  }

  /* Cuando entra una versión nueva se recarga una sola vez, y solo en
     Inicio: si está en un ejercicio se espera a que vuelva, para no
     quitarle la pantalla a media lección. En la primera visita no hay
     nada que recargar: la página ya es la nueva. */
  function reloadForUpdate() {
    if (holdReload) return false; // está escribiendo su nombre: se espera
    updateReady = false;
    var RELOAD_KEY = 'poliglota-recarga';
    try {
      // Seguro contra un bucle: nunca dos recargas en 30 segundos.
      if (Date.now() - Number(window.sessionStorage.getItem(RELOAD_KEY) || 0) < 30000) return false;
      window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
      // Tras recargar no se vuelve a preguntar quién es.
      if (navDepth === 0 && !main.querySelector('.pick-person')) {
        window.sessionStorage.setItem(SAME_KEY, String(people.cur));
      }
    } catch (e) { return false; }
    window.location.reload();
    return true;
  }
  if ('serviceWorker' in navigator) {
    var hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController) { hadController = true; return; }
      updateReady = true;
      if (navDepth === 0 && navPos === 0) reloadForUpdate();
    });
  }

  // Aplicación instalable y que funciona sin conexión (rutas relativas).
  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        if (reg && reg.update) reg.update();
      }).catch(function () { /* sin SW la app igual funciona */ });
    });
  }
})();
