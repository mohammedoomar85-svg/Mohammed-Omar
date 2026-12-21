// Store catalog: what the page shows for each product. The site sells «قيد التحقيق» cases.
// Every case is one product: the printed case file delivered in Kuwait, with a QR code for the
// opening video. Prices shown here are a fallback: the page loads live
// prices from Supabase (fzk_products) and orders are priced by the database.
// Add a new case here AND in fzk_products with the same id.
// about: the short story · people: [photo, name, role] for the detail view · draft: true → hidden unless ?preview=1
// soon: true → a «قريباً» card (no price, can't be ordered, needs no database row).
window.CATALOG = [
  {
    id: '362-case', best: true,
    kind: 'physical',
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
    id: '519-case', isNew: true, best: true,
    kind: 'physical',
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
  {
    id: '903-case', isNew: true, best: true,
    kind: 'physical',
    name: 'القضية 903 · «رحلة الصديقات»',
    tagline: 'ست صديقات في مزرعة… ووحدة منهم ما صحت الصبح.',
    price: 10,
    oldPrice: 14,
    img: '/img/case903/cover.jpg',
    players: '2 – 6',
    minutes: '120 – 180',
    color: ['#1c2330', '#f2c200'],
    about: 'ست صديقات من دفعة 2016 اجتمعوا بعد عشر سنين في مزرعة بالوفرة. سهروا عند الشبّة وتذكروا أيام الجامعة، وفي الصبح لقوا لمى ميتة في فراشها. الكل يقول ماتت وهي نايمة، بس الخمس اللي معاها ما قالوا الحقيقة كاملة.',
    people: [
      ['/img/case903/people/lama.jpg', 'لمى خطيب', 'الضحية'],
      ['/img/case903/people/ghadeer.jpg', 'غدير علي', 'منظّمة الرحلة'],
      ['/img/case903/people/farah.jpg', 'فرح مطر', 'صديقة'],
      ['/img/case903/people/noof.jpg', 'نوف محمد', 'صديقة'],
      ['/img/case903/people/mariam.jpg', 'مريم يعقوب', 'صديقة'],
      ['/img/case903/people/shaima.jpg', 'شيماء جليل', 'صديقة'],
    ],
  },
];
// Bundles: a fallback for the store page; the live list comes from fzk_bundles.
window.BUNDLES = [{ id: 'cases3', name: 'باقة 3 قضايا', pick: 3, price: 24, oldPrice: 32 }];
