#!/usr/bin/env python3
"""Revisa los sprites de un idioma con la transcripción automática de
Lumenon (Speech to Text): transcribe cada archivo y compara palabra por
palabra contra el texto de la app. Señala las frases a las que les faltan
palabras o que traen palabras de más.

Uso:  python3 tools/check-audio-stt.py fr [--min 0.75]
"""
import argparse, difflib, json, os, re, subprocess, sys, time, unicodedata

import requests

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
API = 'https://lumenon.ai/api'
HEAD = {'User-Agent': 'poliglota-facil/1.0',
        'Authorization': 'Bearer ' + (os.environ.get('LUMENON_API_KEY') or 'proxy-injected')}


def fnv1a(text):
    h = 0x811C9DC5
    for b in text.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x')


def words(text):
    t = unicodedata.normalize('NFKD', text.lower())
    t = ''.join(c for c in t if not unicodedata.combining(c))
    t = re.sub(r"[’'`-]", ' ', t)
    return re.findall(r'[a-z]+|\d+', t)


def transcribe(path, lang):
    with open(path, 'rb') as f:
        r = requests.post(API + '/v1/tts/stt', headers=HEAD, timeout=300,
                          files={'audio_file': (os.path.basename(path), f, 'audio/mpeg')},
                          data={'language': lang})
    r.raise_for_status()
    tid = r.json()['id']
    for _ in range(400):
        time.sleep(5)
        t = requests.get(f'{API}/v1/tts/stt/{tid}', headers=HEAD, timeout=60).json()
        if t.get('status') == 'completed':
            return requests.get(t['results']['json'], timeout=120).json()
        if t.get('status') == 'failed':
            raise RuntimeError(t.get('error'))
    raise RuntimeError('la transcripción no terminó')


def main():
    p = argparse.ArgumentParser()
    p.add_argument('lang')
    p.add_argument('--min', type=float, default=0.75)
    a = p.parse_args()
    texts = [t['text'] for t in json.loads(subprocess.check_output(
        ['node', os.path.join(ROOT, 'tools', 'list-texts.js')]))[a.lang]['texts']]
    src = open(os.path.join(ROOT, 'audio-index.js'), encoding='utf-8').read()
    index = json.loads(re.search(r'POLIGLOTA_AUDIO\s*=\s*(\{.*\});', src, re.S).group(1))[a.lang]
    bad = 0
    for fi, fname in enumerate(index['files']):
        clips = []
        for t in texts:
            h = fnv1a(t)
            c = index['clips'].get(h)
            if c and c[0] == fi:
                clips.append((c[1], t))
            for ac in (index.get('alt') or {}).get(h, []):
                if ac[0] == fi:
                    clips.append((ac[1], t))
        clips.sort()
        if not clips:
            continue
        expected, owner = [], []
        for n, (_, t) in enumerate(clips):
            w = words(t)
            expected += w
            owner += [n] * len(w)
        got = words(transcribe(os.path.join(ROOT, fname.split('?')[0]), a.lang)['text'])
        sm = difflib.SequenceMatcher(None, expected, got, autojunk=False)
        hit = [0] * len(clips)
        for blk in sm.get_matching_blocks():
            for k in range(blk.a, blk.a + blk.size):
                hit[owner[k]] += 1
        print(f'{fname}: {len(clips)} frases, coincidencia global {sm.ratio():.2f}')
        for n, (_, t) in enumerate(clips):
            total = len(words(t)) or 1
            if hit[n] / total < a.min:
                bad += 1
                print(f'  REVISAR {hit[n]}/{total}: {t[:90]}')
    print('sin problemas' if not bad else f'{bad} frases para revisar')


if __name__ == '__main__':
    main()
