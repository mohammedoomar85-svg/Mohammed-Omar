"""Import toys scraped from toylandkw.com into catalog/products.json.

Input: a JSON list made by the scraper (name, description, price, image URLs, Toy Land sections).
For each toy not already in the catalog: download every photo, remove the Toy Land mark,
stamp our logo, and add the toy at Toy Land's price in the matching sections.
Nursery sections are never imported.

Usage (from the repo root): python3 catalog/import_toyland.py SCRAPED.json WORKDIR
"""
import json, os, re, subprocess, sys, concurrent.futures as cf

NURSERY = {'أطفال-ورضع', 'مستلزمات-مدارس-وحضانات'}
BOYS = {'ألعاب-الأولاد', 'تحكم-عن-بعد'}
GIRLS = {'ألعاب-البنات'}
OUT_KIND = {'ألعاب-الحدائق': 'garden', 'المركبات-الكهربائية-والبنزين': 'ride', 'درجات-هوائية-وسكوترات': 'bike'}
AR_DIG = str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789')
ENV = dict(os.environ, BRAND_SIZE='1000', BRAND_Q='84')


def norm(s):
    return re.sub(r'[^a-z0-9]', '', (s or '').lower())


def age(desc):
    d = (desc or '').translate(AR_DIG)
    m = re.search(r'من\s*(\d+)\s*(?:إلى|الى|-|حتى)\s*(\d+)\s*سن', d)
    if m: return '%s-%s' % m.groups()
    m = re.search(r'(\d+)\s*\+|\+\s*(\d+)|من\s*عمر\s*(\d+)|(\d+)\s*سنوات?\s*(?:فما|وما)\s*فوق', d)
    if m: return next(x for x in m.groups() if x) + '+'
    return None


def photos(pid, urls, work):
    done = 0
    for k, u in enumerate(urls, 1):
        raw = os.path.join(work, 'raw', '%s-%d.jpg' % (pid, k))
        if not os.path.exists(raw):
            subprocess.run(['curl', '-sL', '-A', 'Mozilla/5.0', '--max-time', '60', '-o', raw, u])
        tmp = os.path.join(work, 'clean', '%s-%d.png' % (pid, k))
        out = 'catalog/photos/%s%s.jpg' % (pid, '' if done == 0 else '-%d' % (done + 1))
        try:
            subprocess.run([sys.executable, 'catalog/clean_toyland.py', raw, tmp, '--no-dots'], check=True, capture_output=True)
            h = subprocess.run([sys.executable, '-c', 'import sys; from PIL import Image; print(Image.open(sys.argv[1]).height)', tmp],
                               capture_output=True, text=True, check=True).stdout.strip()
            subprocess.run([sys.executable, 'catalog/brand_photo.py', tmp, out, h], check=True, capture_output=True, env=ENV)
            done += 1
        except subprocess.CalledProcessError as e:
            print('photo failed', pid, u, e.stderr[-200:] if e.stderr else '', flush=True)
    return done


def main():
    scraped, work = json.load(open(sys.argv[1])), sys.argv[2]
    for d in ('raw', 'clean'): os.makedirs(os.path.join(work, d), exist_ok=True)
    cat = json.load(open('catalog/products.json'))
    have = set()  # matching is done before this script (see the skip list)
    _unused = {norm(p.get('src', {}).get('name')) for p in cat} | {norm(p['en']) for p in cat}
    have_ar = set()
    new = []
    for s in scraped:
        if NURSERY & set(s['cats']) or not s['ar'] or not s['price'] or not s['imgs']:
            continue
        if norm(s['en']) in have or s['ar'] in have_ar:
            print('already on site:', s['ar'], '/', s['en']); continue
        cs = set(s['cats'])
        g = ('b' if cs & BOYS else '') + ('g' if cs & GIRLS else '')
        if not g: g = 'bg'
        p = {'id': 'tl-' + (re.sub(r'[^A-Za-z0-9]', '', s['code'] or '') or str(abs(hash(s['url'])))[:8]),
             'cost': None, 'fixed': True, 'price': float(s['price'][0]), 'rsp': float(s['price'][0]),
             'ar': s['ar'], 'en': s['en'] or s['ar'], 'src': {'t': 'toyland', 'name': s['en'] or s['ar'], 'url': s['url']},
             'g': g, 'cats': s['cats'], 'imgs': s['imgs']}
        kinds = [OUT_KIND[c] for c in s['cats'] if c in OUT_KIND]
        if kinds:
            p['o'] = True
            k = kinds[0]
            if k == 'bike' and 'سكوت' in s['ar']: k = 'scooter'
            p['k'] = k
        a = age(s['desc'])
        if a: p['age'] = a
        if p['price'] == int(p['price']): p['price'] = p['rsp'] = int(p['price'])
        new.append(p)
    ids = set(p['id'] for p in cat)
    for p in new:  # keep ids unique
        base, i = p['id'], 2
        while p['id'] in ids: p['id'] = '%s-%d' % (base, i); i += 1
        ids.add(p['id'])
    print('importing', len(new), 'toys,', sum(len(p['imgs']) for p in new), 'photos', flush=True)
    with cf.ThreadPoolExecutor(6) as ex:
        counts = list(ex.map(lambda p: photos(p['id'], p['imgs'], work), new))
    for p, n in zip(new, counts):
        del p['imgs']
        if n > 1: p['n'] = n
        if n: cat.append(p)
        else: print('no usable photo, skipped', p['ar'])
    json.dump(cat, open('catalog/products.json', 'w'), ensure_ascii=False, indent=0)
    print('catalog now', len(cat))


if __name__ == '__main__':
    main()
