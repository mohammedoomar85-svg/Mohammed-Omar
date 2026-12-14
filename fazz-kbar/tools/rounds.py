#!/usr/bin/env python3
"""Question bank for the games, split into 10 rounds.

  python3 tools/rounds.py init     # one time: old data + new_a/new_b -> tools/bank.json
  python3 tools/rounds.py add-fiaat # one time: add the categories board (new_c.py)
  python3 tools/rounds.py js       # bank.json -> site/play/<game>/rounds-data.js
  python3 tools/rounds.py xlsx     # bank.json -> tools/questions.xlsx (to edit)
  python3 tools/rounds.py import F # edited xlsx F -> bank.json, then run js

bank.json is the source of truth. Every row has a round number "r" (1-10).
"""
import json, os, random, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PLAY = os.path.join(ROOT, 'site', 'play')
BANK = os.path.join(HERE, 'bank.json')
XLSX = os.path.join(HERE, 'questions.xlsx')
R = 10
SEP = '، '

OLD_FILES = {
    'sullam': ('sullam/questions.js', 'SULLAM_Q'), 'huroof': ('huroof/questions.js', 'HUROOF_Q'),
    'sibaq': ('sibaq/items.js', 'SIBAQ'), 'ashara': ('ashara/lists.js', 'ASHARA'),
    'laeb': ('laeb/players.js', 'LAEB'), 'maaroof': ('maaroof/prompts.js', 'MAAROOF'),
    'rattib': ('rattib/items.js', 'RATTIB'), 'tamtheel': ('tamtheel/cards.js', 'TAMTHEEL'),
}


def load_old():
    js = 'global.window={};' + ''.join('require(%s);' % json.dumps(os.path.join(PLAY, f)) for f, _ in OLD_FILES.values())
    js += 'process.stdout.write(JSON.stringify({%s}))' % ','.join('%s:window.%s' % (g, v) for g, (_, v) in OLD_FILES.items())
    return json.loads(subprocess.check_output(['node', '-e', js]))


