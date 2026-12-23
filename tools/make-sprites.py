#!/usr/bin/env python3
"""Graba el audio de un idioma como sprites (1 mp3 por voz) + índice.

Sintetiza en tandas con /opt/hatch/bin/tts, detecta los silencios entre
frases y verifica que el número de segmentos cuadre con lo esperado.
Si una tanda no cuadra (pausa interna larga, frases pegadas), se parte
a la mitad y se reintenta; una frase sola siempre se acepta entera.
Las tandas se cachean por hash: volver a correr no re-sintetiza.

Uso:
  python3 tools/make-sprites.py fr \
    --main-voice avocado_v2:vdc_12430_fr_fr \
    --other-voice avocado_v2:vdc_6534_fr_fr

Escribe audio/<lang>-main.mp3, audio/<lang>-other.mp3 y
audio-work/index-<lang>.json  {files:[...], clips:{hash:[fileIdx,ini,fin]}}
El hash es el FNV-1a de app.js / make-audio.py.
"""
import argparse, hashlib, json, os, re, subprocess, sys, time, wave

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
WORK = os.path.join(ROOT, 'audio-work')
SR = 24000
GAP = 0.40          # silencio entre frases dentro del sprite
PAD_IN, PAD_OUT = 0.08, 0.12
SILENCE_DB, SILENCE_D = '-35dB', 0.28
BATCH_MAX, BATCH_CHARS = 12, 750
# Verificado con Whisper (fr, 2026-12-18): en tanda, esta pareja cuadraba
# en conteo pero por compensación el «Alors» de la segunda quedaba dentro
# de la primera (25.6 car/s, bajo el guard >30). Van solas siempre.
SOLO_TEXTS = {
    'Merci, capitaine. Votre sous-marin est magnifique.',
    'Alors, nous sommes prisonniers ?',
    # Cadena por compensación verificada con Whisper 2026-12-18 (libro nuevo)
    'Enchanté ! Je suis le professeur Aronnax.',
    'Oui, je suis français. Et vous ?',
    'Oui, je vois une lumière dans la mer !',
}


def fnv1a(text):
    h = 0x811C9DC5
    for b in text.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x')


def spoken(text):
    t = text.strip()
    return t if re.search(r'[.!?…]$', t) else t + '.'


def utterance_count(text):
    parts = [p for p in re.split(r'(?<=[.!?;])\s+', spoken(text)) if p.strip()]
    return max(1, len(parts))


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def duration(path):
    r = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
             '-of', 'csv=p=0', path])
    return float(r.stdout.strip())


def synthesize(texts, voice, lang, cache_dir):
    body = '\n\n'.join(spoken(t) for t in texts)
    key = hashlib.md5((voice + '|' + lang + '|' + body).encode()).hexdigest()
    path = os.path.join(cache_dir, key + '.mp3')
    if os.path.exists(path) and os.path.getsize(path) > 1000:
        return path
    for attempt in range(3):
        r = run(['/opt/hatch/bin/tts', 'speak', '--voice', voice,
                 '--language', lang, '--speed', '90',
                 '--output', path, '--text-stdin'], input=body)
        if r.returncode == 0 and os.path.exists(path):
            try:
                info = json.loads(r.stdout.strip().splitlines()[-1])
                if info.get('voice') not in (None, voice):
                    raise SystemExit(f"Voz sustituida: pedí {voice}, vino {info.get('voice')}")
            except (ValueError, IndexError):
                pass
            return path
        print(f'  tts falló (intento {attempt+1}): {r.stderr.strip()[:300]}', flush=True)
        time.sleep(5 * (attempt + 1))
    raise SystemExit(f'TTS no pudo con la tanda que empieza «{texts[0]}»')


