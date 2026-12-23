#!/usr/bin/env python3
"""Graba las canciones de songs.js con Lumenon y arma audio/<lang>-songs.mp3.

Cada línea de la canción se graba sola (caché por voz y hash, como
lumenon-sprites.py) y luego se juntan con una pausa corta entre líneas y
una más larga entre estrofas. Así se sabe a qué segundo empieza cada
línea, y dentro de la línea (pocas palabras) el reparto por sílabas
cuadra bien: el índice lleva el inicio de cada palabra (4.º campo del
clip) y el resaltado va a tiempo con la voz.

En audio-index.js se agrega el archivo «-songs» al idioma (sin tocar los
otros) con un clip por canción completa, uno por línea y uno por cada
palabra de las fichas («card»). Si se vuelve a armar el audio principal
de un idioma con otra herramienta y se pierden las canciones, basta
volver a correr esto: todo sale de la caché y no gasta créditos.

Uso:
  python3 tools/lumenon-songs.py fr --voice kwluiD8dM3kyU2lZqMbf
  python3 tools/lumenon-songs.py it --voice 5HXcxRzFtleufHXVGG6h   # Cristina
  python3 tools/lumenon-songs.py en --voice cEsih1id7pDr5rsIqSqg   # Molly
"""
import argparse, importlib.util, json, os, re, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
spec = importlib.util.spec_from_file_location('ls', os.path.join(ROOT, 'tools', 'lumenon-sprites.py'))
ls = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ls)

LINE_GAP, STANZA_GAP, SONG_GAP, WORD_GAP = 0.55, 1.1, 1.2, 0.4
PREFIX = '[speaking very slowly, pronouncing each word clearly]'
TAG = '-F-v3-muy-claro'
# Una palabra sola con la indicación en inglés puede salir con
# pronunciación de otro idioma: «infini» salió en alemán («in-fi-ni»,
# según la transcripción). Para las palabras de las fichas la indicación
# va en el idioma de la palabra.
WORD_PREFIX = {
    'fr': '[parle très lentement, en français, en articulant chaque mot]',
    'it': '[parla molto lentamente, in italiano, articolando ogni parola]',
    'en': '[speaking very slowly, in English, pronouncing each word clearly]',
}
WORD_TAG = '-F-v3-palabra-idioma'

# Igual que speechChunks() y syllables() de app.js.
WORD_RE = re.compile(r'[0-9A-Za-zÀ-ÿœŒæÆ]')
VOWELS = re.compile(r'[aeiouyàâäéèêëîïôöùûüœæ]+')


def syllables(word, lang):
    digits = len(re.findall(r'[0-9]', word))
    if digits:
        return max(1, round(digits * 1.5))
    w = re.sub(r'[^a-zà-ÿœæ]', '', word.lower())
    n = len(VOWELS.findall(w)) or 1
    if lang in ('fr', 'en') and n > 1 and re.search(r'[^aeiouyàâäéèêëîïôöùûü]es?$', w):
        n -= 1
    return max(1, n)


