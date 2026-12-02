# Extract product photos: Osama Toy Land PDFs (crop the picture cell of a numbered row) and OSE xlsx (anchored images).
import sys, io, glob, json
import pdfplumber, openpyxl
from PIL import Image, ImageChops
UP = '/root/.claude/uploads/385e40ef-e1e0-551f-8b7f-cf8313d9f4a1/'
OUT = '/home/user/Mohammed-Omar/landing/shop/p/'

def trim(im):
    im = im.convert('RGB')
    bg = Image.new('RGB', im.size, (255, 255, 255))
    diff = ImageChops.difference(im, bg).convert('L').point(lambda v: 255 if v > 18 else 0)
    box = diff.getbbox()
    return im.crop(box) if box else im

def square(im, size=600):
    im = trim(im); w, h = im.size; s = max(w, h)
    canvas = Image.new('RGB', (s + s // 10, s + s // 10), (255, 255, 255))
    canvas.paste(im, ((canvas.width - w) // 2, (canvas.height - h) // 2))
    return canvas.resize((size, size), Image.LANCZOS)

def pdf_rows(prefix):
    path = glob.glob(UP + prefix + '*.pdf')[0]
    rows = {}
    with pdfplumber.open(path) as pdf:
        for pi, pg in enumerate(pdf.pages):
            nums = [w for w in pg.extract_words() if w['x0'] < 75 and w['text'].isdigit()]
            nums.sort(key=lambda w: w['top'])
            if not pg.images: continue
            x0 = min(i['x0'] for i in pg.images) - 4; x1 = max(i['x1'] for i in pg.images) + 4
            for k, w in enumerate(nums):
                y = (w['top'] + w['bottom']) / 2
                prev = (nums[k - 1]['top'] + nums[k - 1]['bottom']) / 2 if k else None
                nxt = (nums[k + 1]['top'] + nums[k + 1]['bottom']) / 2 if k + 1 < len(nums) else None
                top = (prev + y) / 2 if prev is not None else max(70, y - 60)
                bot = (nxt + y) / 2 if nxt is not None else min(pg.height - 10, y + 60)
                # the picture whose centre lies in this band
                cands = [i for i in pg.images if top <= (i['top'] + i['bottom']) / 2 <= bot]
                if not cands: continue
                bx0 = min(i['x0'] for i in cands); bx1 = max(i['x1'] for i in cands)
                bt = max(top, min(i['top'] for i in cands)); bb = min(bot, max(i['bottom'] for i in cands))
                rows[int(w['text'])] = (pi, bt + 1.5, bb - 1.5, bx0 + 1.5, bx1 - 1.5)
        return path, rows

def save_pdf_item(prefix, num, name):
    path, rows = pdf_rows(prefix)
    if num not in rows: print('MISSING', prefix, num); return False
    pi, top, bot, x0, x1 = rows[num]
    with pdfplumber.open(path) as pdf:
        pg = pdf.pages[pi]
        im = pg.crop((x0, top, x1, bot)).to_image(resolution=200).original
    square(im).save(OUT + name + '.jpg', quality=84); return True

_wb = {}
def save_xlsx_item(prefix, sheet_row, name):
    path = glob.glob(UP + prefix + '*.xlsx')[0]
    if path not in _wb: _wb[path] = openpyxl.load_workbook(path)
    ws = _wb[path].worksheets[0]
    imgs = [i for i in ws._images if i.anchor._from.row + 1 == sheet_row]
    if not imgs:
        imgs = [i for i in ws._images if abs(i.anchor._from.row + 1 - sheet_row) <= 0]
    if not imgs: print('NOIMG', prefix, sheet_row); return False
    datas = []
    for i in imgs:
        try: datas.append(i._data())
        except Exception: pass
    if not datas: print('NODATA', prefix, sheet_row); return False
    im = Image.open(io.BytesIO(max(datas, key=len)))
    square(im).save(OUT + name + '.jpg', quality=84); return True

if __name__ == '__main__':
    items = json.load(open(sys.argv[1]))
    ok = 0
    for it in items:
        s = it['src']
        r = save_pdf_item(s['f'], s['n'], it['id']) if s['t'] == 'pdf' else save_xlsx_item(s['f'], s['r'], it['id'])
        ok += bool(r)
    print('saved', ok, 'of', len(items))