def speech_segments(path):
    """[(ini, fin)] de habla, invirtiendo los silencios detectados."""
    total = duration(path)
    r = run(['ffmpeg', '-hide_banner', '-i', path, '-af',
             f'silencedetect=noise={SILENCE_DB}:d={SILENCE_D}', '-f', 'null', '-'])
    silences, start = [], None
    for line in r.stderr.splitlines():
        m = re.search(r'silence_start:\s*([\d.]+)', line)
        if m:
            start = float(m.group(1))
        m = re.search(r'silence_end:\s*([\d.]+)', line)
        if m and start is not None:
            silences.append((start, float(m.group(1))))
            start = None
    if start is not None:
        silences.append((start, total))
    segs, cur = [], 0.0
    for a, b in silences:
        if a - cur > 0.08:
            segs.append((cur, a))
        cur = max(cur, b)
    if total - cur > 0.08:
        segs.append((cur, total))
    return segs, total


def clips_for(texts, voice, lang, cache_dir, depth=0):
    """[(archivo, ini, fin)] por frase, en orden."""
    path = synthesize(texts, voice, lang, cache_dir)
    segs, total = speech_segments(path)
    counts = [utterance_count(t) for t in texts]
    if len(texts) == 1:
        if not segs:
            return [(path, 0.0, total)]
        return [(path, max(0.0, segs[0][0] - PAD_IN),
                 min(total, segs[-1][1] + PAD_OUT))]
    def split(why):
        mid = len(texts) // 2
        print(f'  tanda de {len(texts)} {why}: la parto', flush=True)
        return (clips_for(texts[:mid], voice, lang, cache_dir, depth + 1) +
                clips_for(texts[mid:], voice, lang, cache_dir, depth + 1))
    if len(segs) != sum(counts):
        return split(f'no cuadró ({len(segs)} segmentos, esperados {sum(counts)})')
    out, i = [], 0
    for c in counts:
        group = segs[i:i + c]
        i += c
        out.append((path, max(0.0, group[0][0] - PAD_IN),
                    min(total, group[-1][1] + PAD_OUT)))
    # Guard: una tanda puede cuadrar en conteo y venir desalineada por
    # compensación (frase sin pausa + otra con pausa interna). Solo la
    # duración lo delata: nadie habla a >30 car/s ni una frase larga a <10.
    for text, (_, ini, fin) in zip(texts, out):
        cps = len(text) / max(0.01, fin - ini)
        if cps > 30 or (len(text) >= 30 and cps < 10):
            return split(f'desalineada («{text[:40]}…» a {cps:.1f} car/s)')
    return out


def extract_wav(src, ini, fin, dst):
    r = run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{ini:.3f}', '-to', f'{fin:.3f}',
             '-i', src, '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_s16le', dst])
    if r.returncode != 0:
        raise SystemExit(f'ffmpeg no pudo cortar {src} {ini}-{fin}: {r.stderr[:300]}')


