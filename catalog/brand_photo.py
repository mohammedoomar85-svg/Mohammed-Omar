"""Clean a supplier product photo and stamp the Fizz & Play logo.

Cuts off the bottom band where the supplier's watermark and slider dots sit,
pads the photo to a white square, and adds our logo in the bottom corner.

Usage: python3 catalog/brand_photo.py SRC OUT CUT_Y [PATCH_X0 PATCH_Y0]
  CUT_Y: first row to drop (everything below it is removed).
  PATCH_X0 PATCH_Y0: optional; for x >= PATCH_X0, rows PATCH_Y0..CUT_Y are
  replaced by row PATCH_Y0-1 (hides a watermark corner overlapping the product).
"""
import sys
from PIL import Image, ImageFilter

LOGO = 'brand/new/logo.png'
SIZE = 1600  # sharp on phones and big screens; the site shows it at most ~800px wide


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
    im = im.crop(bbox)
    # the product fills the top of the square; the bottom band stays free for our logo
    scale = min(SIZE * 0.92 / im.width, SIZE * 0.76 / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    sq = Image.new('RGB', (SIZE, SIZE), 'white')
    sq.paste(im, ((SIZE - im.width) // 2, int(SIZE * 0.03) + (int(SIZE * 0.76) - im.height) // 2))
    sq = sq.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    logo = Image.open(LOGO)
    logo.thumbnail((int(SIZE * 0.3), int(SIZE * 0.3)), Image.LANCZOS)
    sq.paste(logo, (SIZE - logo.width - 18, SIZE - logo.height - 14), logo)
    sq.save(out, quality=92)


if __name__ == '__main__':
    main()
