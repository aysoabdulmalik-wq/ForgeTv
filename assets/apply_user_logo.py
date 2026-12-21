# -*- coding: utf-8 -*-
"""Adopt the logo supplied by the user everywhere in Forge.

Source: assets/Forge-User-Icon.png (transparent PNG, 1254x1254).
Outputs the web branding files, the Windows icon and the promo banner.
All accent colours are sampled from the supplied image (electric blue + violet).
"""
import os

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
BRANDING = os.path.join(ROOT, 'web', 'branding')
SOURCE = os.path.join(HERE, 'Forge-User-Icon.png')
os.makedirs(BRANDING, exist_ok=True)

BLUE = (48, 80, 240)
VIOLET = (160, 48, 240)
BG1 = (6, 7, 14)
BG2 = (16, 18, 32)


def font(name, size):
    for candidate in (name, 'segoeuib.ttf', 'arialbd.ttf', 'segoeui.ttf'):
        path = os.path.join(r'C:\Windows\Fonts', candidate)
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def gradient(size, top, bottom, diagonal=False):
    w, h = size
    image = Image.new('RGB', size)
    px = image.load()
    for y in range(h):
        for x in range(w):
            t = y / max(1, h - 1)
            if diagonal:
                t = t * 0.72 + (x / max(1, w - 1)) * 0.28
            px[x, y] = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
    return image


def logo(size):
    src = Image.open(SOURCE).convert('RGBA')
    return src.resize((size, size), Image.Resampling.LANCZOS)


def make_icon():
    icon = logo(512)
    icon.save(os.path.join(HERE, 'Forge-Icon.png'), 'PNG', optimize=True)
    icon.save(os.path.join(BRANDING, 'Forge-Icon.png'), 'PNG', optimize=True)

    ico = logo(256)
    ico.save(os.path.join(HERE, 'Forge.ico'), format='ICO', sizes=[
        (16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])

    # One image used for every brand slot: sidebar mark, hero lockup, poster fallback.
    for folder in (HERE, BRANDING):
        logo(512).save(os.path.join(folder, 'Forge-Logo.png'), 'PNG', optimize=True)
        logo(512).save(os.path.join(folder, 'Forge-Logo-Mark.png'), 'PNG', optimize=True)


def make_banner():
    w, h = 1600, 900
    image = gradient((w, h), BG1, BG2, diagonal=True).convert('RGBA')

    glow = Image.new('RGBA', image.size, (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((40, 90, 780, 830), fill=BLUE + (55,))
    gd.ellipse((760, 30, 1560, 730), fill=VIOLET + (42,))
    image.alpha_composite(glow.filter(ImageFilter.GaussianBlur(135)))

    # poster wall on the right, tinted with the logo's blue/violet palette
    d = ImageDraw.Draw(image)
    cards = [
        ((18, 34, 92), BLUE), ((54, 24, 92), VIOLET),
        ((12, 52, 104), (40, 140, 230)), ((40, 28, 88), (120, 70, 220)),
        ((20, 40, 80), (70, 110, 240)), ((58, 26, 84), (170, 60, 230)),
        ((14, 60, 100), (30, 170, 220)), ((34, 30, 76), (100, 80, 230)),
        ((22, 44, 96), (60, 120, 250)),
    ]
    pw, ph, gap = 186, 268, 18
    for i, (c1, c2) in enumerate(cards):
        col, row = i % 3, i // 3
        x, y = 880 + col * (pw + gap), 150 + row * (ph + gap)
        card = gradient((pw, ph), c1, c2, diagonal=True).convert('RGBA')
        mask = Image.new('L', (pw, ph), 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, pw - 1, ph - 1), radius=16, fill=255)
        card.putalpha(mask)
        image.alpha_composite(card, (x, y))
        cd = ImageDraw.Draw(image)
        cd.rounded_rectangle((x, y, x + pw - 1, y + ph - 1), radius=16,
                             outline=(255, 255, 255, 38), width=2)
        cd.ellipse((x + pw // 2 - 26, y + ph // 2 - 26, x + pw // 2 + 26, y + ph // 2 + 26),
                   outline=(255, 255, 255, 90), width=2)
        cd.polygon([(x + pw // 2 - 7, y + ph // 2 - 13),
                    (x + pw // 2 - 7, y + ph // 2 + 13),
                    (x + pw // 2 + 14, y + ph // 2)], fill=(255, 255, 255, 200))
        cd.rounded_rectangle((x + 18, y + ph - 48, x + pw - 18, y + ph - 38),
                             radius=5, fill=(255, 255, 255, 65))

    mark = logo(440)
    image.alpha_composite(mark, (120, 180))

    d = ImageDraw.Draw(image)
    d.text((132, 690), 'XTREAM  •  MEDIA  •  DESKTOP',
           font=font('segoeui.ttf', 34), fill=(168, 182, 220, 255))
    d.line((124, 768, 700, 768), fill=BLUE + (200,), width=4)
    out = os.path.join(HERE, 'Forge-Banner.png')
    image.convert('RGB').save(out, 'PNG', optimize=True)
    image.convert('RGB').save(os.path.join(BRANDING, 'Forge-Banner.png'), 'PNG', optimize=True)


if __name__ == '__main__':
    make_icon()
    make_banner()
    print('logo applied from', SOURCE)
