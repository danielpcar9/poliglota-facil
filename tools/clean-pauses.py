#!/usr/bin/env python3
"""Limpia pausas internas largas y micro-clics finales en los sprites de
francés (audio/fr-main.mp3 y audio/fr-other.mp3) sin recortar voz real.

No requiere API ni ffmpeg CLI: usa PyAV (libmp3lame) y solo módulos
estándar de Python. Actualiza audio-index.js con los nuevos tiempos y
huellas ?v=<sha1[:8]>, conservando canciones (-songs.mp3), inglés e
italiano intactos.
"""
import array
import audioop
import hashlib
import json
import math
import os
import re
import subprocess
import warnings

import av

warnings.filterwarnings('ignore', category=DeprecationWarning)

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SR = 44100
WIN = SR // 100       # 441 muestras = 10 ms
WBYTES = WIN * 2      # mono s16le
GAP = 0.40
PAD_IN = 0.05
PAD_OUT = 0.12
LEAD_IN = 0.10
TAIL_END = 0.20
SIL_DB = -48.0
MP3_FRAME_SAMPLES = 1152


def fnv1a(text):
    h = 0x811C9DC5
    for b in text.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x')


def has_internal_sentence_break(txt):
    t = txt.strip()
    if len(t) < 2:
        return False
    return bool(re.search(r'[.!?…]\s+\S', t[:-1]))


def load_index():
    path = os.path.join(ROOT, 'audio-index.js')
    src = open(path, encoding='utf-8').read()
    m = re.search(r'POLIGLOTA_AUDIO\s*=\s*(\{.*\});', src, re.S)
    if not m:
        raise RuntimeError('No se encontró POLIGLOTA_AUDIO en audio-index.js')
    return json.loads(m.group(1))


def save_index(index):
    path = os.path.join(ROOT, 'audio-index.js')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(
            '/* Generado por tools/make-sprites.py / tools/lumenon-sprites.py:'
            ' sprite e inicio/fin de cada frase, por hash. */\n(function (g) {\n'
            '  g.POLIGLOTA_AUDIO = '
            + json.dumps(index, ensure_ascii=False, separators=(',', ':'))
            + ';\n})(typeof window !== \'undefined\' ? window : globalThis);\n'
        )


def versioned(rel_url, path):
    with open(path, 'rb') as f:
        return rel_url + '?v=' + hashlib.sha1(f.read()).hexdigest()[:8]


def decode_mono_s16(path, sr=SR):
    container = av.open(path)
    stream = container.streams.audio[0]
    resampler = av.AudioResampler(format='s16', layout='mono', rate=sr)
    buf = bytearray()
    for frame in container.decode(stream):
        for rframe in resampler.resample(frame):
            # Importante: recortar padding SIMD de planes[0]
            buf.extend(bytes(rframe.planes[0])[:rframe.samples * 2])
    for rframe in resampler.resample(None):
        buf.extend(bytes(rframe.planes[0])[:rframe.samples * 2])
    container.close()
    return bytes(buf)


def encode_mp3_mono(pcm_bytes, out_path, sr=SR, bit_rate=64000):
    chunk_bytes = MP3_FRAME_SAMPLES * 2
    # Asegurar múltiplo exacto del bloque MP3 para evitar padding parcial.
    rem = len(pcm_bytes) % chunk_bytes
    if rem:
        pcm_bytes = pcm_bytes + b'\x00' * (chunk_bytes - rem)

    container = av.open(out_path, 'w', format='mp3')
    stream = container.add_stream('libmp3lame', rate=sr)
    stream.layout = 'mono'
    stream.bit_rate = bit_rate

    pts = 0
    for off in range(0, len(pcm_bytes), chunk_bytes):
        frame = av.AudioFrame(format='s16', layout='mono', samples=MP3_FRAME_SAMPLES)
        frame.sample_rate = sr
        frame.pts = pts
        frame.planes[0].update(pcm_bytes[off:off + chunk_bytes])
        pts += MP3_FRAME_SAMPLES
        for pkt in stream.encode(frame):
            container.mux(pkt)
    for pkt in stream.encode(None):
        container.mux(pkt)
    container.close()


def crossfade_frame(left_bytes, right_bytes):
    la = array.array('h')
    ra = array.array('h')
    la.frombytes(left_bytes)
    ra.frombytes(right_bytes)
    n = len(la)
    out = array.array('h', [0] * n)
    denom = max(1, n - 1)
    for i in range(n):
        t = i / denom
        v = round(la[i] * (1.0 - t) + ra[i] * t)
        if v > 32767:
            v = 32767
        elif v < -32768:
            v = -32768
        out[i] = v
    return out.tobytes()


