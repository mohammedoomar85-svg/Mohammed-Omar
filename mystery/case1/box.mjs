// Box lid artwork (front + back), 320 × 230 mm with 3 mm bleed.
import { CASE } from './story.mjs';
import { ar, seal, scenePool, slot, fingerprint } from '../lib/art.mjs';

const W = 326, H = 236; // mm incl. bleed
export const BOX_SIZE = { width: `${W}mm`, height: `${H}mm` };

const tape = (text, top, rot) => `<div style="position:absolute;left:-30mm;right:-30mm;top:${top};transform:rotate(${rot}deg);background:#f2c200;color:#111;font-family:Kufi;font-weight:700;font-size:19px;letter-spacing:2px;white-space:nowrap;overflow:hidden;padding:5px 0;box-shadow:0 4px 14px rgba(0,0,0,.5);border-top:3px solid #111;border-bottom:3px solid #111">${(text + ' ◆ ').repeat(14)}</div>`;

export function boxFront() {
  return `<section class="page" style="width:${W}mm;height:${H}mm;background:#07090d;direction:rtl">
    <div style="position:absolute;inset:0;opacity:.85">${slot('box-hero', scenePool())}</div>
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,9,13,.96) 0%,rgba(7,9,13,.82) 42%,rgba(7,9,13,.15) 75%,rgba(7,9,13,.5) 100%)"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(7,9,13,.9),transparent 40%)"></div>
    ${tape('مسرح جريمة — ممنوع الاقتراب', '158mm', -4)}
    <div style="position:absolute;top:22mm;right:22mm;width:170mm;color:#fff">
      <div style="display:flex;align-items:center;gap:10px">${seal(58, '#f2c200')}<div style="font-family:Courier Prime;letter-spacing:6px;color:#f2c200;font-size:14px">UNDER INVESTIGATION</div></div>
      <div style="font-family:Kufi;font-weight:700;font-size:92px;line-height:1.05;margin-top:6mm;text-shadow:0 6px 30px rgba(0,0,0,.6)">قيد التحقيق</div>
      <div style="display:flex;align-items:center;gap:12px;margin-top:4mm">
        <span style="background:#b3261e;color:#fff;font-family:Plex;font-weight:700;padding:5px 12px;font-size:16px">القضية ${CASE.no}</span>
        <span style="font-family:Kufi;font-size:40px;font-weight:600">«${CASE.title}»</span>
      </div>
      <div style="font-family:Plex;font-size:19px;opacity:.85;margin-top:5mm">${CASE.tagline}</div>
    </div>
    <div style="position:absolute;bottom:14mm;right:22mm;display:flex;gap:6mm;font-family:Plex;color:#fff;font-size:14px">
      ${[['👥', CASE.players], ['⏱', CASE.time], ['🔞', 'العمر ' + CASE.age]].map(([i, t]) => `<div style="border:1.5px solid rgba(255,255,255,.5);padding:6px 14px;border-radius:30px;background:rgba(0,0,0,.35)">${i} ${t}</div>`).join('')}
    </div>
    <div style="position:absolute;bottom:14mm;left:20mm;color:#fff;font-family:Plex;font-size:12px;opacity:.7">لعبة تحقيق جنائي في صندوق</div>
  </section>`;
}

export function boxBack() {
  const items = ['٣ ظروف سرية للأدلة', '٢٦ ورقة: محاضر، إفادات، صور، رسايل، فواتير، تقارير', 'مخطط الشاليه ومسرح الحادث', 'ورقة المحقق للملاحظات', 'موقع تفاعلي للمختبر والاتهام والتلميحات'];
  return `<section class="page" style="width:${W}mm;height:${H}mm;background:#0d1118;color:#fff;direction:rtl">
    <div style="position:absolute;left:12mm;bottom:10mm;opacity:.6">${fingerprint(240, '#f2c200', 0.12)}</div>
    <div style="position:absolute;inset:20mm 24mm;display:grid;grid-template-columns:1.2fr 1fr;gap:14mm">
      <div>
        <div style="font-family:Kufi;font-weight:700;font-size:52px;color:#f2c200">«${CASE.title}»</div>
        <p style="font-family:Plex;font-size:20px;line-height:2;color:#e8e8e8;margin-top:6mm">ليلة خميس في شاليه بالخيران. عشا، وخلافات، وأربعة ضيوف. وفي الصبح، صاحب الشاليه ميت في مسبحه.<br>الشرطة تقول «غرق عرضي».<br>إنتو تعرفون إن أحد الحاضرين يكذب.</p>
        <p style="font-family:Plex;font-size:20px;line-height:2;color:#e8e8e8">افتحوا الملف، واقرأوا الإفادات، وقارنوا دفتر البوابة بالفواتير والرسايل، وأرسلوا الأدلة للمختبر.<br><b style="color:#fff">مَن قتل بدر الحمدان؟ كيف؟ وليش؟</b></p>
      </div>
      <div>
        <div style="font-family:Plex;font-weight:700;font-size:18px;color:#f2c200;margin-bottom:4mm">داخل الصندوق</div>
        ${items.map((t) => `<div style="font-family:Plex;font-size:18px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.15)">◆ ${t}</div>`).join('')}
        <div style="margin-top:8mm;display:flex;gap:4mm;font-family:Plex;font-size:13.5px">
          ${[CASE.players, CASE.time, 'العمر ' + CASE.age].map((t) => `<span style="border:1px solid rgba(255,255,255,.4);padding:5px 12px;border-radius:20px">${t}</span>`).join('')}
        </div>
        <div style="margin-top:10mm;font-family:Plex;font-size:11px;opacity:.6;line-height:1.7">جميع الشخصيات والأحداث في هذه القضية خيالية، وأي تشابه مع أشخاص أو وقائع حقيقية هو محض صدفة.<br>صُنع في الكويت.</div>
      </div>
    </div>
  </section>`;
}
