#!/usr/bin/env python3
"""Rebuild praesentation.html and review.html from slides/ + src/ + assets/ (portable, relative paths).

Step 1 syncs the <template id="tN"> blocks in src/deck_01..04.html from
slides/slide_NN.html (slides/ is the source of truth; CSS, viewer markup and
engine in the deck files stay untouched). Step 2 inlines fonts and images and
writes both standalone viewers.
"""
import base64
import glob
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(BASE, 'src')
FONTS = os.path.join(BASE, 'assets', 'fonts')
IMGS = os.path.join(BASE, 'assets', 'img')
OUTPUTS = ('praesentation.html', 'review.html')
SLIDES = os.path.join(BASE, 'slides')

# Which templates live in which deck file (deck_01 = t1-t6, ...).
CHUNKS = [(1, 6), (7, 11), (12, 16), (17, 21)]

# Marker names for the <!-- SLIDE NN :: NAME --> comments.
SLIDE_NAMES = {
    1: 'COVER',
    2: 'AUSGANGSLAGE: WARUM OPERATIVTECHNIK',
    3: 'SECTION 01 + PRIVATE SPY',
    4: 'RECHTSRAHMEN: PERSÖNLICHKEITSRECHT',
    5: 'RECHTSRAHMEN: ZULÄSSIGE DATENERFASSUNG',
    6: 'RECHTSRAHMEN: ZUSTIMMUNG',
    7: 'TECHNIK: PRIVAT',
    8: 'DIY-PROJEKTE',
    9: 'FERTIGWARE',
    10: 'SECTION 02',
    11: 'RECHTSRAHMEN POLIZEI',
    12: 'AKUSTISCHE WOHNRAUMÜBERWACHUNG',
    13: 'TKÜ',
    14: 'POSTBESCHLAGNAHME',
    15: 'IMSI-CATCHER',
    16: 'MÖGLICHKEITEN DER OPERATIVTECHNIK',
    17: 'WANDEL DER TECHNIK',
    18: 'SECTION 03',
    19: 'VERGLEICH',
    20: 'FAZIT',
    21: 'QUELLEN',
}

FONT_MAP = {
    '__FONT_OSWALD_500__': 'Oswald-500-latin.woff2',
    '__FONT_OSWALD_600__': 'Oswald-600-latin.woff2',
    '__FONT_OSWALD_700__': 'Oswald-700-latin.woff2',
    '__FONT_INTER_400__': 'Inter-400-latin.woff2',
    '__FONT_INTER_500__': 'Inter-500-latin.woff2',
    '__FONT_INTER_600__': 'Inter-600-latin.woff2',
    '__FONT_PLEX_400__': 'IBMPlexMono-400-latin.woff2',
    '__FONT_PLEX_500__': 'IBMPlexMono-500-latin.woff2',
    '__FONT_PLEX_600__': 'IBMPlexMono-600-latin.woff2',
}
IMG_MAP = {
    '../assets/img/cover.jpg': 'cover.jpg',
    '../assets/img/police.jpg': 'police.jpg',
    '../assets/img/alley.jpg': 'alley.jpg',
}


def b64(path):
    with open(path, 'rb') as fh:
        return base64.b64encode(fh.read()).decode('ascii')


def slide_body(n):
    """Return the <div class="slide ...">...</div> markup of slides/slide_NN.html."""
    with open(os.path.join(SLIDES, f'slide_{n:02d}.html'), encoding='utf-8') as fh:
        text = fh.read()
    start = text.index('<div class="slide')
    end = text.index('\n<script>', start)
    return text[start:end].rstrip('\n') + '\n'


def sync_templates():
    """Regenerate the template blocks in src/deck_0N.html from slides/."""
    files = sorted(glob.glob(os.path.join(SLIDES, 'slide_[0-9][0-9].html')))
    total = CHUNKS[-1][1]
    if len(files) != total or set(SLIDE_NAMES) != set(range(1, total + 1)):
        raise SystemExit(f'slides/ has {len(files)} slides, CHUNKS/SLIDE_NAMES expect {total}: update build.py')
    for i, (first, last) in enumerate(CHUNKS, start=1):
        path = os.path.join(SRC, f'deck_{i:02d}.html')
        with open(path, encoding='utf-8') as fh:
            text = fh.read()
        start = text.find('<!-- ============ SLIDE ')
        end = text.rfind('</template>\n')
        if start < 0 or end < 0:
            raise SystemExit(f'{path}: no template blocks found')
        end += len('</template>\n')
        blocks = [
            f'<!-- ============ SLIDE {n:02d} :: {SLIDE_NAMES[n]} ============ -->\n'
            f'<template id="t{n}">\n{slide_body(n)}</template>\n'
            for n in range(first, last + 1)
        ]
        new = text[:start] + '\n'.join(blocks) + text[end:]
        if new != text:
            with open(path, 'w', encoding='utf-8') as fh:
                fh.write(new)
            print('synced', os.path.relpath(path, BASE), f't{first}-t{last}')
    deck = ''.join(
        open(os.path.join(SRC, f'deck_{i:02d}.html'), encoding='utf-8').read()
        for i in range(1, 5)
    )
    m = re.search(r'const TOTAL = (\d+);', deck)
    if not m or int(m.group(1)) != total:
        raise SystemExit(f'src/deck_04.html: const TOTAL does not match {total} slides')


sync_templates()


html = ''.join(
    open(os.path.join(SRC, f'deck_{i:02d}.html'), encoding='utf-8').read()
    for i in range(1, 5)
)

# The stylesheet already contains the "data:font/woff2;base64," prefix.
for token, filename in FONT_MAP.items():
    html = html.replace(token, b64(os.path.join(FONTS, filename)))

for token, filename in IMG_MAP.items():
    html = html.replace(token, 'data:image/jpeg;base64,' + b64(os.path.join(IMGS, filename)))

for filename in OUTPUTS:
    output = os.path.join(BASE, filename)
    with open(output, 'w', encoding='utf-8') as fh:
        fh.write(html)
    print('written', output, f'{os.path.getsize(output) / 1024:.0f} KB')
