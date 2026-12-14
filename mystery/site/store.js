// Checkout on the sales page: an «اطلب» button opens this form, the order is saved in Supabase
// (prices come from the database), then the customer goes to their order page and WhatsApp.
(function () {
  'use strict';
  var css = document.createElement('style');
  css.textContent =
    '#ck{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.7);display:grid;place-items:center;padding:14px}' +
    '#ck[hidden]{display:none}#ck form{width:min(460px,100%);max-height:94vh;overflow:auto;background:#11151d;border:1px solid #262c38;border-radius:18px;padding:22px}' +
    '#ck h3{margin:0 0 4px;font-size:22px}#ck .sum{color:#98a0ae;margin:0 0 14px;line-height:1.7}' +
    '#ck label{display:block;font-size:14px;color:#cfd3da;margin:10px 0 4px}#ck input,#ck textarea,#ck select{width:100%;padding:11px 12px;border-radius:10px;border:1px solid #262c38;background:#07090d;color:#eef0f4;font:inherit}' +
    '#ck .row{display:flex;gap:8px}#ck .row>*{flex:1}#ck .pay{display:flex;gap:8px;margin-top:6px}#ck .pay label{flex:1;margin:0;border:1px solid #262c38;border-radius:10px;padding:10px;text-align:center;cursor:pointer}' +
    '#ck .pay input{width:auto;margin-inline-end:6px}#ck .err{color:#ff8a7a;min-height:1.4em;margin:10px 0 0;font-weight:700}' +
    '#ck .go{width:100%;margin-top:12px;border:0;border-radius:12px;padding:14px;background:#f2c200;color:#111;font:700 17px inherit;cursor:pointer;font-family:inherit}' +
    '#ck .x{background:none;border:0;color:#98a0ae;float:left;font-size:22px;cursor:pointer}';
  document.head.appendChild(css);
  var box = document.createElement('div'); box.id = 'ck'; box.hidden = true;
  box.innerHTML = '<form novalidate><button class="x" type="button" aria-label="إغلاق">✕</button><h3 id="ck-t"></h3><p class="sum" id="ck-s"></p>' +
    '<div class="row"><div><label for="ck-n">الاسم</label><input id="ck-n" autocomplete="name" required></div>' +
    '<div><label for="ck-p">رقم الجوال</label><input id="ck-p" inputmode="numeric" autocomplete="tel" placeholder="9XXXXXXX" required></div></div>' +
    '<label for="ck-q">العدد</label><select id="ck-q"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select>' +
    '<div id="ck-addr"><div class="row"><div><label for="ck-a">المنطقة</label><input id="ck-a"></div><div><label for="ck-d">القطعة، الشارع، المنزل</label><input id="ck-d"></div></div></div>' +
    '<label>طريقة الدفع</label><div class="pay"><label><input type="radio" name="pay" value="knet" checked>رابط KNET</label><label id="ck-cash"><input type="radio" name="pay" value="cash">كاش عند الاستلام</label></div>' +
    '<label for="ck-o">ملاحظات (اختياري)</label><textarea id="ck-o" rows="2" maxlength="400"></textarea>' +
    '<p class="err" id="ck-e" role="alert"></p><button class="go" type="submit">أكّد الطلب</button></form>';
  document.body.appendChild(box);
  var $ = function (id) { return box.querySelector('#' + id); }, cur = null;
  function open(b) {
    cur = { id: b.dataset.product, name: b.dataset.name, price: b.dataset.price, digital: !!b.dataset.digital };
    $('ck-t').textContent = cur.name;
    $('ck-s').textContent = cur.price + ' د.ك' + (cur.digital ? ' · الكود يوصلك بعد الدفع' : ' · توصيل داخل الكويت');
    $('ck-addr').hidden = cur.digital; $('ck-cash').hidden = cur.digital;
    if (cur.digital) box.querySelector('input[value=knet]').checked = true;
    $('ck-e').textContent = ''; box.hidden = false; setTimeout(function () { $('ck-n').focus(); }, 30);
  }
  box.querySelector('.x').onclick = function () { box.hidden = true; };
  box.addEventListener('click', function (e) { if (e.target === box) box.hidden = true; });
  document.querySelectorAll('button.order[data-product]').forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
  var ERR = { 'address required': 'اكتب المنطقة والعنوان للتوصيل.', 'cash only for delivered orders': 'النسخة الرقمية دفعها KNET بس.' };
  box.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var phone = $('ck-p').value.replace(/\D/g, '').replace(/^965/, '');
    if ($('ck-n').value.trim().length < 2) return void ($('ck-e').textContent = 'اكتب اسمك.');
    if (!/^[569]\d{7}$/.test(phone)) return void ($('ck-e').textContent = 'رقم الجوال لازم ٨ أرقام ويبدأ بـ 5 أو 6 أو 9.');
    if (!cur.digital && (!$('ck-a').value.trim() || !$('ck-d').value.trim())) return void ($('ck-e').textContent = ERR['address required']);
    var btn = box.querySelector('.go'); btn.disabled = true; btn.textContent = 'جاري الحفظ…';
    var pay = box.querySelector('input[name=pay]:checked').value;
    QT.rpc('qt_place_order', { p: { name: $('ck-n').value, phone: phone, area: $('ck-a').value, address: $('ck-d').value,
      notes: $('ck-o').value, pay_method: pay, items: [{ id: cur.id, qty: +$('ck-q').value }] } })
      .then(function (o) {
        try { var mine = JSON.parse(localStorage.getItem('qt-orders') || '[]'); mine.unshift({ n: o.number, t: o.token }); localStorage.setItem('qt-orders', JSON.stringify(mine.slice(0, 20))); } catch (x) {}
        var link = location.origin + '/order/?t=' + o.token;
        var msg = 'السلام عليكم، طلب جديد من «قيد التحقيق»\nرقم الطلب: ' + o.number + '\n' + cur.name + ' × ' + $('ck-q').value +
          '\nالمجموع: ' + Number(o.total).toFixed(3) + ' د.ك\nالدفع: ' + (pay === 'cash' ? 'كاش عند الاستلام' : 'KNET') + '\nصفحة الطلب: ' + link;
        window.open(QT.wa(msg), '_blank');
        location.href = '/order/?t=' + o.token + '&new=1';
      })
      .catch(function (x) { $('ck-e').textContent = x.server ? (ERR[x.message] || 'ما قدرنا نحفظ الطلب: ' + x.message) : 'ما قدرنا نوصل للسيرفر. تأكد من الإنترنت.'; })
      .finally(function () { btn.disabled = false; btn.textContent = 'أكّد الطلب'; });
  });
})();
