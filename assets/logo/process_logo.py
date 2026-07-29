from PIL import Image, ImageChops, ImageDraw
import os

D = '/Users/gopalakrishnan/jeesun-website/assets/logo'
os.chdir(D)

# source is a PNG saved with .svg extension
base = Image.open('jeesun-logo.svg').convert('RGB')
base.save('jeesun-logo-source.png')  # keep an honest copy

# alpha from darkness: black -> opaque, white -> transparent (keeps anti-aliasing)
L = base.convert('L')
alpha = ImageChops.invert(L)

# trim to content
bbox = alpha.getbbox()
alpha = alpha.crop(bbox)
w, h = alpha.size
print('trimmed logo size:', w, h)

def colored(rgb, name):
    img = Image.new('RGBA', (w, h), rgb + (255,))
    img.putalpha(alpha)
    img.save(name)
    return img

black = colored((17, 20, 28), 'jeesun-logo.png')       # near-black (charcoal) transparent
white = colored((255, 255, 255), 'jeesun-logo-white.png')
blue  = colored((21, 94, 239), 'jeesun-logo-blue.png')

# ---- app icon tile: royal-blue gradient squircle + white mark ----
S = 512
top, bot = (30, 107, 245), (10, 42, 107)
grad = Image.new('RGB', (S, S))
px = grad.load()
for y in range(S):
    t = y / (S - 1)
    c = tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3))
    for x in range(S):
        px[x, y] = c

radius = int(S * 0.22)
mask = Image.new('L', (S, S), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=radius, fill=255)

tile = Image.new('RGBA', (S, S), (0, 0, 0, 0))
tile.paste(grad, (0, 0), mask)

# white mark centered, ~66% box
maxbox = int(S * 0.66)
ratio = min(maxbox / w, maxbox / h)
lw, lh = int(w * ratio), int(h * ratio)
logo = white.resize((lw, lh), Image.LANCZOS)
tile.alpha_composite(logo, ((S - lw) // 2, (S - lh) // 2))
tile.save('jeesun-appicon.png')
tile.resize((128, 128), Image.LANCZOS).save('jeesun-favicon.png')

print('done:', sorted(f for f in os.listdir('.') if f.startswith('jeesun-logo') or f.startswith('jeesun-app') or f.startswith('jeesun-fav')))