def speech_islands(wav, dur):
    """Tramos con voz de la línea, separados por las pausas que hace la voz."""
    out = subprocess.run(['ffmpeg', '-v', 'info', '-i', wav, '-af',
                          'silencedetect=n=-38dB:d=0.16', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', out)]
    ends = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', out)]
    islands, t = [], 0.0
    for s0, e0 in zip(starts, ends):
        if s0 - t > 0.05:
            islands.append([t, s0])
        t = e0
    if dur - t > 0.05:
        islands.append([t, dur])
    return islands or [[0.0, dur]]


def word_starts(line, lang, dur, wav=None):
    """Inicio (s, desde el principio de la línea) de cada palabra.

    Con el wav: las palabras se reparten entre los tramos con voz (la voz
    hace pausas entre palabras) de modo que la parte de sílabas de cada
    tramo cuadre con la parte de tiempo; dentro del tramo, por sílabas."""
    syl = [syllables(t, lang) for t in line.split() if WORD_RE.search(t)]
    if wav and syl:
        isl = speech_islands(wav, dur)
        while len(isl) > len(syl):  # más tramos que palabras: se une la pausa más corta
            k = min(range(len(isl) - 1), key=lambda i: isl[i + 1][0] - isl[i][1])
            isl[k:k + 2] = [[isl[k][0], isl[k + 1][1]]]
        if len(isl) > 1:
            n, m = len(syl), len(isl)
            tot_s = float(sum(syl)); tot_t = sum(e - s for s, e in isl)
            cs = [0.0]
            for x in syl:
                cs.append(cs[-1] + x / tot_s)
            ct = [0.0]
            for s0, e0 in isl:
                ct.append(ct[-1] + (e0 - s0) / tot_t)
            # best[j][i]: costo de poner las primeras i palabras en los primeros j tramos
            INF = float('inf')
            best = [[INF] * (n + 1) for _ in range(m + 1)]
            back = [[0] * (n + 1) for _ in range(m + 1)]
            best[0][0] = 0.0
            for j in range(1, m + 1):
                for i in range(j, n - (m - j) + 1):
                    for k in range(j - 1, i):
                        c = best[j - 1][k] + abs(cs[i] - ct[j])
                        if c < best[j][i]:
                            best[j][i], back[j][i] = c, k
            cuts, i = [], n
            for j in range(m, 0, -1):
                k = back[j][i]
                cuts.append((k, i))
                i = k
            cuts.reverse()
            out = []
            for (k, i), (s0, e0) in zip(cuts, isl):
                ws = syl[k:i]
                t, step = s0, (e0 - s0) / float(sum(ws))
                for x in ws:
                    out.append(round(t, 3))
                    t += x * step
            return out
    chunks = []
    for t in line.split():
        is_word = bool(WORD_RE.search(t))
        pause = 1.6 if re.search(r'[.!?…]["»”)]*$', t) else 0.9 if re.search(r'[,;:]["»”)]*$', t) else 0
        chunks.append((is_word, syllables(t, lang) if is_word else 0, pause))
    if chunks:  # la pausa del final de la línea ya no cuenta: ahí acaba el audio
        w, s, _ = chunks[-1]
        chunks[-1] = (w, s, 0)
    units = sum(s + p for _, s, p in chunks) or 1
    k, t, out = dur / units, 0.0, []
    for is_word, s, p in chunks:
        if is_word:
            out.append(t)
            t += s * k
        t += p * k
    return out


def load_songs(lang):
    out = subprocess.check_output(['node', '-e', '''
      global.window = globalThis;
      require(process.argv[1] + "/songs.js");
      const d = (globalThis.POLIGLOTA_SONGS || {})[process.argv[2]] || {songs: [], cards: []};
      d.songs.forEach(s => { s.text = globalThis.POLIGLOTA_SONG_TEXT(s); });
      console.log(JSON.stringify(d));
    ''', ROOT, lang])
    return json.loads(out)


def silence(seconds):
    d = os.path.join(ls.WORK, 'build')
    os.makedirs(d, exist_ok=True)
    p = os.path.join(d, f'sil-{seconds}.wav')
    if not os.path.exists(p):
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i',
                        f'anullsrc=r={ls.SR}:cl=mono', '-t', str(seconds), p], check=True)
    return p


