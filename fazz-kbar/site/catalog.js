// Store catalog: what the page shows for each product. The site sells «قيد التحقيق» cases.
// Every case is one product: the printed case file delivered in Kuwait, with a QR code for the
// opening video. Prices shown here are a fallback: the page loads live
// prices from Supabase (fzk_products) and orders are priced by the database.
// Add a new case here AND in fzk_products with the same id.
// about: the short story · people: [photo, name, role] for the detail view · draft: true → hidden unless ?preview=1
// level: easy | mid | hard → the store groups the cases under «للمبتدئين» / «متوسطة» / «الأصعب».
// soon: true → a «قريباً» card (no price, can't be ordered, needs no database row).
window.LEVELS = [['easy', 'قضايا للمبتدئين'], ['mid', 'قضايا متوسطة'], ['hard', 'القضايا الأصعب']];
window.CATALOG = [
  {
    id: '107-case', best: true,
    kind: 'physical',
    level: 'easy',
    name: 'القضية 107 · «ليلة الخيران»',
    tagline: 'غرق في مسبح شاليه… أم جريمة كاملة؟',
    price: 10,
    oldPrice: 14,
    img: '/img/case107/cover.jpg',
    players: '1 – 6',
    minutes: '90 – 150',
    color: ['#14213d', '#f2c200'],
    about: 'قضية قتل في شاليه. بدر الحمدان، صاحب مطاعم «سنبوك»، لقوه ميت في مسبح شاليهه بالخيران، والتقرير الأولي يقول «غرق عرضي». بس ليلة الخميس كان معاه أربعة، وكل واحد فيهم عنده سبب يقتله.',
    people: [
      ['/img/case107/people/badr.jpg', 'بدر الحمدان', 'الضحية'],
      ['/img/case107/people/nawal.jpg', 'نوال الصالح', 'زوجة الضحية'],
      ['/img/case107/people/khalid.jpg', 'خالد الحمدان', 'أخو الضحية'],
      ['/img/case107/people/reem.jpg', 'ريم النجار', 'المديرة المالية'],
      ['/img/case107/people/talal.jpg', 'طلال السعيد', 'صديق ومنافس'],
      ['/img/case107/people/ramadan.jpg', 'رمضان عبدالحميد', 'حارس البوابة'],
    ],
  },
  {
    id: '108-case', best: true,
    kind: 'physical',
    level: 'easy',
    name: 'القضية 108 · «المخطوطة الأخيرة»',
    tagline: 'لصّ فاجأه في مكتبه… أم قاتل كان يجلس بين الضيوف؟',
    price: 10,
    oldPrice: 14,
    img: '/img/case108/cover.jpg',
    players: '2 – 6',
    minutes: '120 – 180',
    color: ['#07090d', '#f2c200'],
    about: 'قضية قتل وسرقة في بيت تراثي. ناصر راكان، جامع مخطوطات معروف، عزم خمسة أشخاص عشان يكشف لهم عن مخطوطة نادرة. الساعة عشر وأربعين لقوه ميت في مكتبه، والدريشة مفتوحة، والمخطوطة مختفية.',
    people: [
      ['/img/case108/people/nasser.jpg', 'ناصر راكان', 'الضحية'],
      ['/img/case108/people/mohammed.jpg', 'محمد ناصر', 'ابن الضحية'],
      ['/img/case108/people/haya.jpg', 'هيا علي', 'أمينة المكتبة'],
      ['/img/case108/people/sami.jpg', 'سامي محمد', 'مرمّم وخطّاط'],
      ['/img/case108/people/waleed.jpg', 'وليد عبدالله', 'صاحب دار المزادات'],
      ['/img/case108/people/jasim.jpg', 'جاسم حمود', 'الشريك القديم'],
      ['/img/case108/people/anwar.jpg', 'أنور منصور', 'حارس البيت'],
    ],
  },
  {
    id: '362-case', best: true,
    kind: 'physical',
    level: 'mid',
    name: 'القضية 362 · «ليلة الخطوبة»',
    tagline: 'طاح العريس من سطح بيته ليلة خطوبته… منو كان معاه فوق؟',
    price: 10,
    oldPrice: 14,
    img: '/img/case362/cover.jpg',
    players: '2 – 6',
    minutes: '120 – 180',
    color: ['#1c2330', '#f2c200'],
    about: 'قضية قتل ليلة فرح. البيت مليان ضيوف في خطوبة فيصل، وقبل نص الليل لقوه طايح من سطح بيتهم. كل اللي كانوا في البيت عندهم سر، وأكثر من واحد فيهم يچذب.',
    people: [
      ['/img/case362/people/faisal.jpg', 'فيصل سمير', 'الضحية'],
      ['/img/case362/people/samir.jpg', 'سمير علي', 'أبو الضحية'],
      ['/img/case362/people/hamad.jpg', 'حمد بدر', 'المنافس'],
      ['/img/case362/people/shahd.jpg', 'شهد عبدالله', 'الخطيبة'],
      ['/img/case362/people/dana.jpg', 'دانة سمير', 'أخت الضحية'],
      ['/img/case362/people/sultan.jpg', 'سلطان يوسف', 'صديق الضحية'],
      ['/img/case362/people/judy.jpg', 'جودي سانتوس', 'عاملة البيت'],
      ['/img/case362/people/rajesh.jpg', 'راجيش كومار', 'السائق'],
    ],
  },
  {
    id: '519-case', isNew: true,
    kind: 'physical',
    level: 'mid',
    name: 'القضية 519 · «الكوخ فوق الشجرة»',
    tagline: 'ياهل اختفى، ورسالة فدية بحروف مقصوصة… وكل الأدلة تأشر على واحد.',
    price: 10,
    oldPrice: 14,
    img: '/img/case519/cover.jpg',
    players: '2 – 6',
    minutes: '120 – 180',
    color: ['#1c2330', '#f2c200'],
    about: 'قضية اختفاء طفل في بلدة أمريكية. إيثان ميلر، عمره 10 سنين، طلع بسيكله رايح بيت ربيعه وما وصل. بالليل لقت أمه رسالة فدية بصندوق البريد، والصبح لقوه ميت يم الجدول. كل الأدلة تأشر على صديق العائلة، بس الحقيقة مخبية بتفاصيل صغيرة.',
    people: [
      ['/img/case519/people/ethan.jpg', 'إيثان ميلر', 'الضحية'],
      ['/img/case519/people/sarah.jpg', 'سارة ميلر', 'أم الضحية'],
      ['/img/case519/people/mark.jpg', 'مارك ميلر', 'أبو الضحية'],
      ['/img/case519/people/daniel.jpg', 'دانيال كارتر', 'صديق العائلة'],
      ['/img/case519/people/liam.jpg', 'ليام كارتر', 'ابن دانيال'],
      ['/img/case519/people/karen.jpg', 'كارين هيل', 'الجارة'],
    ],
  },
  { id: '744-case', kind: 'physical', level: 'hard', soon: true, name: 'القضية 744', tagline: 'قضية جديدة · قريباً', color: ['#141414', '#f5c400'] },
  { id: '903-case', kind: 'physical', level: 'hard', soon: true, name: 'القضية 903', tagline: 'قضية جديدة · قريباً', color: ['#141414', '#f5c400'] },
];
// Bundles: a fallback for the store page; the live list comes from fzk_bundles.
window.BUNDLES = [{ id: 'cases3', name: 'باقة 3 قضايا', pick: 3, price: 24, oldPrice: 32 }];
