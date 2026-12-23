#!/usr/bin/env python3
"""Limpia pausas internas largas y (opcionalmente) colas con ruido
confirmadas en CSV en los sprites de francés, sin recortar voz real.

No requiere API ni ffmpeg CLI (solo módulos estándar de Python 3.13+ y PyAV):
usa PyAV (libmp3lame) y solo módulos estándar de Python. Actualiza
audio-index.js con los nuevos tiempos y huellas ?v=<sha1[:8]>,
conservando canciones (-songs.mp3), inglés e italiano intactos.

Ejemplos:
  python3 tools/clean-pauses.py --from-git fd70f06 --noise-csv colas_con_ruido.csv
  python3 tools/clean-pauses.py --from-git fd70f06 --noise-csv colas_con_ruido.csv --split
"""
import argparse
import array
import csv
import hashlib
import io
import json
import math
import operator
import os
import re
import subprocess
import sys

import av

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
FADE_IN_SAMPLES = 220   # ~5 ms
FADE_OUT_SAMPLES = 661  # ~15 ms
_MUL = operator.mul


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


def parse_index(src):
    m = re.search(r'POLIGLOTA_AUDIO\s*=\s*(\{.*\});', src, re.S)
    if not m:
        raise RuntimeError('No se encontró POLIGLOTA_AUDIO en audio-index.js')
    return json.loads(m.group(1))


def load_index(from_git=None):
    if from_git:
        src = subprocess.check_output(
            ['git', 'show', f'{from_git}:audio-index.js'], cwd=ROOT
        ).decode('utf-8')
        return parse_index(src)
    path = os.path.join(ROOT, 'audio-index.js')
    return parse_index(open(path, encoding='utf-8').read())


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


def load_noise_csv(csv_path):
    noise_cuts = {}
    protected = set()
    with open(csv_path, encoding='utf-8-sig', newline='') as f:
        for row in csv.DictReader(f):
            h = row['hash'].strip()
            ver = row['veredicto'].strip()
            if ver.startswith('ruido'):
                noise_cuts[h] = float(row['cortar_en_s_original'])
            else:
                protected.add(h)
    return noise_cuts, protected


def bytes_to_samples(pcm_bytes):
    n = len(pcm_bytes) // 2
    s = array.array('h')
    s.frombytes(pcm_bytes[:n * 2])
    if sys.byteorder != 'little':
        s.byteswap()
    return s


def samples_to_bytes(samples):
    if sys.byteorder != 'little':
        s = array.array('h', samples)
        s.byteswap()
        return s.tobytes()
    return samples.tobytes()


def decode_mono_s16_bytes(source, is_bytes=False, sr=SR):
    if is_bytes:
        container = av.open(io.BytesIO(source), format='mp3')
    else:
        container = av.open(source)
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


def frame_dbs_samples(samples):
    n = len(samples) // WIN
    dbs = []
    mul = _MUL
    for k in range(n):
        sl = samples[k * WIN:(k + 1) * WIN]
        rms = math.sqrt(sum(map(mul, sl, sl)) / WIN) / 32768.0
        dbs.append(20.0 * math.log10(rms + 1e-12))
    return dbs


def crossfade_samples(la, ra):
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
    return out