def deal(items, per_round, rnd):
    """Shuffle and give each round per_round items (round 1 first)."""
    items = list(items)
    rnd.shuffle(items)
    assert len(items) == per_round * R, (len(items), per_round)
    return [(i // per_round + 1, x) for i, x in enumerate(items)]


def init():
    sys.path.insert(0, HERE)
    import new_a, new_b
    old, rnd, bank = load_old(), random.Random(2026), {}

    rows = []
    for tier, add in (('easy', new_a.SULLAM_NEW['easy']), ('medium', new_a.SULLAM_NEW['medium']), ('hard', new_a.SULLAM_NEW['hard'])):
        for r, x in deal(old['sullam'][tier] + add, 5, rnd):
            rows.append({'r': r, 'tier': tier, 'q': x[0], 'right': x[1], 'wrong': x[2:5]})
    bank['sullam'] = rows

    rows = []
    for letter, lst in old['huroof'].items():
        for r, x in deal(lst + new_a.HUROOF_NEW[letter], 1, rnd):
            rows.append({'r': r, 'letter': letter, 'q': x[0], 'a': x[1]})
    bank['huroof'] = rows

    # sibaq: each category is cut into slices; every round gets 4 different categories.
    cats = []
    for c in old['sibaq']:
        cats.append({'name': c['name'], 'big': bool(c.get('big')), 'items': c['items'] + new_b.SIBAQ_ADD.get(c['name'], [])})
    for c in new_b.SIBAQ_NEWCATS:
        cats.append({'name': c['name'], 'big': bool(c.get('big')), 'items': c['items']})
    slices = []
    for c in cats:
        items = list(c['items']); rnd.shuffle(items)
        k = 3 if len(items) <= 30 else 5
        if c['name'] == 'عملات': k = 4
        for s in range(k):
            slices.append((c, items[s * len(items) // k:(s + 1) * len(items) // k]))
    assert len(slices) == 4 * R, len(slices)
    rows = []
    for j, (c, items) in enumerate(slices):
        for x in items:
            rows.append({'r': j % R + 1, 'cat': c['name'], 'big': c['big'], 'p': x[0], 'a': x[1]})
    bank['sibaq'] = rows

    bank['ashara'] = [{'r': r, 't': x['t'], 'a': x['a']} for r, x in deal(old['ashara'] + new_b.ASHARA_NEW, 3, rnd)]
    bank['laeb'] = [{'r': r, 'n': x['n'], 'c': x['c']} for r, x in deal(old['laeb'] + new_b.LAEB_NEW, 6, rnd)]
    bank['maaroof'] = [{'r': r, 'p': x[0], 'a': x[1]} for r, x in deal(old['maaroof'] + new_b.MAAROOF_NEW, 5, rnd)]
    bank['rattib'] = [{'r': r, 'q': x[0], 'a': x[1]} for r, x in deal(old['rattib'] + new_b.RATTIB_NEW, 6, rnd)]

    rows = []
    for cat, lst in old['tamtheel']['act'].items():
        for r, w in deal(lst, 2, rnd):
            rows.append({'r': r, 'kind': 'act', 'cat': cat, 'w': w, 'ban': []})
    for r, x in deal(old['tamtheel']['say'], 10, rnd):
        rows.append({'r': r, 'kind': 'say', 'cat': '', 'w': x[0], 'ban': x[1]})
    bank['tamtheel'] = rows
    save(bank)


def add_fiaat():
    """Add the categories board game (new_c.py) to bank.json; other games are left as they are."""
    sys.path.insert(0, HERE)
    import new_c
    bank, rnd, rows = load(), random.Random(2027), []
    for cat, tiers in new_c.FIAAT_NEW.items():
        for pts, lst in tiers.items():
            for r, x in deal(lst, 1, rnd):
                rows.append({'r': r, 'cat': cat, 'pts': pts, 'q': x[0], 'a': x[1]})
    bank['fiaat'] = rows
    save(bank)


def save(bank):
    for g in bank:
        bank[g].sort(key=lambda x: x['r'])
    with open(BANK, 'w', encoding='utf8') as f:
        json.dump(bank, f, ensure_ascii=False, indent=0)


def load():
    with open(BANK, encoding='utf8') as f:
        return json.load(f)


def by_round(rows):
    out = [[] for _ in range(R)]
    for x in rows:
        out[x['r'] - 1].append(x)
    return out


def build_js():
    b = load()
    data = {
        'sullam': ('SULLAM_Q_ROUNDS', [{t: [[x['q'], x['right']] + x['wrong'] for x in rr if x['tier'] == t] for t in ('easy', 'medium', 'hard')} for rr in by_round(b['sullam'])]),
        'huroof': ('HUROOF_Q_ROUNDS', [{x['letter']: [[x['q'], x['a']]] for x in rr} for rr in by_round(b['huroof'])]),
        'ashara': ('ASHARA_ROUNDS', [[{'t': x['t'], 'a': x['a']} for x in rr] for rr in by_round(b['ashara'])]),
        'laeb': ('LAEB_ROUNDS', [[{'n': x['n'], 'c': x['c']} for x in rr] for rr in by_round(b['laeb'])]),
        'maaroof': ('MAAROOF_ROUNDS', [[[x['p'], x['a']] for x in rr] for rr in by_round(b['maaroof'])]),
        'rattib': ('RATTIB_ROUNDS', [[[x['q'], x['a']] for x in rr] for rr in by_round(b['rattib'])]),
    }
    sib = []
    for rr in by_round(b['sibaq']):
        cats = {}
        for x in rr:
            c = cats.setdefault(x['cat'], {'name': x['cat'], 'items': []})
            if x['big']: c['big'] = True
            c['items'].append([x['p'], x['a']])
        sib.append(list(cats.values()))
    data['sibaq'] = ('SIBAQ_ROUNDS', sib)
    tam = []
    for rr in by_round(b['tamtheel']):
        act = {}
        for x in rr:
            if x['kind'] == 'act': act.setdefault(x['cat'], []).append(x['w'])
        tam.append({'act': act, 'say': [[x['w'], x['ban']] for x in rr if x['kind'] == 'say']})
    data['tamtheel'] = ('TAMTHEEL_ROUNDS', tam)
    fi = []
    for rr in by_round(b.get('fiaat', [])):
        cats = {}
        for x in rr:
            cats.setdefault(x['cat'], []).append([x['pts'], x['q'], x['a']])
        fi.append([{'name': k, 'q': sorted(v, key=lambda y: y[0])} for k, v in cats.items()])
    data['fiaat'] = ('FIAAT_ROUNDS', fi)
    for g, (var, rounds) in data.items():
        path = os.path.join(PLAY, g, 'rounds-data.js')
        with open(path, 'w', encoding='utf8') as f:
            f.write('// Generated by tools/rounds.py from tools/bank.json. Edit the bank (or the Excel file), not this file.\n')
            f.write('// 10 rounds; each round has its own questions.\n')
            f.write('window.%s = [\n' % var)
            for i, rd in enumerate(rounds):
                f.write('  /* %d */ %s,\n' % (i + 1, json.dumps(rd, ensure_ascii=False)))
            f.write('];\n')
        print(path, [len(x) if isinstance(x, list) else sum(len(v) for v in x.values()) for x in rounds])


# ---------- Excel ----------
SHEETS = [
    # sheet name, game, columns (header, getter, setter)
    ('سؤال المليون', 'sullam', ['المستوى', 'السؤال', 'الجواب الصح', 'خطأ 1', 'خطأ 2', 'خطأ 3']),
    ('حروف الديرة', 'huroof', ['الحرف', 'السؤال', 'الجواب']),
    ('سباق الساعة', 'sibaq', ['الفئة', 'السؤال / الإيموجي', 'الجواب']),
    ('العشرة الكبار', 'ashara', ['القائمة', 'الأجوبة (بينها ، )']),
    ('مين اللاعب', 'laeb', ['اللاعب', 'الأندية بالترتيب (بينها ، )']),
    ('لا تقول المعروف', 'maaroof', ['الموضوع', 'الأجوبة المعروفة (بينها ، )']),
    ('رتبها صح', 'rattib', ['السؤال', 'الترتيب الصح (بينها ، )']),
    ('مثلها وقولها', 'tamtheel', ['النوع', 'الفئة', 'الكلمة', 'الكلمات الممنوعة (بينها ، )']),
    ('لوحة الفئات', 'fiaat', ['الفئة', 'النقاط', 'السؤال', 'الجواب']),
]
TIER = {'easy': 'سهل', 'medium': 'متوسط', 'hard': 'صعب'}
KIND = {'act': 'تمثيل', 'say': 'شرح'}


def to_cells(g, x):
    if g == 'sullam': return [TIER[x['tier']], x['q'], x['right']] + x['wrong']
    if g == 'huroof': return [x['letter'], x['q'], x['a']]
    if g == 'sibaq': return [x['cat'], x['p'], x['a']]
    if g == 'ashara': return [x['t'], SEP.join(x['a'])]
    if g == 'laeb': return [x['n'], SEP.join(x['c'])]
    if g == 'maaroof': return [x['p'], SEP.join(x['a'])]
    if g == 'rattib': return [x['q'], SEP.join(x['a'])]
    if g == 'tamtheel': return [KIND[x['kind']], x['cat'], x['w'], SEP.join(x['ban'])]
    if g == 'fiaat': return [x['cat'], x['pts'], x['q'], x['a']]


def split(s):
    return [p.strip() for p in re.split(r'[،,]', str(s or '')) if p.strip()]


def from_cells(g, r, c, big_cats):
    s = lambda v: str(v).strip() if v is not None else ''
    if g == 'sullam': return {'r': r, 'tier': {v: k for k, v in TIER.items()}[s(c[0])], 'q': s(c[1]), 'right': s(c[2]), 'wrong': [s(c[3]), s(c[4]), s(c[5])]}
    if g == 'huroof': return {'r': r, 'letter': s(c[0]), 'q': s(c[1]), 'a': s(c[2])}
    if g == 'sibaq': return {'r': r, 'cat': s(c[0]), 'big': s(c[0]) in big_cats, 'p': s(c[1]), 'a': s(c[2])}
    if g == 'ashara': return {'r': r, 't': s(c[0]), 'a': split(c[1])}
    if g == 'laeb': return {'r': r, 'n': s(c[0]), 'c': split(c[1])}
    if g == 'maaroof': return {'r': r, 'p': s(c[0]), 'a': split(c[1])}
    if g == 'rattib': return {'r': r, 'q': s(c[0]), 'a': split(c[1])}
    if g == 'fiaat': return {'r': r, 'cat': s(c[0]), 'pts': int(c[1]), 'q': s(c[2]), 'a': s(c[3])}
    if g == 'tamtheel': return {'r': r, 'kind': {v: k for k, v in KIND.items()}[s(c[0])], 'cat': s(c[1]), 'w': s(c[2]), 'ban': split(c[3])}


def diwaniya_bank():
    html = open(os.path.join(os.path.dirname(ROOT), 'diwaniya', 'index.html'), encoding='utf8').read()
    start = html.index('const BANK = {')
    end = html.index('const DESC')
    js = html[start:end] + 'process.stdout.write(JSON.stringify(BANK))'
    return json.loads(subprocess.check_output(['node'], input=js.encode()))


def build_xlsx():
    from openpyxl import Workbook
    from openpyxl.styles import Alignment, Font, PatternFill
    from openpyxl.worksheet.datavalidation import DataValidation
    b = load()
    wb = Workbook()
    info = wb.active
    info.title = 'اقرأني'
    info.sheet_view.rightToLeft = True
    lines = [
        'ملف أسئلة «منو يفوز؟»',
        '',
        'كل لعبة لها صفحة تحت. كل صف سؤال، وأول عمود رقم الجولة (من 1 لين 10).',
        'تقدر تعدل أي سؤال أو جواب، أو تنقل سؤال لجولة ثانية بتغيير رقمها، أو تمسح صف، أو تضيف صف جديد.',
        'لما تكون أكثر من إجابة بخانة وحدة، افصل بينها بفاصلة ( ، ).',
        'لا تغير أسماء الصفحات ولا عناوين الأعمدة.',
        'لعبة «حروف الديرة»: الجواب لازم يبدا بالحرف (ما نحسب «ال»)، وكل حرف له سؤال واحد بكل جولة.',
        'لعبة «سؤال المليون»: كل جولة فيها 5 سهل و5 متوسط و5 صعب.',
        'صفحة «الديوانية» للاطلاع والتعديل يدوي؛ تعديلاتها ما ترجع للعبة تلقائياً، أرسلها لي وأنا أركبها.',
        'لعبة «لوحة الفئات»: كل فئة لها 3 أسئلة بكل جولة: 200 سهل، 400 متوسط، 600 صعب. تقدر تضيف فئة جديدة بنفس الطريقة.',
        'لما تخلص، أرسل الملف وأنا أرجعه للموقع.',
    ]
    for i, t in enumerate(lines, 1):
        info.cell(i, 1, t).font = Font(bold=(i == 1), size=16 if i == 1 else 12)
    info.column_dimensions['A'].width = 110
    head_fill = PatternFill('solid', fgColor='5520E0')
    band = PatternFill('solid', fgColor='F3EEFF')
    for title, g, cols in SHEETS:
        ws = wb.create_sheet(title)
        ws.sheet_view.rightToLeft = True
        ws.append(['الجولة'] + cols)
        for c in ws[1]:
            c.font = Font(bold=True, color='FFFFFF'); c.fill = head_fill
            c.alignment = Alignment(horizontal='center', vertical='center')
        for x in b[g]:
            ws.append([x['r']] + to_cells(g, x))
            if x['r'] % 2 == 0:
                for c in ws[ws.max_row]: c.fill = band
        ws.freeze_panes = 'B2'
        ws.auto_filter.ref = ws.dimensions
        ws.column_dimensions['A'].width = 8
        for i, h in enumerate(cols):
            col = chr(ord('B') + i)
            long = any(k in h for k in ('السؤال', 'الأجوبة', 'الأندية', 'الترتيب', 'الممنوعة', 'القائمة', 'الكلمة'))
            ws.column_dimensions[col].width = 60 if long else 22
        for row in ws.iter_rows(min_row=2):
            for c in row: c.alignment = Alignment(wrap_text=True, vertical='top')
        dv = DataValidation(type='whole', operator='between', formula1='1', formula2=str(R), showErrorMessage=True,
                            error='رقم الجولة من 1 لين 10')
        ws.add_data_validation(dv); dv.add('A2:A2000')
    # Diwaniya (reference)
    ws = wb.create_sheet('الديوانية')
    ws.sheet_view.rightToLeft = True
    ws.append(['الفئة', 'السؤال'] + ['جواب %d' % i for i in range(1, 21)])
    for c in ws[1]:
        c.font = Font(bold=True, color='FFFFFF'); c.fill = head_fill
    for key, cat in diwaniya_bank().items():
        for q in cat['q']:
            ws.append([cat['name'], q['q']] + q['a'])
    ws.freeze_panes = 'C2'
    ws.column_dimensions['A'].width = 16; ws.column_dimensions['B'].width = 50
    wb.save(XLSX)
    print(XLSX)


def import_xlsx(path):
    from openpyxl import load_workbook
    wb = load_workbook(path)
    old = load()
    big = {x['cat'] for x in old['sibaq'] if x['big']}
    bank, problems = {}, []
    for title, g, cols in SHEETS:
        ws = wb[title]
        rows = []
        for i, row in enumerate(ws.iter_rows(min_row=2, values_only=True), 2):
            if not any(v not in (None, '') for v in row): continue
            try:
                r = int(row[0])
                assert 1 <= r <= R
                x = from_cells(g, r, list(row[1:]) + [None] * 6, big)
            except Exception:
                problems.append('%s صف %d: رقم جولة أو خانة غلط' % (title, i)); continue
            rows.append(x)
        bank[g] = rows
    if problems:
        print('\n'.join(problems)); sys.exit(1)
    save(bank)
    print('imported', {g: len(v) for g, v in bank.items()})


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'init': init()
    elif cmd == 'add-fiaat': add_fiaat()
    elif cmd == 'js': build_js()
    elif cmd == 'xlsx': build_xlsx()
    elif cmd == 'import': import_xlsx(sys.argv[2])
    else: print(__doc__)
