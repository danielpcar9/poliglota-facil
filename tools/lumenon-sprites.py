#!/usr/bin/env python3
"""Graba el audio de un idioma con Lumenon (motor «Labs» v3) y arma los
sprites que usa la app: audio/<lang>-main.mp3, audio/<lang>-other.mp3 y su
parte de audio-index.js.

Cada frase se sintetiza sola (sin tandas que luego haya que cortar), así
el inicio y fin de cada una son exactos. Se cachea por voz y hash en
audio-work/lumenon/, así volver a correr no gasta créditos.

Voces: «main» dice las palabras, frases y respuestas; «other» es la otra
persona de las conversaciones. Con --reader other, las lecturas del libro
también van con la voz «other».

La clave va en el encabezado Authorization: Bearer. En la nube de Claude
la pone el proxy (LUMENON_API_KEY puede quedar vacía); en otra máquina
exporte LUMENON_API_KEY.

Uso (francés: Sylvie y Ben, ritmo lento y claro):
  python3 tools/lumenon-sprites.py fr \\
    --main-voice kwluiD8dM3kyU2lZqMbf --other-voice chNcgR0wN8kOhhJgnDGM \\
    --reader other --speed 0.85 --tag=-F-v3-muy-claro \\
    --prefix "[speaking very slowly, pronouncing each word clearly]" \\
    --word-prefix "[parle très lentement, en français, en articulant chaque mot]" \\
    --word-tag=-F-v3-palabra-idioma
"""
import argparse, json, os, re, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor, as_completed

import requests

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
WORK = os.path.join(ROOT, 'audio-work', 'lumenon')
API = 'https://lumenon.ai/api'
SR = 44100
GAP = 0.40
PAD_IN, PAD_OUT = 0.05, 0.12
# Caracteres por segundo aceptables (con PAD). Fuera de esto, se regraba.
CPS_MIN, CPS_MAX = 3.0, 30.0

HEAD = {'User-Agent': 'poliglota-facil/1.0',
        'Authorization': 'Bearer ' + (os.environ.get('LUMENON_API_KEY') or 'proxy-injected')}

_create_lock = threading.Lock()
_last_create = [0.0]


def fnv1a(text):
    h = 0x811C9DC5
    for b in text.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x')


def spoken(text):
    t = text.strip()
    return t if re.search(r'[.!?…»]$', t) else t + '.'


def request(method, url, **kw):
    for attempt in range(6):
        try:
            r = requests.request(method, url, headers=HEAD, timeout=60, **kw)
        except requests.RequestException as e:
            time.sleep(3 + attempt * 3)
            continue
        if r.status_code == 429 or r.status_code >= 500 or (
                r.status_code == 400 and 'maximum number of tasks' in r.text):
            time.sleep(int(r.headers.get('Retry-After') or 0) or 5 + attempt * 5)
            continue
        return r
    raise RuntimeError(f'{method} {url}: sin respuesta útil')


def synth(text, voice, model, speed, stability=0.5, prefix=''):
    """Crea la tarea, espera y devuelve los bytes del mp3."""
    body = {'input': (prefix + ' ' if prefix else '') + spoken(text), 'voice_id': voice, 'model_id': model,
            'stability': stability, 'similarity': 0.75, 'style': 0,
            'speed': speed, 'use_speaker_boost': True}
    with _create_lock:  # máx. 30 altas por minuto
        wait = _last_create[0] + 2.2 - time.time()
        if wait > 0:
            time.sleep(wait)
        _last_create[0] = time.time()
        r = request('POST', API + '/v1/labs/task', json=body)
    if r.status_code != 200:
        raise RuntimeError(f'alta {r.status_code}: {r.text[:200]}')
    tid = r.json()['task_id']
    for _ in range(150):
        time.sleep(4)
        t = request('GET', f'{API}/v1/labs/task/{tid}').json()
        if t.get('status') == 'completed' and t.get('result'):
            a = requests.get(t['result'], timeout=120, headers={'User-Agent': HEAD['User-Agent']})
            a.raise_for_status()
            return a.content
        if t.get('status') == 'failed':
            raise RuntimeError(f'tarea fallida: {t.get("error")}')
    raise RuntimeError('la tarea no terminó a tiempo')


