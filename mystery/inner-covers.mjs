// Inner covers for each case: the first sheet inside envelopes 1, 2 and 3 (see lib/inner.mjs).
import { innerCovers } from './lib/inner.mjs';
import { CASE as C107 } from './case1/story.mjs';
import { CASE as C108 } from './case2/story.mjs';
import { CASE as C362 } from './case3/story.mjs';
import { CASE as C519 } from './case4/story.mjs';

const LAB = 'ما أرسلتموه إلى المختبر ونتيجته';
export const INNER = {
  107: innerCovers({ CASE: { ...C107, id: '107' },
    photos: { file: 'scene-pool', lab: 'lab-pills', solution: 'scene-body' }, pos: { file: '50% 60%', solution: '50% 55%' },
    contents: { file: ['البلاغ ورسالة المقدّم', 'المشتبه بهم وإفاداتهم', 'مخطط الشاليه ومسرح الحادث', 'سجل البوابة والمحادثات والإيصالات'],
      lab: [LAB, 'تقرير الطب الشرعي', 'محضر التفتيش ولابتوب الضحية', 'البريد والحساب البنكي والسجلات'] } }),
  108: innerCovers({ CASE: C108,
    photos: { file: 'c108-study', lab: 'c108-glasses', solution: 'c108-window' }, pos: { file: '50% 55%' },
    contents: { file: ['البلاغ ورسالة المقدّم', 'الأشخاص وإفاداتهم', 'سجل القفل والصور', 'المحادثات'],
      lab: [LAB, 'تقرير الطب الشرعي', 'تقرير خبير المخطوطات', 'العقد والرسائل المستعادة'] } }),
  362: innerCovers({ CASE: C362,
    photos: { file: 'c362-roof', lab: 'c362-pen', solution: 'c362-garden' },
    contents: { file: ['البلاغ ورسالة المقدّم', 'الأشخاص وإفاداتهم', 'مخطط الفيلا والسجلات', 'الكاميرات والمحادثات'],
      lab: [LAB, 'تقرير الطب الشرعي', 'الصيدلية والحوالات', 'الإفادات الثانية وتفتيش السطح'] } }),
  519: innerCovers({ CASE: C519,
    photos: { file: 'c519-treehouse', lab: 'c519-creek', solution: 'c519-inside' }, pos: { file: '50% 40%' },
    contents: { file: ['البلاغ ورسالة المحققة', 'الأشخاص وإفاداتهم', 'رسالة الفدية وخريطة الغابة', 'محاضر التفتيش والمحفظة والرسائل'],
      lab: [LAB, 'تقرير الطب الشرعي', 'سجل اللعبة والسجلات', 'الإفادات الثانية'] } }),
};
