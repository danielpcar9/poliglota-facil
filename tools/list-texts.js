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
  const add = (text, role, part) => {
    if (!text) return;
    const prev = seen.get(text);
    if (!prev) {
      seen.set(text, { role: role || 'main', part: part || 'a1', parts: new Set([part || 'a1']) });
    } else {
      if (role === 'other') prev.role = 'other';
      prev.parts.add(part || 'a1');
    }
  };
  const extra = (globalThis.POLIGLOTA_EXTRA || {})[lang] || {};
  const books = ((globalThis.POLIGLOTA_BOOKS || {})[lang] || []);
  const entries = L.themes.map((t) => ({ t, part: (t.level || 'A1').toLowerCase() }))
    .concat(...books.map((b) => b.parts.map((t) => ({ t, part: (b.id || 'book').toLowerCase() }))));
  for (const { t, part } of entries) {
    t.words.forEach((w) => add(w.w, 'main', part));
    if (t.reading) add(t.reading.fr, 'main', part);
    ((t.grammar && t.grammar.examples) || []).forEach((ex) => add(ex.t, 'main', part));
    const ex = t.extra || extra[t.id] || {};
    [t.blank].concat(ex.blanks || []).forEach((b) => b && add(b.before + b.answer + b.after, 'main', part));
    [t.build, t.complex].concat(ex.builds || [], ex.complexes || []).forEach((s) => s && add(s.target, 'main', part));
    ((t.conversation && t.conversation.turns) || []).forEach((turn) => {
      add(turn.other, 'other', part);
      add(turn.answer, 'main', part);
    });
  }
  // Segunda pasada: registrar también en qué otros niveles aparece un texto
  // ya grabado (p. ej. fichas para armar oraciones u opciones de diálogo).
  const markUse = (text, part) => {
    if (!text) return;
    const rec = seen.get(text);
    if (rec && rec.role === 'main') rec.parts.add(part);
  };
  for (const { t, part } of entries) {
    t.words.forEach((w) => markUse(w.w, part));
    if (t.reading) markUse(t.reading.fr, part);
    ((t.grammar && t.grammar.examples) || []).forEach((ex) => markUse(ex.t, part));
    const ex = t.extra || extra[t.id] || {};
    [t.blank].concat(ex.blanks || []).forEach((b) => b && markUse(b.before + b.answer + b.after, part));
    [t.build, t.complex].concat(ex.builds || [], ex.complexes || []).forEach((s) => {
      if (!s) return;
      markUse(s.target, part);
      (s.words || []).forEach((w) => markUse(w, part));
    });
    ((t.conversation && t.conversation.turns) || []).forEach((turn) => {
      markUse(turn.other, part);
      markUse(turn.answer, part);
      (turn.options || []).forEach((o) => markUse(o.t, part));
    });
  }
  const partOrder = ['a1', 'a2', 'b1', 'verne'];
  const sortParts = (first, set) => {
    const rest = [...set].filter((p) => p !== first).sort((a, b) => {
      const ia = partOrder.indexOf(a), ib = partOrder.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      return ia !== -1 ? -1 : ib !== -1 ? 1 : a.localeCompare(b);
    });
    return [first, ...rest];
  };
  out[lang] = {
    code: L.code,
    texts: [...seen].map(([text, info]) => ({
      text,
      role: info.role,
      part: info.part,
      parts: sortParts(info.part, info.parts),
    })),
  };
}
process.stdout.write(JSON.stringify(out));