def compress_wav_pauses(wav, is_reading=False, is_multi=False):
    """Comprime pausas muertas internas en un WAV mono s16 (Python estándar)."""
    import array, math, operator, sys, wave
    with wave.open(wav, 'rb') as wf:
        sr = wf.getframerate()
        ch = wf.getnchannels()
        sw = wf.getsampwidth()
        if ch != 1 or sw != 2:
            return
        raw = wf.readframes(wf.getnframes())
    win = max(1, sr // 100)
    samples = array.array('h')
    samples.frombytes(raw)
    if sys.byteorder != 'little':
        samples.byteswap()
    n = len(samples) // win
    if n <= 0:
        return
    samples = samples[:n * win]
    mul = operator.mul
    dbs = [20.0 * math.log10(math.sqrt(sum(map(mul, samples[k * win:(k + 1) * win],
                                                samples[k * win:(k + 1) * win])) / win) / 32768.0 + 1e-12)
           for k in range(n)]
    sil_db = -48.0
    nz = [i for i, d in enumerate(dbs) if d > sil_db]
    if not nz:
        return
    a, b = nz[0], nz[-1]
    runs, in_sil, s0 = [], False, 0
    for i in range(a, b + 1):
        if dbs[i] <= sil_db and not in_sil:
            in_sil, s0 = True, i
        elif dbs[i] > sil_db and in_sil:
            in_sil = False
            if s0 > a:
                runs.append((s0, i))
    if is_reading:
        thresh, target = 75, 65
    elif is_multi:
        thresh, target = 55, 45
    else:
        thresh, target = 45, 35
    if not any((ri - rs0) > thresh for rs0, ri in runs):
        return
    start_f = max(0, a - 2)
    end_f = min(n - 1, b + 4)
    keep_l = (target - 1) // 2
    keep_r = (target - 1) - keep_l
    out = array.array('h')
    cursor = start_f
    for rs0, ri in runs:
        if (ri - rs0) > thresh:
            left_end = rs0 + keep_l
            right_start = ri - keep_r
            out.extend(samples[cursor * win:left_end * win])
            la = samples[left_end * win:(left_end + 1) * win]
            ra = samples[(right_start - 1) * win:right_start * win]
            denom = max(1, len(la) - 1)
            out.extend(max(-32768, min(32767, round(la[i] * (1.0 - i / denom) + ra[i] * (i / denom))))
                       for i in range(len(la)))
            cursor = right_start
    out.extend(samples[cursor * win:(end_f + 1) * win])
    if sys.byteorder != 'little':
        out.byteswap()
    with wave.open(wav, 'wb') as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(out.tobytes())


def _has_internal_sentence_break(text):
    t = text.strip()
    return len(t) >= 2 and bool(re.search(r'[.!?…]\s+\S', t[:-1]))


def to_clean_wav(mp3, wav, is_reading=False, is_multi=False):
    """Mono 44.1 kHz, sin silencio al principio ni al final y sin pausas muertas largas."""
    trim = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,'
            'areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', mp3, '-af', trim,
                    '-ar', str(SR), '-ac', '1', wav], check=True)
    compress_wav_pauses(wav, is_reading=is_reading, is_multi=is_multi)


def duration(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                          '-of', 'csv=p=0', path], capture_output=True, text=True).stdout
    return float(out.strip() or 0)


def clip(text, voice, model, speed, stability=0.5, prefix='', tag='', is_reading=False):
    """Devuelve la ruta del wav limpio de una frase (de caché o nueva)."""
    d = os.path.join(WORK, voice + tag)
    os.makedirs(d, exist_ok=True)
    h = fnv1a(text)
    mp3, wav = os.path.join(d, h + '.mp3'), os.path.join(d, h + '.wav')
    is_multi = (not is_reading) and _has_internal_sentence_break(text)
    for attempt in range(3):
        if not os.path.exists(mp3):
            data = synth(text, voice, model, speed, stability, prefix)
            with open(mp3 + '.part', 'wb') as f:
                f.write(data)
            os.replace(mp3 + '.part', mp3)
        to_clean_wav(mp3, wav, is_reading=is_reading, is_multi=is_multi)
        dur = duration(wav)
        cps = len(text) / max(dur, 0.01)
        if dur > 0.15 and CPS_MIN <= cps <= CPS_MAX:
            return wav, dur, None
        os.remove(mp3)  # sospechosa (corte o relleno): se regraba
    return wav, dur, f'{cps:.1f} car/s'


def single_word(text):
    return len(text.split()) == 1


