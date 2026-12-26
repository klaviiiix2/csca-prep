"""Draws the CSCA Prep mark (an open C around a filled answer bubble) as PNG and ICO files.

Run: python icons/make_icons.py
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).parent
GREEN, PAPER, SAND = (0, 122, 255), (255, 255, 255), (255, 214, 10)  # iOS blue, white, yellow


def mark(size, rounded=True):
    k = 8  # supersample, then shrink for smooth edges
    S = size * k
    u = S / 100
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=24 * u, fill=GREEN)
    else:
        d.rectangle([0, 0, S, S], fill=GREEN)  # iOS rounds the corners itself
    r, w, gap = 28 * u, 9 * u, 44
    c = 50 * u
    d.arc([c - r - w / 2, c - r - w / 2, c + r + w / 2, c + r + w / 2], start=gap, end=360 - gap, fill=PAPER, width=round(w))
    for a in (gap, -gap):  # round caps
        x, y = c + r * math.cos(math.radians(a)), c + r * math.sin(math.radians(a))
        d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=PAPER)
    d.ellipse([c - 10.5 * u, c - 10.5 * u, c + 10.5 * u, c + 10.5 * u], fill=SAND)
    return im.resize((size, size), Image.LANCZOS)


if __name__ == '__main__':
    mark(180, rounded=False).convert('RGB').save(HERE / 'icon-180.png')
    for n in (192, 512):
        mark(n, rounded=False).convert('RGB').save(HERE / f'icon-{n}.png')
    big = mark(256)
    big.save(HERE.parent / 'app.ico', sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
    big.save(HERE / 'icon-256.png')
    assert (HERE.parent / 'app.ico').stat().st_size > 1000
    print('icons written')