def main():
    p = argparse.ArgumentParser()
    p.add_argument('lang')
    p.add_argument('--voice', required=True)
    p.add_argument('--model', default='v3')
    p.add_argument('--speed', type=float, default=0.85)
    p.add_argument('--workers', type=int, default=8)
    a = p.parse_args()

    data = load_songs(a.lang)
    lines = [l['t'] for s in data['songs'] for st in s['stanzas'] for l in st]
    words = [w['t'] for c in data.get('cards', []) for w in c['words']]
    unique = list(dict.fromkeys(lines + words))
    if not unique:
        raise SystemExit(f'{a.lang}: no hay canciones en songs.js')
    print(f'{a.lang}: {len(unique)} líneas y palabras con la voz {a.voice}', flush=True)

    from concurrent.futures import ThreadPoolExecutor
    word_set = set(words) - set(lines)

    def rec(t):
        if t in word_set:
            return ls.clip(t, a.voice, a.model, a.speed, 0.5, WORD_PREFIX.get(a.lang, PREFIX), WORD_TAG)
        return ls.clip(t, a.voice, a.model, a.speed, 0.5, PREFIX, TAG)

    with ThreadPoolExecutor(a.workers) as ex:
        res = dict(zip(unique, ex.map(rec, unique)))
    for t, (_, _, warn) in res.items():
        if warn:
            print(f'REVISAR ({warn}): {t}')

    # Armar el archivo y los tiempos.
    parts, pos = [], 0.0
    song_clips, line_clips, word_clips = {}, {}, {}

    def put(text):
        nonlocal pos
        wav, dur, _ = res[text]
        parts.append(wav)
        start = pos
        pos += dur
        return start, dur

    def gap(s):
        nonlocal pos
        parts.append(silence(s))
        pos += s

    for s in data['songs']:
        song_start, starts = pos, []
        for si, st in enumerate(s['stanzas']):
            for li, l in enumerate(st):
                start, dur = put(l['t'])
                starts += [start - song_start + ls.PAD_IN + w for w in word_starts(l['t'], a.lang, dur, res[l['t']][0])]
                line_clips.setdefault(ls.fnv1a(l['t']), (start, start + dur))
                last = li == len(st) - 1
                if not last:
                    gap(LINE_GAP)
            if si < len(s['stanzas']) - 1:
                gap(STANZA_GAP)
        song_clips[ls.fnv1a(s['text'])] = (song_start, pos, [round(x, 2) for x in starts])
        gap(SONG_GAP)
    for w in words:
        if ls.fnv1a(w) in word_clips:
            continue
        start, dur = put(w)
        word_clips[ls.fnv1a(w)] = (start, start + dur)
        gap(WORD_GAP)

    d = os.path.join(ls.WORK, 'build')
    lst = os.path.join(d, f'{a.lang}-songs.txt')
    with open(lst, 'w') as f:
        for wav in parts:
            f.write(f"file '{wav}'\n")
    joined = os.path.join(d, f'{a.lang}-songs.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst,
                    '-c', 'copy', joined], check=True)
    out = os.path.join(ROOT, 'audio', f'{a.lang}-songs.mp3')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', joined, '-af',
                    'loudnorm=I=-18:TP=-1.5:LRA=11', '-ar', str(ls.SR), '-ac', '1',
                    '-c:a', 'libmp3lame', '-b:a', '64k', out], check=True)
    real = ls.duration(out)
    if abs(real - pos) > 1.0:
        raise RuntimeError(f'{out}: duración {real:.1f}s y se esperaban {pos:.1f}s')
    print(f'{a.lang}-songs: {real:.1f}s, {os.path.getsize(out) / 1e6:.1f} MB', flush=True)

    # Índice: se quita el archivo «-songs» anterior y se agrega el nuevo.
    index = ls.load_index()
    entry = index.get(a.lang) or {'files': [], 'clips': {}}
    keep = [i for i, f in enumerate(entry['files']) if '-songs.mp3' not in f]
    remap = {old: new for new, old in enumerate(keep)}
    files = [entry['files'][i] for i in keep]
    clips = {h: [remap[c[0]]] + c[1:] for h, c in entry['clips'].items() if c[0] in remap}
    alt = {}
    for h, lst in (entry.get('alt') or {}).items():
        remapped = [[remap[c[0]]] + c[1:] for c in lst if c[0] in remap]
        if remapped:
            alt[h] = remapped
    idx = len(files)
    files.append(ls.versioned(f'audio/{a.lang}-songs.mp3', out))

    def span(s, e):
        return [idx, round(max(0, s - ls.PAD_IN), 3), round(e + ls.PAD_OUT, 3)]

    for h, (s, e, ws) in song_clips.items():
        clips[h] = span(s, e) + [ws]
    added = 0
    for h, (s, e) in list(line_clips.items()) + list(word_clips.items()):
        if h not in clips:  # una frase que ya tiene audio en el idioma se queda con el suyo
            clips[h] = span(s, e)
            added += 1
    out_entry = {'files': files, 'clips': clips}
    if alt:
        out_entry['alt'] = alt
    index[a.lang] = out_entry
    ls.save_index(index)
    print(f'audio-index.js: {a.lang} + {len(song_clips)} canciones, {added} líneas/palabras sueltas')


if __name__ == '__main__':
    main()
