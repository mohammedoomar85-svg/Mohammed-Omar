"""Remove the Toy Land watermark and the slider dots from a screenshot of a Toy Land product photo.

Finds the logo by template matching (it can be partly cut off at the bottom) and the row of
slider dots by colour, then fills both with OpenCV inpainting so a product behind them is kept.
Usage: python3 catalog/clean_toyland.py SRC OUT
Then stamp our logo with: python3 catalog/brand_photo.py OUT FINAL <height of OUT>
"""
import sys
import cv2
import numpy as np

TEMPLATE = 'catalog/toyland-mark.png'


def main():
    src, out = sys.argv[1], sys.argv[2]
    no_dots = '--no-dots' in sys.argv  # photos from the website have no slider dots
    img = cv2.imread(src)
    h, w = img.shape[:2]
    mask = np.zeros((h, w), np.uint8)

    # 1. the Toy Land mark: match the top part (cube + "TOY"), which is always visible
    # the mark is drawn at slightly different sizes on different product pages, so try a few scales
    base = cv2.imread(TEMPLATE)
    score, mx, my, tpl = -1, 0, 0, base
    for sc in (1.0, 0.95, 0.9, 0.85, 0.8, 0.75, 0.7):
        t = base if sc == 1.0 else cv2.resize(base, None, fx=sc, fy=sc, interpolation=cv2.INTER_AREA)
        th = min(t.shape[0], int(120 * sc))
        res = cv2.matchTemplate(img[h // 2:], t[:th], cv2.TM_CCOEFF_NORMED)
        _, sco, _, (x, y) = cv2.minMaxLoc(res)
        if sco > score:
            score, mx, my, tpl = sco, x, y, t
    my += h // 2
    if score > 0.5:
        tmask = (cv2.cvtColor(tpl, cv2.COLOR_BGR2GRAY) < 235).astype(np.uint8) * 255
        tmask = cv2.dilate(tmask, np.ones((7, 7), np.uint8))
        hh = min(tpl.shape[0], h - my)
        ww = min(tpl.shape[1], w - mx)
        mask[my:my + hh, mx:mx + ww] |= tmask[:hh, :ww]

    # 2. the slider dots: a row of small red and blue circles under the photo
    b, g, r = [img[..., i].astype(int) for i in range(3)]
    dot = ((r > 180) & (g < 110) & (b < 120)) | ((b > 150) & (r < 110) & (g > 110) & (g < 200))
    band = np.zeros_like(dot)
    band[int(h * 0.82):, int(w * 0.28):int(w * 0.72)] = True
    dot &= band
    rows = dot.sum(1)
    if rows.max() > 20 and not no_dots:
        y = int(rows.argmax())
        strip = np.zeros_like(dot)
        strip[max(0, y - 22):y + 22] = True
        dm = (dot & strip).astype(np.uint8) * 255
        mask |= cv2.dilate(dm, np.ones((9, 9), np.uint8))

    clean = cv2.inpaint(img, mask, 6, cv2.INPAINT_TELEA)
    if not no_dots:
        clean[:28] = 255  # screenshot edge: bits of the page above the photo
    cv2.imwrite(out, clean)
    print(out, 'logo score %.2f' % score, 'dots row', int(rows.argmax()) if rows.max() > 20 and not no_dots else None)


if __name__ == '__main__':
    main()
