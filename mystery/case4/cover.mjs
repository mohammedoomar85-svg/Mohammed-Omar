// Folder cover for case 519 (layout in lib/folder.mjs).
import { CASE, PEOPLE, SUSPECTS } from './story.mjs';
import { folderCover as folder } from '../lib/folder.mjs';
import { qrSvg, VIDEO_URL } from './pages.mjs';

export const coverCfg = () => ({
  CASE, hero: 'c519-treehouse', heroPos: '50% 40%', difficulty: 'متوسطة',
  blurb: [
    'عصر السبت ١٨ أكتوبر ٢٠٢٥ خرج الطفل <b style="color:#fff">إيثان ميلر</b> بدراجته إلى بيت صديقه المجاور، ولم يصل. وفي المساء وجدت أمه رسالة فدية بحروف مقصوصة من مجلة، وفي الصباح عُثر عليه عند الجدول في الغابة خلف البيوت.',
    'كل الأدلة تشير إلى رجل واحد، صديق العائلة. لكن الحقيقة مخبأة في تفاصيل صغيرة: مكان، ومقاس، واسم مستعار. اتفقوا على المشتبه بهم قبل أن ترسلوا دليلاً واحداً إلى المختبر.',
  ],
  question: 'مَن المسؤول عن موت إيثان ميلر؟ وكيف؟ ولماذا؟',
  suspects: SUSPECTS.map((k) => ({ photo: PEOPLE[k].photo, name: PEOPLE[k].name })), suspectsLabel: 'المشتبه بهم',
  items: ['٣ ظروف مختومة: الملف، والمختبر، والحل', '١٩ ورقة أدلة: محاضر، وإفادات، ورسالة الفدية، وخريطة، وسجلات', '١٠ صور للأشخاص ومكان الحادث', 'خريطة الغابة ومحاضر التفتيش', 'فيديو افتتاح القضية: امسحوا الرمز'],
  qr: qrSvg(VIDEO_URL, 170),
});

export const folderCover = () => folder(coverCfg());
