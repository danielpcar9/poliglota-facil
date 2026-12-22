/* Lista todas las frases que la app lee en voz alta, por idioma, en
   JSON por la salida estándar. La usa tools/make-audio.py.
   role «other» = lo que dice la otra persona en una conversación
   (se graba con otra voz, para que suene a plática de verdad). */
'use strict';
const path = require('path');
global.window = globalThis;
const root = path.join(__dirname, '..');
for (const l of ['fr', 'en', 'it']) {
  require(path.join(root, `data-${l}.js`));
  try { require(path.join(root, `levels-${l}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
  require(path.join(root, `sentences-${l}.js`));
}
require(path.join(root, 'book-verne-fr.js'));
const out = {};
for (const [lang, L] of Object.entries(globalThis.POLIGLOTA_DATA)) {
  const seen = new Map();
  const add = (text, role) => {
    if (!text) return;
    if (!seen.has(text) || role === 'other') seen.set(text, role || 'main');
  };
  const extra = (globalThis.POLIGLOTA_EXTRA || {})[lang] || {};
  const books = ((globalThis.POLIGLOTA_BOOKS || {})[lang] || []);
  const themes = L.themes.concat(...books.map((b) => b.parts));
  for (const t of themes) {
    t.words.forEach((w) => add(w.w));
    if (t.reading) add(t.reading.fr);
    ((t.grammar && t.grammar.examples) || []).forEach((ex) => add(ex.t));
    const ex = t.extra || extra[t.id] || {};
    [t.blank].concat(ex.blanks || []).forEach((b) => b && add(b.before + b.answer + b.after));
    [t.build, t.complex].concat(ex.builds || [], ex.complexes || []).forEach((s) => s && add(s.target));
    ((t.conversation && t.conversation.turns) || []).forEach((turn) => {
      add(turn.other, 'other');
      add(turn.answer);
    });
  }
  out[lang] = { code: L.code, texts: [...seen].map(([text, role]) => ({ text, role })) };
}
process.stdout.write(JSON.stringify(out));
