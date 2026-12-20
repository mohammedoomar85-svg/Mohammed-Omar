// Folder cover for case 903 (layout in lib/folder.mjs).
import { CASE, PEOPLE, SUSPECTS } from './story.mjs';
import { folderCover as folder } from '../lib/folder.mjs';
import { qrSvg, VIDEO_URL } from './pages.mjs';

export const coverCfg = () => ({
  CASE, hero: 'c903-lineup', heroPos: '50% 62%',
  blurb: [
    'ست صديقات من دفعة ٢٠١٦ اجتمعن في مزرعة بالوفرة بعد عشر سنوات من التخرج: عشاء، وسهرة عند الشبّة، وذكريات الجامعة. وفي الصباح وُجدت <b style="color:#fff">لمى خطيب</b> متوفاة في فراشها.',
    'لا آثار عنف، ولا غريب دخل المزرعة. لكن أكثر من صديقة كذبت، وأكثر من واحدة كان لها سبب. والسؤال ليس فقط: من أرادت موتها؟ بل: من كانت تعرف ماذا، ومتى؟',
  ],
  question: 'مَن قتل لمى خطيب؟ وكيف؟ ولماذا؟',
  suspects: SUSPECTS.map((k) => ({ photo: PEOPLE[k].photo, name: PEOPLE[k].name })), suspectsLabel: 'المشتبه بهن',
  items: ['٣ ظروف مختومة: الملف، والمختبر، والحل', 'أوراق أدلة: محاضر، وإفادات، ومحادثات، ومخطط، وسجلات', '١٠ صور للأشخاص ومكان الحادث', 'مخطط المزرعة ومحضر التفتيش', 'فيديو افتتاح القضية: امسحوا الرمز'],
  qr: qrSvg(VIDEO_URL, 170),
});

export const folderCover = () => folder(coverCfg());
