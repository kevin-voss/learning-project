#!/usr/bin/env python3
"""Rebuild praesentation.html from src/ + assets/ (portable, relative paths)."""
import base64
import os

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(BASE, 'src')
FONTS = os.path.join(BASE, 'assets', 'fonts')
IMGS = os.path.join(BASE, 'assets', 'img')
OUT = os.path.join(BASE, 'praesentation.html')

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


html = ''.join(
    open(os.path.join(SRC, f'deck_{i:02d}.html'), encoding='utf-8').read()
    for i in range(1, 5)
)

# The stylesheet already contains the "data:font/woff2;base64," prefix.
for token, filename in FONT_MAP.items():
    html = html.replace(token, b64(os.path.join(FONTS, filename)))

for token, filename in IMG_MAP.items():
    html = html.replace(token, 'data:image/jpeg;base64,' + b64(os.path.join(IMGS, filename)))

with open(OUT, 'w', encoding='utf-8') as fh:
    fh.write(html)

print('written', OUT, f'{os.path.getsize(OUT) / 1024:.0f} KB')
