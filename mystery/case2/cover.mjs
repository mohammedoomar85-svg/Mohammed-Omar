// Folder cover for case 108 (layout in lib/folder.mjs).
import { CASE, PEOPLE, SUSPECTS } from './story.mjs';
import { folderCover as folder } from '../lib/folder.mjs';
import { qrSvg, VIDEO_URL } from './pages.mjs';

export const coverCfg = () => ({
  CASE, hero: 'c108-study', heroPos: '35% 50%', difficulty: 'عالية',
  blurb: [
    'مساء الخميس ١٥ يناير ٢٠٢٦، دعا جامع المخطوطات المعروف <b style="color:#fff">ناصر راكان</b> خمسة أشخاص إلى بيته التراثي، ليكشف لهم عن مخطوطة نادرة. وفي العاشرة وأربعين دقيقة وُجد ميتاً في مكتبه، والنافذة مفتوحة، والمخطوطة مفقودة.',
    'الخمسة كانوا في البيت تلك الليلة، ولكلٍّ منهم سرّ، وأكثر من واحد منهم لا يقول الحقيقة. اقرأوا الإفادات، وقارنوا الأوقات بالدقيقة، وأرسلوا دليلاً واحداً إلى المختبر.',
  ],
  question: 'مَن قتل ناصر راكان؟ وكيف؟ ولماذا؟',
  suspects: SUSPECTS.map((k) => ({ photo: PEOPLE[k].photo, name: PEOPLE[k].name })), suspectsLabel: 'المشتبه بهم الخمسة',
  items: ['٣ ظروف مختومة: الملف، والمختبر، والحل', '٢٦ ورقة أدلة: محاضر، وإفادات، وسجلات، ومحادثات، وتقارير', '١١ صورة للأشخاص ومسرح الحادث', 'مخطط البيت وسجل قفل المكتب', 'فيديو افتتاح القضية: امسحوا الرمز'],
  qr: qrSvg(VIDEO_URL, 170),
});

export const folderCover = () => folder(coverCfg());
