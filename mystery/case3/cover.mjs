// Folder cover for case 362 (layout in lib/folder.mjs).
import { CASE, PEOPLE, SUSPECTS } from './story.mjs';
import { folderCover as folder } from '../lib/folder.mjs';
import { qrSvg, VIDEO_URL } from './pages.mjs';

export const coverCfg = () => ({
  CASE, hero: 'c362-roof', heroPos: '50% 50%', difficulty: 'متوسطة',
  blurb: [
    'ليلة الخميس ٢٣ أبريل ٢٠٢٦، امتلأت فيلا سمير علي بالضيوف في حفل خطوبة ابنه <b style="color:#fff">فيصل</b>. وقبل منتصف الليل بقليل وُجد العريس ميتاً في الحديقة الخلفية، تحت سطح البيت مباشرة.',
    'كل من كان في البيت تلك الليلة يخفي سرّاً، وأكثر من واحد منهم لا يقول الحقيقة. اقرأوا الإفادات، وقارنوا الأوقات بالدقيقة، واتفقوا على المشتبه بهم قبل أن ترسلوا دليلاً واحداً إلى المختبر.',
  ],
  question: 'مَن قتل فيصل سمير؟ وكيف؟ ولماذا؟',
  suspects: SUSPECTS.map((k) => ({ photo: PEOPLE[k].photo, name: PEOPLE[k].name })), suspectsLabel: 'المشتبه بهم الأربعة',
  items: ['٣ ظروف مختومة: الملف، والمختبر، والحل', '٢٣ ورقة أدلة: محاضر، وإفادات، وسجلات، ومحادثات، وتقارير', '١٢ صورة للأشخاص ومسرح الحادث', 'مخطط الفيلا والسطح وسجل الكاميرات', 'فيديو افتتاح القضية: امسحوا الرمز'],
  qr: qrSvg(VIDEO_URL, 170),
});

export const folderCover = () => folder(coverCfg());
