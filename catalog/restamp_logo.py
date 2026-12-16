"""Swap the old Fizz & Play stamp (brand/new/logo.png, bottom-right of each photo) for the card logo.

brand_photo.py put the product in the top 79% of a square on one background colour and the logo
in the bottom-right corner. This covers that corner with the background colour and stamps the new
logo (black letters, coloured dots, yellow FIZZ & PLAY) in its place.

Usage: python3 catalog/restamp_logo.py OUT_DIR PHOTO...
"""
import os
import statistics
import sys
from PIL import Image

OLD = Image.open('brand/new/logo.png')
NEW = Image.open('brand/out/logo-ar-black.png').convert('RGBA')
NEW = NEW.crop(NEW.getbbox())
WHITE = Image.open('brand/out/logo-ar-white.png').convert('RGBA')
WHITE = WHITE.crop(WHITE.getbbox())


def restamp(path, out):
    im = Image.open(path).convert('RGB')
    S = im.width
    # old stamp box, exactly as brand_photo.py placed it
    ow = int(S * 0.3); oh = round(OLD.height * ow / OLD.width)
    if oh > ow: oh = ow; ow = round(OLD.width * oh / OLD.height)
    x0, y0 = S - ow - 18, S - oh - 14
    # background: the band left of the stamp, along the bottom rows
    px = im.load()
    samples = [px[x, y] for x in range(10, max(11, x0 - 10), 7) for y in range(S - 12, S - 2, 3)]
    bg = tuple(int(statistics.median(c[i] for c in samples)) for i in range(3))
    pad = 6
    im.paste(bg, (x0 - pad, y0 - pad, S, S))
    # new stamp: same width share, sat on the same corner
    L = WHITE if (0.299*bg[0] + 0.587*bg[1] + 0.114*bg[2]) < 120 else NEW
    nw = int(S * 0.25); nh = round(L.height * nw / L.width)
    logo = L.resize((nw, nh), Image.LANCZOS)
    im.paste(logo, (S - nw - 22, S - nh - 20), logo)
    im.save(out, quality=92)


if __name__ == '__main__':
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for p in sys.argv[2:]:
        restamp(p, os.path.join(out, os.path.basename(p)))