def build(lang, role, texts, voice, model, speed, workers, outdir, stability=0.5, prefix='', tag='',
          word_prefix='', word_tag='', readings=None):
    print(f'{lang}-{role}: {len(texts)} frases con la voz {voice}', flush=True)
    results, warnings = {}, []
    readings = readings or set()

    # Una palabra sola, con la indicación en inglés, puede salir con sonidos
    # de otro idioma («infini» sonó alemán): esas van con la indicación en
    # su propio idioma (--word-prefix) y en su propia caché (--word-tag).
    def style(t):
        if word_prefix and single_word(t):
            return word_prefix, word_tag or tag + '-palabra'
        return prefix, tag

    with ThreadPoolExecutor(workers) as ex:
        futs = {ex.submit(clip, t, voice, model, speed, stability, *style(t), t in readings): t for t in texts}
        for n, f in enumerate(as_completed(futs), 1):
            t = futs[f]
            wav, dur, warn = f.result()
            results[t] = (wav, dur)
            if warn:
                warnings.append((t, warn))
            if n % 25 == 0 or n == len(texts):
                print(f'  {n}/{len(texts)}', flush=True)
    # Armar el sprite: PAD_IN + frase + PAD_OUT + GAP, en el orden de la lista.
    d = os.path.join(WORK, 'build')
    os.makedirs(d, exist_ok=True)
    sil = os.path.join(d, f'sil-{GAP}.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i',
                    f'anullsrc=r={SR}:cl=mono', '-t', str(GAP), sil], check=True)
    lst = os.path.join(d, f'{lang}-{role}.txt')
    times, pos = {}, 0.0
    with open(lst, 'w') as f:
        for t in texts:
            wav, dur = results[t]
            f.write(f"file '{wav}'\nfile '{sil}'\n")
            times[fnv1a(t)] = (round(max(0, pos - PAD_IN), 3), round(pos + dur + PAD_OUT, 3))
            pos += dur + GAP
    joined = os.path.join(d, f'{lang}-{role}.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst,
                    '-c', 'copy', joined], check=True)
    out = os.path.join(outdir, f'{lang}-{role}.mp3')
    # Volumen parejo para todo el archivo; mp3 mono 64 kb/s, nítido y ligero.
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', joined, '-af',
                    'loudnorm=I=-18:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '1',
                    '-c:a', 'libmp3lame', '-b:a', '64k', out], check=True)
    real = duration(out)
    if abs(real - pos) > 1.0:
        raise RuntimeError(f'{out}: duración {real:.1f}s y se esperaban {pos:.1f}s')
    print(f'{lang}-{role}: {real:.1f}s, {os.path.getsize(out) / 1e6:.1f} MB', flush=True)
    # «?v=» con la huella del archivo: el celular nunca mezcla un índice
    # nuevo con un audio viejo guardado en caché.
    return versioned(f'audio/{lang}-{role}.mp3', out), times, warnings


def versioned(url, path):
    import hashlib
    with open(path, 'rb') as f:
        return url + '?v=' + hashlib.sha1(f.read()).hexdigest()[:8]


def load_index():
    path = os.path.join(ROOT, 'audio-index.js')
    src = open(path, encoding='utf-8').read()
    m = re.search(r'POLIGLOTA_AUDIO\s*=\s*(\{.*\});', src, re.S)
    return json.loads(m.group(1)) if m else {}


def save_index(index):
    path = os.path.join(ROOT, 'audio-index.js')
    with open(path, 'w', encoding='utf-8') as f:
        f.write('/* Generado por tools/make-sprites.py / tools/lumenon-sprites.py:'
                ' sprite e inicio/fin de cada frase, por hash. */\n(function (g) {\n'
                '  g.POLIGLOTA_AUDIO = ' + json.dumps(index, ensure_ascii=False,
                                                      separators=(',', ':')) +
                ';\n})(typeof window !== \'undefined\' ? window : globalThis);\n')


