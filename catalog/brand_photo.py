"""Clean a supplier product photo and stamp the Fizz & Play logo.

Cuts off the bottom band where the supplier's watermark and slider dots sit,
pads the photo to a white square, and adds our logo in the bottom corner.

Usage: python3 catalog/brand_photo.py SRC OUT CUT_Y [PATCH_X0 PATCH_Y0]
  CUT_Y: first row to drop (everything below it is removed).
  PATCH_X0 PATCH_Y0: optional; for x >= PATCH_X0, rows PATCH_Y0..CUT_Y are
  replaced by row PATCH_Y0-1 (hides a watermark corner overlapping the product).
"""
import os
import sys
from PIL import Image, ImageDraw, ImageFilter

LOGO = 'brand/out/logo-ar-black.png'          # card logo, black letters (light backgrounds)
LOGO_DARK = 'brand/out/logo-ar-white.png'  # white letters (dark backgrounds)
SIZE = int(os.environ.get('BRAND_SIZE', 1600))  # bulk imports use 1000 (the source size); sharp on phones and big screens; the site shows it at most ~800px wide


def main():
    src, out, cut = sys.argv[1], sys.argv[2], int(sys.argv[3])
    im = Image.open(src).convert('RGB')
    if len(sys.argv) > 5:
        x0, y0 = int(sys.argv[4]), int(sys.argv[5])
        px = im.load()
        for x in range(x0, im.width):
            for y in range(y0, cut):
                px[x, y] = px[x, y0 - 1]
    im = im.crop((0, 0, im.width - 20, cut))  # also drops a screenshot scrollbar on the right edge
    # trim surrounding white, then pad to a square with a margin
    bbox = Image.eval(im.convert('L'), lambda v: 255 if v < 235 else 0).getbbox()
    # keep a margin of the photo's own background around the toy, so the feathered edge never touches it
    m = max(12, min(bbox[2] - bbox[0], bbox[3] - bbox[1]) // 12)
    im = im.crop((max(0, bbox[0] - m), max(0, bbox[1] - m), min(im.width, bbox[2] + m), min(im.height, bbox[3] + m)))
    # the product fills the top of the square; the bottom band stays free for our logo
    scale = min(SIZE * 0.92 / im.width, SIZE * 0.76 / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    # fill around the photo with its own background colour, so no box edge shows
    px = [im.getpixel((x, y)) for x in (2, im.width - 3) for y in (2, im.height - 3)]
    bg = tuple(sorted(c[i] for c in px)[2] for i in range(3))
    sq = Image.new('RGB', (SIZE, SIZE), bg)
    # feather the photo's edges into the background (screenshots often have a soft grey gradient)
    edge = max(6, min(im.size) // 22)
    fm = Image.new('L', im.size, 255)
    d = ImageDraw.Draw(fm)
    for k in range(edge):
        d.rectangle((k, k, im.width - 1 - k, im.height - 1 - k), outline=int(255 * k / edge))
    sq.paste(im, ((SIZE - im.width) // 2, int(SIZE * 0.03) + (int(SIZE * 0.76) - im.height) // 2), fm)
    sq = sq.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    dark = (0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2]) < 120 if isinstance(bg, tuple) else False
    logo = Image.open(LOGO_DARK if dark else LOGO).convert('RGBA')
    logo = logo.crop(logo.getbbox())
    nw = int(SIZE * 0.25); nh = round(logo.height * nw / logo.width)
    logo = logo.resize((nw, nh), Image.LANCZOS)
    sq.paste(logo, (SIZE - nw - 22, SIZE - nh - 20), logo)
    sq.save(out, quality=int(os.environ.get('BRAND_Q', 92)))


if __name__ == '__main__':
    main()
