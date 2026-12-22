"""Build the lemon brand marks from jeesun-logo-source.png.

The source is a black mark on white; alpha is taken from darkness so the
anti-aliased edges survive. Run from this folder:  python3 -I make_lemon.py
"""
from PIL import Image, ImageChops, ImageDraw
import os

os.chdir(os.path.dirname(os.path.abspath(__file__)))

LEMON_HI  = (255, 233, 138)   # #FFE98A
LEMON_LO  = (214, 176, 20)    # #D6B014
TILE_HI   = (32, 31, 18)      # #201F12
TILE_LO   = (10, 10, 6)       # #0A0A06

src   = Image.open('jeesun-logo-source.png').convert('RGB')
alpha = ImageChops.invert(src.convert('L'))
alpha = alpha.crop(alpha.getbbox())
w, h  = alpha.size

def gradient(size, c1, c2, diagonal=False, steps=256):
    """Small gradient, upscaled — avoids a per-pixel loop at full size."""
    small = Image.new('RGB', (steps, steps))
    px = small.load()
    for y in range(steps):
        for x in range(steps):
            t = ((x + y) / (2 * (steps - 1))) if diagonal else (y / (steps - 1))
            px[x, y] = tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))
    return small.resize(size, Image.LANCZOS)

# 1. transparent lemon mark
mark = gradient((w, h), LEMON_HI, LEMON_LO, diagonal=True)
mark = mark.convert('RGBA')
mark.putalpha(alpha)
mark.resize((600, int(600 * h / w)), Image.LANCZOS).save('jeesun-logo-lemon.png')

# 2. app icon: dark squircle tile with the lemon mark centred
S = 512
tile = Image.new('RGBA', (S, S), (0, 0, 0, 0))
mask = Image.new('L', (S, S), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * .22), fill=255)
tile.paste(gradient((S, S), TILE_HI, TILE_LO), (0, 0), mask)

box   = int(S * .66)
ratio = min(box / w, box / h)
lw, lh = int(w * ratio), int(h * ratio)
tile.alpha_composite(mark.resize((lw, lh), Image.LANCZOS), ((S - lw) // 2, (S - lh) // 2))
tile.save('jeesun-appicon-lemon.png')
tile.resize((128, 128), Image.LANCZOS).save('jeesun-favicon-lemon.png')

print('mark', (w, h), '->', [f for f in sorted(os.listdir('.')) if 'lemon' in f])
