#!/usr/bin/env python3
# Draws the Mesa Nights Poker PWA icons (desert sunset + poker chip emblem, original art, no third-party marks).
# Usage: python3 scripts/make-icons.py   -> public/icons/icon-192.png, public/icons/icon-512.png
import math, os
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'public', 'icons')
os.makedirs(OUT, exist_ok=True)

def lerp(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))

def draw(size):
    S = size * 4  # supersample
    img = Image.new('RGB', (S, S), (28, 15, 28))
    d = ImageDraw.Draw(img)
    # sunset sky gradient: deep plum -> magenta -> orange -> gold at the horizon
    stops = [(0.0, (24, 12, 34)), (0.38, (92, 32, 78)), (0.62, (206, 84, 70)), (0.78, (244, 150, 72)), (1.0, (250, 196, 110))]
    for y in range(S):
        t = y / (S - 1)
        for i in range(len(stops) - 1):
            t0, c0 = stops[i]; t1, c1 = stops[i + 1]
            if t0 <= t <= t1:
                d.line([(0, y), (S, y)], fill=lerp(c0, c1, (t - t0) / (t1 - t0)))
                break
    # sun low on the horizon
    cx, cy, r = S * 0.5, S * 0.60, S * 0.20
    glow = Image.new('RGB', (S, S), (0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([cx - r * 1.7, cy - r * 1.7, cx + r * 1.7, cy + r * 1.7], fill=(255, 170, 80))
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.05))
    img = Image.blend(img, Image.composite(glow, img, glow.convert('L').point(lambda v: min(255, v * 2))), 0.35)
    d = ImageDraw.Draw(img)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 226, 150))
    # mesa silhouettes
    horizon = S * 0.70
    mesa = (46, 20, 40)
    d.polygon([(0, horizon), (0, S * 0.60), (S * 0.16, S * 0.585), (S * 0.30, S * 0.60), (S * 0.34, horizon)], fill=mesa)
    d.polygon([(S * 0.66, horizon), (S * 0.70, S * 0.615), (S * 0.86, S * 0.60), (S, S * 0.625), (S, horizon)], fill=mesa)
    d.rectangle([0, horizon, S, S], fill=(34, 15, 30))
    d.polygon([(0, S * 0.80), (S * 0.5, S * 0.74), (S, S * 0.82), (S, S), (0, S)], fill=(26, 11, 24))
    # poker chip emblem in the foreground (kept inside the maskable safe zone: central 80%)
    ccx, ccy, cr = S * 0.5, S * 0.60, S * 0.265
    d.ellipse([ccx - cr * 1.06, ccy - cr * 1.06 + S * 0.012, ccx + cr * 1.06, ccy + cr * 1.06 + S * 0.012], fill=(18, 8, 18))
    d.ellipse([ccx - cr, ccy - cr, ccx + cr, ccy + cr], fill=(250, 244, 232))
    # six edge spots
    for k in range(6):
        a0 = k * 60 + 12
        d.pieslice([ccx - cr, ccy - cr, ccx + cr, ccy + cr], a0, a0 + 36, fill=(176, 44, 52))
    inner = cr * 0.74
    d.ellipse([ccx - inner, ccy - inner, ccx + inner, ccy + inner], fill=(250, 244, 232))
    ring = cr * 0.66
    d.ellipse([ccx - ring, ccy - ring, ccx + ring, ccy + ring], outline=(214, 160, 70), width=int(S * 0.012))
    face = cr * 0.58
    # chip face: teal disc with a small gold sun setting behind a mesa silhouette
    d.ellipse([ccx - face, ccy - face, ccx + face, ccy + face], fill=(24, 62, 66))
    sr = face * 0.46
    scy = ccy + face * 0.12
    d.ellipse([ccx - sr, scy - sr, ccx + sr, scy + sr], fill=(255, 206, 110))
    # clip the mesa to the disc by drawing on a mask
    layer = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.polygon([(ccx - face, scy + face * 0.10), (ccx - face * 0.62, scy - face * 0.06), (ccx - face * 0.30, scy + face * 0.02),
                (ccx - face * 0.05, scy + face * 0.16), (ccx + face * 0.28, scy + face * 0.0), (ccx + face * 0.66, scy - face * 0.04),
                (ccx + face, scy + face * 0.12), (ccx + face, ccy + face), (ccx - face, ccy + face)], fill=(14, 34, 38, 255))
    mask = Image.new('L', (S, S), 0)
    ImageDraw.Draw(mask).ellipse([ccx - face, ccy - face, ccx + face, ccy + face], fill=255)
    img.paste(layer, (0, 0), Image.composite(layer.split()[3], Image.new('L', (S, S), 0), mask))
    d = ImageDraw.Draw(img)
    img = img.resize((size, size), Image.LANCZOS)
    return img

for s in (192, 512):
    draw(s).save(os.path.join(OUT, f'icon-{s}.png'), optimize=True)
    print('wrote', os.path.join(OUT, f'icon-{s}.png'))
