"""After import_toyland.py: give imported toys clear names and their toy sections.

Usage: python3 catalog/apply_names.py SCRAPED.json NAMES.tsv
NAMES.tsv lines: index<TAB>Arabic name<TAB>English name (index = position in SCRAPED.json).
"""
import json, sys
SEC = {'ألعاب-التركيب': 'build', 'ألعاب-تعليميه': 'edu', 'بيوت-ومطابخ': 'pretend', 'تحكم-عن-بعد': 'rc',
       'ألعاب-الشحن': 'charge', 'المركبات-الكهربائية-والبنزين': 'charge', 'ألعاب-جماعية': 'group', 'بالونات': 'balloon'}
scraped = json.load(open(sys.argv[1]))
names = {}
for line in open(sys.argv[2], encoding='utf8'):
    i, ar, en = line.rstrip('\n').split('\t')
    names[scraped[int(i)]['url']] = (ar, en)
cat = json.load(open('catalog/products.json'))
n = 0
for p in cat:
    url = p.get('src', {}).get('url')
    if url in names:
        p['ar'], p['en'] = names[url]; p['src']['name'] = p['en']; n += 1
    if 'cats' in p:
        s = sorted(set(SEC[c] for c in p['cats'] if c in SEC))
        if s: p['s'] = s
json.dump(cat, open('catalog/products.json', 'w'), ensure_ascii=False, indent=0)
print('renamed', n, 'of', len(cat))