def apply_edge_fades(pcm_bytes, fade_in_samples=220, fade_out_samples=441):
    s = array.array('h')
    s.frombytes(pcm_bytes)
    n = len(s)
    fi = min(fade_in_samples, n // 4)
    fo = min(fade_out_samples, n // 4)
    for i in range(fi):
        s[i] = round(s[i] * (i / max(1, fi)))
    for i in range(fo):
        idx = n - 1 - i
        s[idx] = round(s[idx] * (i / max(1, fo)))
    return s.tobytes()


def frame_dbs(pcm_bytes):
    n = len(pcm_bytes) // WBYTES
    dbs = []
    for k in range(n):
        rms = audioop.rms(pcm_bytes[k * WBYTES:(k + 1) * WBYTES], 2) / 32768.0
        dbs.append(20.0 * math.log10(rms + 1e-12))
    return dbs


def clean_clip_pcm(seg, is_reading=False, is_multi=False):
    """Comprime pausas muertas internas y quita micro-clics finales."""
    n = len(seg) // WBYTES
    if n <= 0:
        return seg, False, None, 0.0
    seg = seg[:n * WBYTES]
    dbs = frame_dbs(seg)
    nz = [i for i, d in enumerate(dbs) if d > SIL_DB]
    if not nz:
        return seg, False, None, 0.0

    a, b = nz[0], nz[-1]
    runs = []
    in_sil = False
    s0 = 0
    for i in range(a, b + 1):
        if dbs[i] <= SIL_DB and not in_sil:
            in_sil = True
            s0 = i
        elif dbs[i] > SIL_DB and in_sil:
            in_sil = False
            if s0 > a:
                runs.append((s0, i))

    micro_info = None
    saved_frames = 0
    if runs:
        ls0, li = runs[-1]
        tail_frames = b - li + 1
        tail_pk = max(dbs[li:b + 1])
        if (li - ls0) >= 60 and tail_frames <= 2 and tail_pk <= -30.0:
            micro_info = ((li - ls0) * 10, tail_frames * 10, round(tail_pk, 1))
            saved_frames += (b - ls0 + 1)
            b = ls0 - 1
            runs = runs[:-1]

    if is_reading:
        thresh, target = 75, 65   # >750 ms -> 650 ms
    elif is_multi:
        thresh, target = 55, 45   # >550 ms -> 450 ms
    else:
        thresh, target = 45, 35   # >450 ms -> 350 ms

    start_f = max(0, a - 2)
    end_f = min(n - 1, b + 4)

    keep_l = (target - 1) // 2
    keep_r = (target - 1) - keep_l

    out = bytearray()
    cursor = start_f
    modified = micro_info is not None
    for rs0, ri in runs:
        g = ri - rs0
        if g > thresh:
            # Conservar keep_l frames tras la voz, 1 frame crossfade, y keep_r antes de la voz.
            left_end = rs0 + keep_l
            right_start = ri - keep_r
            out.extend(seg[cursor * WBYTES:left_end * WBYTES])
            fade_l = seg[left_end * WBYTES:(left_end + 1) * WBYTES]
            fade_r = seg[(right_start - 1) * WBYTES:right_start * WBYTES]
            out.extend(crossfade_frame(fade_l, fade_r))
            cursor = right_start
            saved_frames += g - target
            modified = True
    out.extend(seg[cursor * WBYTES:(end_f + 1) * WBYTES])

    cleaned = apply_edge_fades(bytes(out))
    return cleaned, modified, micro_info, saved_frames * 0.01


def measure_alignment(mp3_path, clips_map):
    raw = decode_mono_s16(mp3_path, SR)
    leads, trails = [], []
    hot_start = hot_end = silent = 0
    for h, (ini, fin) in clips_map.items():
        b0 = int(ini * SR) * 2
        b1 = min(len(raw), int(fin * SR) * 2)
        seg = raw[b0:b1]
        dbs = frame_dbs(seg)
        if not dbs:
            silent += 1
            continue
        if dbs[0] >= -35.0:
            hot_start += 1
        if dbs[-1] >= -35.0:
            hot_end += 1
        nz = [i for i, d in enumerate(dbs) if d > SIL_DB]
        if not nz:
            silent += 1
            continue
        leads.append(nz[0] * 10)
        trails.append((len(dbs) - 1 - nz[-1]) * 10)
    leads.sort()
    trails.sort()
    return {
        'decoded_s': round(len(raw) / (2 * SR), 3),
        'lead_med_ms': leads[len(leads) // 2] if leads else 0,
        'lead_min_ms': leads[0] if leads else 0,
        'trail_med_ms': trails[len(trails) // 2] if trails else 0,
        'trail_min_ms': trails[0] if trails else 0,
        'hot_start': hot_start,
        'hot_end': hot_end,
        'silent': silent,
    }


def main():
    index = load_index()
    texts_raw = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'list-texts.js')]))
    hash_text = {fnv1a(t['text']): t['text'] for t in texts_raw['fr']['texts']}
    readings_raw = json.loads(subprocess.check_output([
        'node', '-e',
        '''
        global.window = globalThis;
        for (const f of ["data-fr.js", "levels-fr.js", "sentences-fr.js", "book-verne-fr.js"]) require("./" + f);
        const r = new Set();
        const all = globalThis.POLIGLOTA_DATA.fr.themes.concat(...globalThis.POLIGLOTA_BOOKS.fr.map(b => b.parts));
        for (const t of all) { if (t.reading && t.reading.fr) r.add(t.reading.fr); }
        console.log(JSON.stringify([...r]));
        '''
    ], cwd=ROOT))
    readings = set(readings_raw)

    fr = index['fr']
    new_clips = {}
    new_files = list(fr['files'])

    # Conservar intactos los clips de archivos que no sean fr-main / fr-other (ej. fr-songs).
    for h, c in fr['clips'].items():
        if c[0] not in (0, 1):
            new_clips[h] = c

    gap_bytes = b'\x00' * (int(round(GAP * SR)) * 2)
    lead_bytes = b'\x00' * (int(round(LEAD_IN * SR)) * 2)
    tail_bytes = b'\x00' * (int(round(TAIL_END * SR)) * 2)

    for fi in (0, 1):
        rel_path = fr['files'][fi].split('?')[0]
        abs_path = os.path.join(ROOT, rel_path)
        old_size = os.path.getsize(abs_path)
        print(f'=== {rel_path} (antes: {old_size / 1e6:.2f} MB) ===', flush=True)

        raw = decode_mono_s16(abs_path, SR)
        entries = sorted(
            ((c[1], c[2], h) for h, c in fr['clips'].items() if c[0] == fi),
            key=lambda x: x[0],
        )

        assembled = bytearray(lead_bytes)
        pos = len(lead_bytes) / (2 * SR)
        file_times = {}
        mod_count = 0
        micro_count = 0
        dropped = []
        saved_total = 0.0

        for ini, fin, h in entries:
            if h not in hash_text:
                dropped.append(h)
                continue
            txt = hash_text[h]
            is_reading = txt in readings
            is_multi = (not is_reading) and has_internal_sentence_break(txt)
            b0 = int(ini * SR) * 2
            b1 = min(len(raw), int(fin * SR) * 2)
            cleaned, modified, micro_info, saved_s = clean_clip_pcm(
                raw[b0:b1], is_reading=is_reading, is_multi=is_multi
            )
            if modified:
                mod_count += 1
            if micro_info:
                micro_count += 1
                print(f'  micro-clic recortado {h}: sil={micro_info[0]}ms cola={micro_info[1]}ms pk={micro_info[2]}dB | {txt[:55]}', flush=True)
            saved_total += saved_s

            dur = len(cleaned) / (2 * SR)
            ini_new = round(max(0.0, pos - PAD_IN), 3)
            fin_new = round(pos + dur + PAD_OUT, 3)
            file_times[h] = (ini_new, fin_new)
            new_clips[h] = [fi, ini_new, fin_new]

            assembled.extend(cleaned)
            assembled.extend(gap_bytes)
            pos += dur + len(gap_bytes) / (2 * SR)

        assembled.extend(tail_bytes)
        tmp_path = abs_path + '.tmp.mp3'
        encode_mp3_mono(bytes(assembled), tmp_path, SR, bit_rate=64000)

        align = measure_alignment(tmp_path, file_times)
        print(
            f'  clips={len(file_times)} modificados={mod_count} micro_clics={micro_count} '
            f'descartados={dropped} silencio_ahorrado={saved_total:.1f}s',
            flush=True,
        )
        print(f'  alineacion MP3: {align}', flush=True)

        if align['hot_start'] or align['hot_end'] or align['silent']:
            os.remove(tmp_path)
            raise RuntimeError(f'{rel_path}: fallo alineacion {align}')

        os.replace(tmp_path, abs_path)
        new_size = os.path.getsize(abs_path)
        new_files[fi] = versioned(rel_path, abs_path)
        print(
            f'  listo: {new_size / 1e6:.2f} MB (antes {old_size / 1e6:.2f} MB, '
            f'diff {(new_size - old_size) / 1e6:+.2f} MB), {new_files[fi]}',
            flush=True,
        )

    index['fr'] = {'files': new_files, 'clips': new_clips}
    save_index(index)
    print(f'audio-index.js actualizado: fr={len(new_clips)} clips, files={new_files}')


if __name__ == '__main__':
    main()
