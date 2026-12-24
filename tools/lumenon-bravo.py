#!/usr/bin/env python3
"""Graba «Bravo, <nombre> !» con Sylvie y Ben y arma audio/bravo.mp3.

Los nombres se pasan al correrlo y no se guardan en el repositorio: en
audio-index.js («bravo») cada clip va por el hash de «voz:nombre», con el
nombre en minúsculas y sin acentos (igual que bravo() en app.js). Hay que
pasar todos los nombres cada vez; los ya grabados salen de la caché.

Uso: python3 tools/lumenon-bravo.py Nombre1 Nombre2
"""
import importlib.util, os, re, subprocess, sys, unicodedata
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
spec = importlib.util.spec_from_file_location('ls', os.path.join(ROOT, 'tools', 'lumenon-sprites.py'))
ls = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ls)

VOICES = [('sylvie', 'kwluiD8dM3kyU2lZqMbf'), ('ben', 'chNcgR0wN8kOhhJgnDGM')]
PREFIX, TAG, SPEED, GAP = '[warmly, happy for a friend]', '-bravo', 0.9, 0.4


def plain(name):
    t = unicodedata.normalize('NFD', name.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in t if not unicodedata.combining(c)))


def main():
    names = sys.argv[1:]
    if not names:
        raise SystemExit(__doc__)
    build = os.path.join(ls.WORK, 'build')
    os.makedirs(build, exist_ok=True)
    gap = os.path.join(build, 'sil-bravo.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i', f'anullsrc=r={ls.SR}:cl=mono',
                    '-t', str(GAP), gap], check=True)
    out = os.path.join(ROOT, 'audio', 'bravo.mp3')
    todo = [(n, vid) for n in names for _, vid in VOICES]
    with ThreadPoolExecutor(4) as ex:
        res = dict(zip(todo, ex.map(
            lambda t: ls.clip(f'Bravo, {t[0]} !', t[1], 'v3', SPEED, 0.5, PREFIX, TAG), todo)))
    parts, clips, pos = [], {}, 0.0
    for name in names:
        for voice, vid in VOICES:
            wav, dur, warn = res[(name, vid)]
            print(f'{voice}: {dur:.2f}s' + (f'  REVISAR ({warn})' if warn else ''), flush=True)
            clips[ls.fnv1a(f'{voice}:{plain(name)}')] = [
                0, round(max(0, pos - ls.PAD_IN), 3), round(pos + dur + ls.PAD_OUT, 3)]
            parts += [wav, gap]
            pos += dur + GAP
    lst = os.path.join(build, 'bravo.txt')
    with open(lst, 'w') as f:
        f.writelines(f"file '{w}'\n" for w in parts)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-af',
                    'loudnorm=I=-18:TP=-1.5:LRA=11', '-ar', str(ls.SR), '-ac', '1',
                    '-c:a', 'libmp3lame', '-b:a', '64k', out], check=True)
    index = ls.load_index()
    index['bravo'] = {'files': [ls.versioned('audio/bravo.mp3', out)], 'clips': clips}
    ls.save_index(index)
    print(f'bravo.mp3: {ls.duration(out):.1f}s, {os.path.getsize(out) / 1000:.0f} kB')


if __name__ == '__main__':
    main()