def apply_edge_fades_samples(samples, fade_in=FADE_IN_SAMPLES, fade_out=FADE_OUT_SAMPLES):
    n = len(samples)
    fi = min(fade_in, n // 4)
    fo = min(fade_out, n // 4)
    for i in range(fi):
        samples[i] = round(samples[i] * (i / max(1, fi)))
    for i in range(fo):
        idx = n - 1 - i
        samples[idx] = round(samples[idx] * (i / max(1, fo)))
    return samples


def clean_clip_samples(seg_samples, is_reading=False, is_multi=False, skip_compress=False):
    """Comprime pausas muertas internas sin recortar colas automáticamente.
    Con skip_compress=True conserva el clip íntegro entre sus bordes activos."""
    n = len(seg_samples) // WIN
    if n <= 0:
        return seg_samples, False, 0.0
    seg = seg_samples[:n * WIN]
    dbs = frame_dbs_samples(seg)
    nz = [i for i, d in enumerate(dbs) if d > SIL_DB]
    if not nz:
        return seg, False, 0.0

    a, b = nz[0], nz[-1]
    start_f = max(0, a - 2)
    end_f = min(n - 1, b + 4)

    if skip_compress:
        out = array.array('h', seg[start_f * WIN:(end_f + 1) * WIN])
        apply_edge_fades_samples(out, FADE_IN_SAMPLES, FADE_OUT_SAMPLES)
        return out, False, 0.0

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

    if is_reading:
        thresh, target = 75, 65   # >750 ms -> 650 ms
    elif is_multi:
        thresh, target = 55, 45   # >550 ms -> 450 ms
    else:
        thresh, target = 45, 35   # >450 ms -> 350 ms

    keep_l = (target - 1) // 2
    keep_r = (target - 1) - keep_l

    out = array.array('h')
    cursor = start_f
    saved_frames = 0
    modified = False
    for rs0, ri in runs:
        g = ri - rs0
        if g > thresh:
            left_end = rs0 + keep_l
            right_start = ri - keep_r
            out.extend(seg[cursor * WIN:left_end * WIN])
            fade_l = seg[left_end * WIN:(left_end + 1) * WIN]
            fade_r = seg[(right_start - 1) * WIN:right_start * WIN]
            out.extend(crossfade_samples(fade_l, fade_r))
            cursor = right_start
            saved_frames += g - target
            modified = True
    out.extend(seg[cursor * WIN:(end_f + 1) * WIN])

    apply_edge_fades_samples(out, FADE_IN_SAMPLES, FADE_OUT_SAMPLES)
    return out, modified, saved_frames * 0.01


def measure_alignment(mp3_path, clips_map):
    raw = decode_mono_s16_bytes(mp3_path, is_bytes=False, sr=SR)
    samples = bytes_to_samples(raw)
    leads, trails = [], []
    hot_start = hot_end = silent = 0
    for h, (ini, fin) in clips_map.items():
        s0 = int(ini * SR)
        s1 = min(len(samples), int(fin * SR))
        dbs = frame_dbs_samples(samples[s0:s1])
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
        'decoded_s': round(len(samples) / SR, 3),
        'lead_med_ms': leads[len(leads) // 2] if leads else 0,
        'lead_min_ms': leads[0] if leads else 0,
        'trail_med_ms': trails[len(trails) // 2] if trails else 0,
        'trail_min_ms': trails[0] if trails else 0,
        'hot_start': hot_start,
        'hot_end': hot_end,
        'silent': silent,
    }


def write_sprite(rel_path, cleaned_items, fi):
    abs_path = os.path.join(ROOT, rel_path)
    gap_bytes = b'\x00' * (int(round(GAP * SR)) * 2)
    lead_bytes = b'\x00' * (int(round(LEAD_IN * SR)) * 2)
    tail_bytes = b'\x00' * (int(round(TAIL_END * SR)) * 2)

    assembled = bytearray(lead_bytes)
    pos = len(lead_bytes) / (2 * SR)
    file_times = {}
    clips_out = {}
    for h, cleaned_bytes in cleaned_items:
        dur = len(cleaned_bytes) / (2 * SR)
        ini_new = round(max(0.0, pos - PAD_IN), 3)
        fin_new = round(pos + dur + PAD_OUT, 3)
        file_times[h] = (ini_new, fin_new)
        clips_out[h] = [fi, ini_new, fin_new]
        assembled.extend(cleaned_bytes)
        assembled.extend(gap_bytes)
        pos += dur + len(gap_bytes) / (2 * SR)

    assembled.extend(tail_bytes)
    tmp_path = abs_path + '.tmp.mp3'
    encode_mp3_mono(bytes(assembled), tmp_path, SR, bit_rate=64000)

    align = measure_alignment(tmp_path, file_times)
    if align['hot_start'] or align['hot_end'] or align['silent']:
        os.remove(tmp_path)
        raise RuntimeError(f'{rel_path}: fallo alineacion {align}')

    os.replace(tmp_path, abs_path)
    size_mb = os.path.getsize(abs_path) / 1e6
    ver_url = versioned(rel_path, abs_path)
    print(f'  listo {rel_path}: {len(cleaned_items)} clips, {size_mb:.2f} MB, align={align}, {ver_url}', flush=True)
    return ver_url, clips_out


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--from-git', default=None, help='revision git de donde leer los MP3 y audio-index.js originales')
    p.add_argument('--noise-csv', default=None, help='CSV con colas confirmadas como ruido')
    p.add_argument('--split', action='store_true', help='partir fr-main en fr-a1, fr-a2, fr-b1 y fr-verne')
    args = p.parse_args()

    noise_cuts, protected = load_noise_csv(args.noise_csv) if args.noise_csv else ({}, set())
    if args.noise_csv:
        print(f'CSV cargado: {len(noise_cuts)} colas con ruido, {len(protected)} protegidas (escuchar antes de cortar)', flush=True)

    index = load_index(args.from_git)
    texts_raw = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'list-texts.js')]))
    hash_text = {fnv1a(t['text']): t['text'] for t in texts_raw['fr']['texts']}
    hash_part = {fnv1a(t['text']): t.get('part') for t in texts_raw['fr']['texts']}
    hash_parts = {fnv1a(t['text']): (t.get('parts') or ([t['part']] if t.get('part') else []))
                  for t in texts_raw['fr']['texts']}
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

    def load_src_samples(rel_path):
        if args.from_git:
            data = subprocess.check_output(['git', 'show', f'{args.from_git}:{rel_path}'], cwd=ROOT)
            raw = decode_mono_s16_bytes(data, is_bytes=True, sr=SR)
        else:
            raw = decode_mono_s16_bytes(os.path.join(ROOT, rel_path), is_bytes=False, sr=SR)
        return bytes_to_samples(raw)

    def process_file(fi):
        rel_path = fr['files'][fi].split('?')[0]
        print(f'=== Fuente: {args.from_git + ":" if args.from_git else ""}{rel_path} ===', flush=True)
        src_samples = load_src_samples(rel_path)
        entries = sorted(
            ((c[1], c[2], h) for h, c in fr['clips'].items() if c[0] == fi),
            key=lambda x: x[0],
        )
        items = []
        dropped = []
        mod_count = 0
        noise_count = 0
        protected_count = 0
        saved_total = 0.0
        for ini, fin, h in entries:
            if h not in hash_text:
                dropped.append(h)
                continue
            txt = hash_text[h]
            is_reading = txt in readings
            is_multi = (not is_reading) and has_internal_sentence_break(txt)
            s0 = int(ini * SR)
            if h in noise_cuts:
                cut_s = noise_cuts[h]
                if not (ini < cut_s < fin):
                    raise RuntimeError(f'Corte invalido para {h}: ini={ini} cut={cut_s} fin={fin}')
                s1 = min(len(src_samples), int(cut_s * SR))
                noise_count += 1
                saved_total += (fin - cut_s)
            else:
                if h in protected:
                    protected_count += 1
                s1 = min(len(src_samples), int(fin * SR))
            cleaned_s, modified, saved_s = clean_clip_samples(
                src_samples[s0:s1], is_reading=is_reading, is_multi=is_multi,
                skip_compress=(h in protected)
            )
            if modified:
                mod_count += 1
            saved_total += saved_s
            items.append((h, samples_to_bytes(cleaned_s)))
        print(
            f'  procesados={len(items)} ruido_cortado={noise_count} protegidos={protected_count} '
            f'pausas_comprimidas={mod_count} descartados={dropped} tiempo_ahorrado={saved_total:.1f}s',
            flush=True,
        )
        return items

    main_items = process_file(0)
    other_items = process_file(1)

    new_files = []
    new_clips = {}
    new_alt = {}

    if args.split:
        part_order = []
        for h, _ in main_items:
            pt = hash_part.get(h)
            if not pt:
                raise RuntimeError(f'Falta campo part en list-texts.js para hash {h} ({hash_text[h]})')
            if pt not in part_order:
                part_order.append(pt)
        expected_order = ['a1', 'a2', 'b1', 'verne']
        ordered = [pt for pt in expected_order if pt in part_order] + [pt for pt in part_order if pt not in expected_order]
        by_part = {pt: [] for pt in ordered}
        seen_in_part = {pt: set() for pt in ordered}
        for item in main_items:
            h = item[0]
            for pt in hash_parts.get(h) or [hash_part[h]]:
                if pt not in by_part:
                    by_part[pt] = []
                    seen_in_part[pt] = set()
                    ordered.append(pt)
                if h not in seen_in_part[pt]:
                    by_part[pt].append(item)
                    seen_in_part[pt].add(h)
        for pt in ordered:
            fi = len(new_files)
            ver_url, clips_out = write_sprite(f'audio/fr-{pt}.mp3', by_part[pt], fi)
            new_files.append(ver_url)
            for h, c in clips_out.items():
                if pt == hash_part[h]:
                    new_clips[h] = c
                else:
                    new_alt.setdefault(h, []).append(c)
        # Seguridad: si algún hash no quedó en new_clips por alguna razón, promover la primera copia.
        for h in list(new_alt.keys()):
            if h not in new_clips:
                new_clips[h] = new_alt[h].pop(0)
                if not new_alt[h]:
                    del new_alt[h]
        # Eliminar audio/fr-main.mp3 si existe
        old_main = os.path.join(ROOT, 'audio', 'fr-main.mp3')
        if os.path.exists(old_main):
            os.remove(old_main)
            print('  eliminado audio/fr-main.mp3', flush=True)
    else:
        ver_url, clips_out = write_sprite('audio/fr-main.mp3', main_items, 0)
        new_files.append(ver_url)
        new_clips.update(clips_out)

    other_fi = len(new_files)
    ver_url, clips_out = write_sprite('audio/fr-other.mp3', other_items, other_fi)
    new_files.append(ver_url)
    new_clips.update(clips_out)

    # Conservar canciones y cualquier otro archivo distinto de main/other.
    for old_fi, old_url in enumerate(fr['files']):
        if old_fi in (0, 1):
            continue
        ni = len(new_files)
        new_files.append(old_url)
        for h, c in fr['clips'].items():
            if c[0] == old_fi and h not in new_clips:
                new_clips[h] = [ni] + c[1:]

    fr_entry = {'files': new_files, 'clips': new_clips}
    if new_alt:
        fr_entry['alt'] = new_alt
    index['fr'] = fr_entry
    save_index(index)
    print(f'audio-index.js actualizado: fr={len(new_clips)} clips, alt={len(new_alt)}, files={new_files}')


if __name__ == '__main__':
    main()
