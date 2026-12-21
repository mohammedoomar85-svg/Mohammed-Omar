// Inner covers for each case: the first sheet inside envelopes 1, 2 and 3 (see lib/inner.mjs).
import { innerCovers } from './lib/inner.mjs';
import { CASE as C107 } from './case1/story.mjs';
import { CASE as C108 } from './case2/story.mjs';
import { CASE as C362 } from './case3/story.mjs';
import { CASE as C519 } from './case4/story.mjs';
import { CASE as C903 } from './case6/story.mjs';

const LAB = 'ما أرسلتموه إلى المختبر ونتيجته';
export const INNER_CFG = {
  107: ({ CASE: { ...C107, id: '107' },
    theme: { motif: 'waves', accent: '#3fc1d0', tint: 'rgba(10,70,90,.55)', wax: ['#1e7f8c', '#0b3c44'], filter: 'grayscale(1) contrast(1.1) brightness(.45)' },
    photos: { file: 'scene-pool', lab: 'lab-pills', solution: 'scene-body' }, pos: { file: '50% 60%', solution: '50% 55%' },
    contents: { file: ['البلاغ ورسالة المقدّم', 'المشتبه بهم وإفاداتهم', 'مخطط الشاليه ومسرح الحادث', 'سجل البوابة والمحادثات والإيصالات'],
      lab: [LAB, 'تقرير الطب الشرعي', 'محضر التفتيش ولابتوب الضحية', 'البريد والحساب البنكي والسجلات'] } }),
  108: ({ CASE: C108,
    theme: { motif: 'manuscript', accent: '#c9a25a', tint: 'rgba(80,50,15,.55)', wax: ['#9a6b2a', '#4a2f10'], filter: 'sepia(.8) contrast(1.1) brightness(.42)' },
    photos: { file: 'c108-study', lab: 'c108-glasses', solution: 'c108-window' }, pos: { file: '50% 55%' },
    contents: { file: ['البلاغ ورسالة المقدّم', 'الأشخاص وإفاداتهم', 'سجل القفل والصور', 'المحادثات'],
      lab: [LAB, 'تقرير الطب الشرعي', 'تقرير خبير المخطوطات', 'العقد والرسائل المستعادة'] } }),
  362: ({ CASE: C362,
    theme: { motif: 'lights', accent: '#e8c46a', tint: 'rgba(60,40,10,.5)', wax: ['#b8892e', '#5c3f0e'] },
    photos: { file: 'c362-roof', lab: 'c362-pen', solution: 'c362-garden' },
    contents: { file: ['البلاغ ورسالة المقدّم', 'الأشخاص وإفاداتهم', 'مخطط الفيلا والسجلات', 'الكاميرات والمحادثات'],
      lab: [LAB, 'تقرير الطب الشرعي', 'الصيدلية والحوالات', 'الإفادات الثانية وتفتيش السطح'] } }),
  519: ({ CASE: C519,
    theme: { motif: 'ransom', accent: '#d9822b', tint: 'rgba(90,40,10,.5)', wax: ['#a33b1c', '#4d1708'], filter: 'grayscale(.6) sepia(.3) contrast(1.1) brightness(.42)' },
    photos: { file: 'c519-treehouse', lab: 'c519-creek', solution: 'c519-inside' }, pos: { file: '50% 40%' },
    contents: { file: ['البلاغ ورسالة المحققة', 'الأشخاص وإفاداتهم', 'رسالة الفدية وخريطة الغابة', 'محاضر التفتيش والمحفظة والرسائل'],
      lab: [LAB, 'تقرير الطب الشرعي', 'سجل اللعبة والسجلات', 'الإفادات الثانية'] } }),
  903: ({ CASE: C903,
    theme: { motif: 'embers', accent: '#e8742c', tint: 'rgba(90,35,10,.5)', wax: ['#b5481c', '#4f1a06'], filter: 'grayscale(.7) contrast(1.1) brightness(.4)' },
    photos: { file: 'c903-lineup', lab: 'c903-shabba', solution: 'c903-room4' }, pos: { file: '50% 65%', lab: '50% 60%', solution: '50% 55%' },
    contents: { file: ['البلاغ ورسالة المقدّم', 'الصديقات وإفاداتهن', 'مخطط المزرعة والتفتيش', 'القروب والمحادثات والإيصال'],
      lab: [LAB, 'تقرير الطب الشرعي', 'معلومات الرسالة وسجل القفل', 'الإفادات الثانية'] } }),
};
export const INNER = Object.fromEntries(Object.entries(INNER_CFG).map(([k, c]) => [k, innerCovers(c)]));
