// Store catalog: what the page shows for each product. The site sells «قيد التحقيق» cases.
// Every case is one product: the printed case file delivered in Kuwait, plus a code for the
// digital edition (pages, photos, videos). Prices shown here are a fallback: the page loads live
// prices from Supabase (fzk_products) and orders are priced by the database.
// Add a new case here AND in fzk_products with the same id (and opens = the case number).
// play: the case page the code opens · draft: true → hidden unless ?preview=1
// level: easy | mid | hard → the store groups the cases under «للمبتدئين» / «متوسطة» / «الأصعب».
// soon: true → a «قريباً» card (no price, can't be ordered, needs no database row).
window.LEVELS = [['easy', 'قضايا للمبتدئين'], ['mid', 'قضايا متوسطة'], ['hard', 'القضايا الأصعب']];
window.CATALOG = [
  {
    id: '107-case',
    kind: 'physical',
    level: 'easy',
    name: 'القضية 107 · «ليلة الخيران»',
    tagline: 'غرق في مسبح شاليه… أم جريمة كاملة؟',
    price: 5.9,
    play: '/play/107/',
    img: '/img/case107/cover.jpg',
    players: '1 – 6',
    minutes: '90 – 150',
    color: ['#14213d', '#f2c200'],
    about:
      'بدر الحمدان، صاحب مطاعم «سنبوك»، لقوه ميت في مسبح شاليهه بالخيران صباح الجمعة. التقرير الأولي كتب «غرق عرضي»، ' +
      'بس ليلة الخميس كان معاه أربعة، وكل واحد عنده سبب. الملف عندكم: إفادات، صور، رسايل، فواتير، وتقارير. اكتشفوا مَن قتله، وشلون، وليش.',
    features: [
      'ملف القضية مطبوع داخل غلاف: 23 ورقة أدلة و11 صورة',
      '3 ظروف: الملف، والمختبر، والحل',
      'باركود فيديو افتتاح القضية',
      'كود القضية: الأوراق والصور على الجوال',
      'كل النصوص بالعربية الفصحى',
    ],
    howto: [
      'بعد الدفع يطلع كود القضية على صفحة طلبك ويوصلك على الواتساب.',
      'نوصل لكم الملف المطبوع داخل الكويت خلال يوم إلى يومين عمل.',
      'صوّروا الباركود وشغّلوا فيديو الافتتاح، وافتحوا الظرف الأول.',
    ],
  },
  {
    id: '108-case',
    kind: 'physical',
    level: 'easy',
    name: 'القضية 108 · «المخطوطة الأخيرة»',
    tagline: 'لصّ فاجأه في مكتبه… أم قاتل كان يجلس بين الضيوف؟',
    price: 6.9,
    play: '/play/108/',
    img: '/img/case108/cover.jpg',
    players: '2 – 6',
    minutes: '120 – 180',
    color: ['#07090d', '#f2c200'],
    about:
      'ناصر راكان، جامع مخطوطات معروف، عزم خمسة أشخاص في بيته التراثي عشان يكشف لهم عن مخطوطة نادرة. ' +
      'الساعة عشر وأربعين لقوه ميت في مكتبه، والدريشة مفتوحة، والمخطوطة مختفية. أكثر من واحد فيهم يچذب: قارنوا الأوقات بالدقيقة، واكتشفوا مَن قتله، وشلون، وليش.',
    features: [
      'ملف القضية مطبوع داخل غلاف: 26 ورقة أدلة و11 صورة',
      '3 ظروف: الملف، والمختبر، والحل',
      'باركود فيديو افتتاح القضية',
      'كود القضية: الأوراق والصور على الجوال',
      'كل النصوص بالعربية الفصحى',
    ],
    howto: [
      'بعد الدفع يطلع كود القضية على صفحة طلبك ويوصلك على الواتساب.',
      'نوصل لكم الملف المطبوع داخل الكويت خلال يوم إلى يومين عمل.',
      'صوّروا الباركود وشغّلوا فيديو الافتتاح، وافتحوا الظرف الأول.',
    ],
  },
  { id: '362-case', kind: 'physical', level: 'mid', soon: true, name: 'القضية 362', tagline: 'قضية جديدة · قريباً', color: ['#1c2330', '#f2c200'] },
  { id: '519-case', kind: 'physical', level: 'mid', soon: true, name: 'القضية 519', tagline: 'قضية جديدة · قريباً', color: ['#1c2330', '#f2c200'] },
  { id: '744-case', kind: 'physical', level: 'hard', soon: true, name: 'القضية 744', tagline: 'قضية جديدة · قريباً', color: ['#2a0f12', '#e8483c'] },
  { id: '903-case', kind: 'physical', level: 'hard', soon: true, name: 'القضية 903', tagline: 'قضية جديدة · قريباً', color: ['#2a0f12', '#e8483c'] },
];
