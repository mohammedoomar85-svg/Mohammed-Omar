// Store catalog: what the page shows for each product. The site sells «قيد التحقيق» cases.
// Every case is one product: the printed case file delivered in Kuwait, plus a code for the
// digital edition (pages, photos, videos). Prices shown here are a fallback: the page loads live
// prices from Supabase (fzk_products) and orders are priced by the database.
// Add a new case here AND in fzk_products with the same id (and opens = the case number).
// play: the case page the code opens · draft: true → hidden unless ?preview=1
window.CATALOG = [
  {
    id: '107-case',
    kind: 'physical',
    name: 'القضية 107 · «ليلة الخيران»',
    tagline: 'ملف القضية مطبوع يوصلكم للبيت، ومعاه كود القضية على الجوال',
    price: 5.9,
    play: '/play/107/',
    img: '/img/case107/envelope.jpg',
    players: '1 – 6',
    minutes: '90 – 150',
    color: ['#14213d', '#f2c200'],
    about:
      'بدر الحمدان، صاحب مطاعم «سنبوك»، لقوه ميت في قاع مسبح شاليهه بالخيران صباح الجمعة. الشرطة كتبت «غرق عرضي»، ' +
      'بس ليلة الخميس كان معاه أربعة، وكل واحد عنده سبب. الملف عندكم: إفادات، صور، رسايل، فواتير، وتقارير. اكتشفوا مَن قتله، وشلون، وليش.',
    features: [
      'ملف القضية مطبوع: 17 ورقة أدلة و11 صورة',
      'ظرفين سريين: المختبر والحل',
      '6 كروت تلميحات',
      'كود القضية: الأوراق والصور على الجوال، وفيديو الافتتاح وفيديو طريقة اللعب',
      'الكود يشتغل على 4 أجهزة',
    ],
    howto: [
      'بعد الدفع يطلع كود القضية على صفحة طلبك ويوصلك على الواتساب.',
      'نوصل لكم الملف المطبوع داخل الكويت خلال يوم إلى يومين عمل.',
      'شغّلوا فيديو الافتتاح، وافتحوا الظرف الأول.',
    ],
  },
];