def build_sprite(lang, role, texts, voice):
    cache_dir = os.path.join(WORK, 'cache', f'{lang}-{role}')
    clip_dir = os.path.join(WORK, 'clips', f'{lang}-{role}')
    os.makedirs(cache_dir, exist_ok=True)
    os.makedirs(clip_dir, exist_ok=True)
    os.makedirs(os.path.join(ROOT, 'audio'), exist_ok=True)

    batches, cur, chars = [], [], 0
    for t in texts:
        if len(t) > 120 or t in SOLO_TEXTS:  # lecturas / corrimientos verificados: solas
            if cur:
                batches.append(cur); cur, chars = [], 0
            batches.append([t]); continue
        if cur and (len(cur) >= BATCH_MAX or chars + len(t) > BATCH_CHARS):
            batches.append(cur); cur, chars = [], 0
        cur.append(t); chars += len(t) + 2
    if cur:
        batches.append(cur)

    spans = []
    for n, batch in enumerate(batches):
        print(f'{lang}-{role} tanda {n+1}/{len(batches)} ({len(batch)} frases)', flush=True)
        spans.extend(clips_for(batch, voice, lang, cache_dir))
    assert len(spans) == len(texts), (len(spans), len(texts))

    wav_path = os.path.join(WORK, f'{lang}-{role}.wav')
    times = []
    with wave.open(wav_path, 'wb') as out:
        out.setnchannels(1); out.setsampwidth(2); out.setframerate(SR)
        pos = 0  # muestras
        silence = b'\x00\x00' * int(GAP * SR)
        for i, (src, ini, fin) in enumerate(spans):
            clip = os.path.join(clip_dir, f'{i:03d}.wav')
            extract_wav(src, ini, fin, clip)
            with wave.open(clip, 'rb') as w:
                frames = w.readframes(w.getnframes())
                n = w.getnframes()
            if i:
                out.writeframes(silence); pos += int(GAP * SR)
            times.append((round(pos / SR, 3), round((pos + n) / SR, 3)))
            out.writeframes(frames); pos += n
    mp3 = os.path.join(ROOT, 'audio', f'{lang}-{role}.mp3')
    r = run(['ffmpeg', '-y', '-v', 'error', '-i', wav_path, '-ac', '1',
             '-ar', str(SR), '-c:a', 'libmp3lame', '-b:a', '48k', mp3])
    if r.returncode != 0:
        raise SystemExit(f'ffmpeg sprite: {r.stderr[:300]}')
    print(f'{lang}-{role}: {len(texts)} frases, {duration(mp3):.1f}s, '
          f'{os.path.getsize(mp3)//1024} KB -> {mp3}', flush=True)
    # «?v=» con la huella del archivo, igual que lumenon-sprites.py: el
    # celular guarda los audios por dirección y no los vuelve a pedir.
    with open(mp3, 'rb') as f:
        huella = hashlib.sha1(f.read()).hexdigest()[:8]
    return f'audio/{lang}-{role}.mp3?v={huella}', times


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('lang')
    ap.add_argument('--main-voice', required=True)
    ap.add_argument('--other-voice', required=True)
    a = ap.parse_args()

    data = json.loads(subprocess.check_output(
        ['node', os.path.join(ROOT, 'tools', 'list-texts.js')]))[a.lang]
    main_entries = [t for t in data['texts'] if t['role'] == 'main']
    other_texts = [t['text'] for t in data['texts'] if t['role'] == 'other']
    parts = list(dict.fromkeys(pt for t in main_entries for pt in (t.get('parts') or [t.get('part') or 'main'])))
    jobs = []
    if len(parts) > 1:
        for pt in parts:
            pt_texts = list(dict.fromkeys(
                t['text'] for t in main_entries
                if pt in (t.get('parts') or [t.get('part') or 'main'])
            ))
            jobs.append((pt, pt_texts, a.main_voice))
    elif main_entries:
        jobs.append(('main', [t['text'] for t in main_entries], a.main_voice))
    if other_texts:
        jobs.append(('other', other_texts, a.other_voice))

    files, clips, alt, seen = [], {}, {}, {}
    for role, texts, voice in jobs:
        if not texts:
            continue
        fname, times = build_sprite(a.lang, role, texts, voice)
        idx = len(files); files.append(fname)
        for text, (ini, fin) in zip(texts, times):
            h = fnv1a(text)
            if h in seen and seen[h] != text:
                raise SystemExit(f'Colisión FNV {h}: «{seen[h]}» / «{text}»')
            seen[h] = text
            if h not in clips:
                clips[h] = [idx, ini, fin]
            else:
                alt.setdefault(h, []).append([idx, ini, fin])
    out = {'files': files, 'clips': clips,
           'texts': {fnv1a(t['text']): t['text'] for t in data['texts']}}
    if alt:
        out['alt'] = alt
    os.makedirs(WORK, exist_ok=True)
    path = os.path.join(WORK, f'index-{a.lang}.json')
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False)
    print(f'{a.lang}: {len(clips)} clips de {len(data["texts"])} frases -> {path}')


if __name__ == '__main__':
    main()
