#!/usr/bin/env python3
"""Graba con Google Cloud Text-to-Speech cada frase que la app lee en
voz alta y escribe audio/<idioma>/<hash>.mp3 más audio-index.js.

Solo graba lo que falta: al agregar temas nuevos, se vuelve a correr y
graba nada más las frases nuevas.

Uso:
  GOOGLE_TTS_KEY=... python3 tools/make-audio.py
  (sin GOOGLE_TTS_KEY, la clave tiene que llegar por otro lado, por
  ejemplo un proxy que agregue la cabecera X-Goog-Api-Key)

El nombre del archivo es el hash FNV-1a de 32 bits de la frase en
UTF-8, en hexadecimal: app.js calcula exactamente el mismo.
"""
import base64, json, os, subprocess, sys, time, urllib.request, urllib.error

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
API = 'https://texttospeech.googleapis.com/v1/text:synthesize'

# Voz principal (palabras, oraciones, respuestas de usted) y voz de la
# otra persona en las conversaciones. Se pueden cambiar con variables
# de entorno, p. ej. TTS_VOICE_FR=fr-FR-Chirp3-HD-Charon
VOICES = {
    'fr': ('fr-FR-Chirp3-HD-Charon', 'fr-FR-Chirp3-HD-Aoede'),
    'en': ('en-US-Chirp3-HD-Charon', 'en-US-Chirp3-HD-Aoede'),
    'it': ('it-IT-Chirp3-HD-Charon', 'it-IT-Chirp3-HD-Aoede'),
}
SPEAKING_RATE = float(os.environ.get('TTS_RATE', '0.9'))  # un poquito más despacio que lo normal


def fnv1a(text):
    h = 0x811C9DC5
    for b in text.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x')


def synthesize(text, lang_code, voice):
    body = {
        'input': {'text': text},
        'voice': {'languageCode': lang_code, 'name': voice},
        'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': SPEAKING_RATE},
    }
    headers = {'Content-Type': 'application/json'}
    key = os.environ.get('GOOGLE_TTS_KEY')
    if key:
        headers['X-Goog-Api-Key'] = key
    req = urllib.request.Request(API, data=json.dumps(body).encode('utf-8'), headers=headers)
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return base64.b64decode(json.load(r)['audioContent'])
        except urllib.error.HTTPError as e:
            detail = e.read().decode('utf-8', 'replace')[:500]
            if e.code in (429, 500, 503) and attempt < 4:
                time.sleep(2 ** attempt)
                continue
            raise SystemExit(f'Error {e.code} de Google con «{text}»: {detail}')
        except urllib.error.URLError:
            if attempt < 4:
                time.sleep(2 ** attempt)
                continue
            raise


def main():
    only = set(sys.argv[1:])  # opcional: fr en it
    texts = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'list-texts.js')]))
    index = {}
    made = chars = 0
    for lang, info in texts.items():
        main_voice, other_voice = VOICES[lang]
        main_voice = os.environ.get(f'TTS_VOICE_{lang.upper()}', main_voice)
        other_voice = os.environ.get(f'TTS_VOICE_{lang.upper()}_OTHER', other_voice)
        folder = os.path.join(ROOT, 'audio', lang)
        os.makedirs(folder, exist_ok=True)
        hashes = {}
        for item in info['texts']:
            h = fnv1a(item['text'])
            if h in hashes and hashes[h] != item['text']:
                raise SystemExit(f'Choque de hash en {lang}: «{hashes[h]}» y «{item["text"]}»')
            hashes[h] = item['text']
            path = os.path.join(folder, h + '.mp3')
            if not os.path.exists(path) and (not only or lang in only):
                voice = other_voice if item['role'] == 'other' else main_voice
                audio = synthesize(item['text'], info['code'], voice)
                with open(path, 'wb') as f:
                    f.write(audio)
                made += 1
                chars += len(item['text'])
                print(f'{lang} {h} {item["text"]}', flush=True)
        index[lang] = sorted(h for h in hashes if os.path.exists(os.path.join(folder, h + '.mp3')))
    with open(os.path.join(ROOT, 'audio-index.js'), 'w', encoding='utf-8') as f:
        f.write('/* Generado por tools/make-audio.py: frases con audio grabado, por idioma. */\n')
        f.write('(function (g) {\n  g.POLIGLOTA_AUDIO = ')
        f.write(json.dumps(index, separators=(',', ':')))
        f.write(';\n})(typeof window !== \'undefined\' ? window : globalThis);\n')
    total = sum(len(v) for v in index.values())
    print(f'Listo: {made} audios nuevos ({chars} caracteres), {total} en total.')


if __name__ == '__main__':
    main()
