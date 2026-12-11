# Pricing rule: our profit on every toy is between 1 and 5 KWD.
# profit = 25% of cost, kept between 1 and 5 KWD; price rounded up to a quarter dinar (and never past 5 KWD profit).
# Offer items (2/3/5/10 KWD) move to the lowest tier whose profit is 1-5 KWD; if none fits they leave the offers.
# `was` (the usual shop price) is shown only when our price is below it.
import json, math
TIERS = [2, 3, 5, 10]
items = json.load(open('products.json'))
def normal(cost):
    target = cost + min(5, max(1, cost * 0.25))
    price = math.ceil(target * 4 - 1e-9) / 4
    if price - cost > 5: price = math.floor((cost + 5) * 4) / 4
    return price
moved = dropped = 0
for it in items:
    c = it['cost']
    if it.get('fixed'):  # price agreed by hand (e.g. same as the supplier's shop price)
        pass
    elif it.get('t') or it.get('tier0'):
        it.setdefault('tier0', it.get('t'))
        fit = [t for t in TIERS if 1 <= t - c <= 5]
        if fit:
            if fit[0] != it.get('t'): moved += 1
            it['t'] = it['price'] = fit[0]
        else:
            it.pop('t', None); it['price'] = normal(c); dropped += 1
    else:
        it['price'] = normal(c)
    if it.get('rsp') is None and it.get('was'): it['rsp'] = it['was']
    if it.get('rsp') and it['rsp'] > it['price']: it['was'] = it['rsp']
    else: it.pop('was', None)
json.dump(items, open('products.json', 'w'), ensure_ascii=False, indent=0)
prof = [round(i['price'] - i['cost'], 3) for i in items if i.get('cost') is not None]
print('products', len(items), '| moved tier', moved, '| left offers', dropped, '| profit min', min(prof), 'max', max(prof))
for t in TIERS: print('tier', t, sum(1 for i in items if i.get('t') == t))