def main():
    p = argparse.ArgumentParser()
    p.add_argument('lang')
    p.add_argument('--main-voice', required=True)
    p.add_argument('--other-voice', required=True)
    p.add_argument('--reader', choices=['main', 'other'], default='main',
                   help='voz para las lecturas del libro')
    p.add_argument('--model', default='v3')
    p.add_argument('--speed', type=float, default=1.0)
    p.add_argument('--workers', type=int, default=12)
    p.add_argument('--stability', type=float, default=0.5)
    p.add_argument('--prefix', default='', help='indicación de tono al inicio, p. ej. [speaking slowly]')
    p.add_argument('--tag', default='', help='sufijo de la carpeta de caché (una por estilo)')
    p.add_argument('--only', type=int, default=0, help='solo las primeras N frases (prueba)')
    p.add_argument('--word-prefix', default='', help='indicación para las palabras sueltas, en su idioma')
    p.add_argument('--word-tag', default='', help='caché de las palabras sueltas')
    a = p.parse_args()

    data = json.loads(subprocess.check_output(
        ['node', os.path.join(ROOT, 'tools', 'list-texts.js')]))[a.lang]
    readings = set(json.loads(subprocess.check_output(['node', '-e', '''
      global.window = globalThis;
      require(process.argv[1] + "/book-verne-fr.js");
      const b = (globalThis.POLIGLOTA_BOOKS || {})[process.argv[2]] || [];
      console.log(JSON.stringify([].concat(...b.map(x => x.parts.map(p => p.reading && p.reading.fr).filter(Boolean)))));
    ''', ROOT, a.lang])))
    pause_readings = set(json.loads(subprocess.check_output(['node', '-e', '''
      global.window = globalThis;
      const fs = require("fs");
      const root = process.argv[1], lang = process.argv[2];
      for (const f of [`data-${lang}.js`, `levels-${lang}.js`, "book-verne-fr.js"]) {
        if (fs.existsSync(root + "/" + f)) require(root + "/" + f);
      }
      const r = new Set();
      const ths = ((globalThis.POLIGLOTA_DATA || {})[lang] || {themes: []}).themes;
      const b = (globalThis.POLIGLOTA_BOOKS || {})[lang] || [];
      for (const t of ths.concat(...b.map(x => x.parts))) {
        if (t.reading && t.reading[lang]) r.add(t.reading[lang]);
      }
      console.log(JSON.stringify([...r]));
    ''', ROOT, a.lang])))
    main_parts = {}
    main_canon = {}
    other_texts = []
    for t in data['texts']:
        role = t['role']
        if t['text'] in readings:
            role = a.reader
        if role == 'other':
            other_texts.append(t['text'])
        else:
            pts = t.get('parts') or [t.get('part') or 'main']
            main_canon[fnv1a(t['text'])] = pts[0]
            for pt in pts:
                main_parts.setdefault(pt, []).append(t['text'])
    jobs = []
    if len(main_parts) > 1:
        for pt, txts in main_parts.items():
            uniq = list(dict.fromkeys(txts))
            jobs.append((pt, uniq[:a.only] if a.only else uniq, a.main_voice))
    elif main_parts:
        only_txts = list(dict.fromkeys(next(iter(main_parts.values()))))
        jobs.append(('main', only_txts[:a.only] if a.only else only_txts, a.main_voice))
    jobs.append(('other', other_texts[:a.only] if a.only else other_texts, a.other_voice))

    files, clips, alt, warns = [], {}, {}, []
    for role, txts, voice in jobs:
        if not txts:
            continue
        outdir = os.path.join(WORK, 'prueba') if a.only else os.path.join(ROOT, 'audio')
        os.makedirs(outdir, exist_ok=True)
        fname, times, w = build(a.lang, role, txts, voice, a.model, a.speed, a.workers, outdir,
                               a.stability, a.prefix, a.tag, a.word_prefix, a.word_tag,
                               readings=pause_readings)
        idx = len(files)
        files.append(fname)
        for h, (ini, fin) in times.items():
            span = [idx, ini, fin]
            if role == 'other' or role == 'main' or role == main_canon.get(h):
                if h not in clips:
                    clips[h] = span
                else:
                    alt.setdefault(h, []).append(span)
            else:
                alt.setdefault(h, []).append(span)
        warns += w
    if a.only:
        print('prueba: no se toca audio-index.js')
    else:
        index = load_index()
        # Las canciones (tools/lumenon-songs.py) van en su propio archivo:
        # se conservan, con sus clips, al final de la lista.
        old = index.get(a.lang) or {'files': [], 'clips': {}}
        for i, f in enumerate(old['files']):
            if '-songs.mp3' in f:
                ni = len(files)
                files.append(f)
                for h, c in old['clips'].items():
                    if c[0] == i and h not in clips:
                        clips[h] = [ni] + c[1:]
        entry = {'files': files, 'clips': clips}
        if alt:
            entry['alt'] = alt
        index[a.lang] = entry
        save_index(index)
        print(f'audio-index.js: {a.lang} con {len(clips)} frases' + (f' y {len(alt)} copias en alt' if alt else ''))
    for t, w in warns:
        print(f'REVISAR ({w}): {t}')


if __name__ == '__main__':
    main()
