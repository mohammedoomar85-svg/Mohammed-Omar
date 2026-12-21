// Store catalog: what the page shows for each product. The site sells «قيد التحقيق» cases.
// Every case is one product: the printed case file delivered in Kuwait, with a QR code for the
// opening video. Prices shown here are a fallback: the page loads live
// prices from Supabase (fzk_products) and orders are priced by the database.
// Add a new case here AND in fzk_products with the same id.
// about: the short story · people: [photo, name, role, nameEn, roleEn] · nameEn/taglineEn/aboutEn: the English site (?lang=en)
// about: the short story · people: [photo, name, role] for the detail view · draft: true → hidden unless ?preview=1
// soon: true → a «قريباً» card (no price, can't be ordered, needs no database row).
window.CATALOG = [
  {
    id: '362-case', best: true,
    kind: 'physical',
    name: 'القضية 362 · «ليلة الخطوبة»',
    nameEn: 'Case 362 · “Engagement Night”',
    tagline: 'طاح العريس من سطح بيته ليلة خطوبته… منو كان معاه فوق؟',
    taglineEn: 'The groom fell from his roof on his engagement night… who was up there with him?',
    price: 10,
    oldPrice: 14,
    img: '/img/case362/cover.jpg',
    players: '2 – 6',
    minutes: '120 – 180',
    color: ['#1c2330', '#f2c200'],
    about: 'قضية قتل ليلة فرح. البيت مليان ضيوف في خطوبة فيصل، وقبل نص الليل لقوه طايح من سطح بيتهم. كل اللي كانوا في البيت عندهم سر، وأكثر من واحد فيهم يچذب.',
    aboutEn: 'A murder on a night of celebration. The house is full of guests at Faisal’s engagement, and before midnight he is found fallen from the roof. Everyone in the house has a secret, and more than one of them is lying.',
    people: [
      ['/img/case362/people/faisal.jpg', 'فيصل سمير', 'الضحية', 'Faisal Samir', 'Victim'],
      ['/img/case362/people/samir.jpg', 'سمير علي', 'أبو الضحية', 'Samir Ali', 'Victim’s father'],
      ['/img/case362/people/hamad.jpg', 'حمد بدر', 'المنافس', 'Hamad Bader', 'Rival'],
      ['/img/case362/people/shahd.jpg', 'شهد عبدالله', 'الخطيبة', 'Shahd Abdullah', 'Fiancée'],
      ['/img/case362/people/dana.jpg', 'دانة سمير', 'أخت الضحية', 'Dana Samir', 'Victim’s sister'],
      ['/img/case362/people/sultan.jpg', 'سلطان يوسف', 'صديق الضحية', 'Sultan Yousef', 'Victim’s friend'],
      ['/img/case362/people/judy.jpg', 'جودي سانتوس', 'عاملة البيت', 'Judy Santos', 'Housekeeper'],
      ['/img/case362/people/rajesh.jpg', 'راجيش كومار', 'السائق', 'Rajesh Kumar', 'Driver'],
    ],
  },
  {
    id: '519-case', isNew: true, best: true,
    kind: 'physical',
    name: 'القضية 519 · «الكوخ فوق الشجرة»',
    nameEn: 'Case 519 · “The Treehouse”',
    tagline: 'ياهل اختفى، ورسالة فدية بحروف مقصوصة… وكل الأدلة تأشر على واحد.',
    taglineEn: 'A missing boy, a ransom note in cut-out letters… and all the evidence points to one man.',
    price: 10,
    oldPrice: 14,
    img: '/img/case519/cover.jpg',
    players: '2 – 6',
    minutes: '120 – 180',
    color: ['#1c2330', '#f2c200'],
    about: 'قضية اختفاء طفل في بلدة أمريكية. إيثان ميلر، عمره 10 سنين، طلع بسيكله رايح بيت ربيعه وما وصل. بالليل لقت أمه رسالة فدية بصندوق البريد، والصبح لقوه ميت يم الجدول. كل الأدلة تأشر على صديق العائلة، بس الحقيقة مخبية بتفاصيل صغيرة.',
    aboutEn: 'A child goes missing in a small American town. Ethan Miller, 10, rode his bike to his friend’s house and never arrived. That night his mother found a ransom note in the mailbox, and in the morning he was found dead by the creek. All the evidence points to a family friend, but the truth is hidden in the small details.',
    people: [
      ['/img/case519/people/ethan.jpg', 'إيثان ميلر', 'الضحية', 'Ethan Miller', 'Victim'],
      ['/img/case519/people/sarah.jpg', 'سارة ميلر', 'أم الضحية', 'Sarah Miller', 'Victim’s mother'],
      ['/img/case519/people/mark.jpg', 'مارك ميلر', 'أبو الضحية', 'Mark Miller', 'Victim’s father'],
      ['/img/case519/people/daniel.jpg', 'دانيال كارتر', 'صديق العائلة', 'Daniel Carter', 'Family friend'],
      ['/img/case519/people/liam.jpg', 'ليام كارتر', 'ابن دانيال', 'Liam Carter', 'Daniel’s son'],
      ['/img/case519/people/karen.jpg', 'كارين هيل', 'الجارة', 'Karen Hill', 'Neighbour'],
    ],
  },
  {
    id: '903-case', isNew: true, best: true,
    kind: 'physical',
    name: 'القضية 903 · «رحلة الصديقات»',
    nameEn: 'Case 903 · “The Girls’ Trip”',
    tagline: 'ست صديقات في مزرعة… ووحدة منهم ما صحت الصبح.',
    taglineEn: 'Six friends at a farm… and one of them didn’t wake up.',
    price: 10,
    oldPrice: 14,
    img: '/img/case903/cover.jpg',
    players: '2 – 6',
    minutes: '120 – 180',
    color: ['#1c2330', '#f2c200'],
    about: 'ست صديقات من دفعة 2016 اجتمعوا بعد عشر سنين في مزرعة بالوفرة. سهروا عند الشبّة وتذكروا أيام الجامعة، وفي الصبح لقوا لمى ميتة في فراشها. الكل يقول ماتت وهي نايمة، بس الخمس اللي معاها ما قالوا الحقيقة كاملة.',
    aboutEn: 'Six friends from the class of 2016 reunite after ten years at a farm in Wafra. They stay up by the fire remembering their university days, and in the morning Lama is found dead in her bed. Everyone says she died in her sleep, but the five women with her haven’t told the whole truth.',
    people: [
      ['/img/case903/people/lama.jpg', 'لمى خطيب', 'الضحية', 'Lama Khatib', 'Victim'],
      ['/img/case903/people/ghadeer.jpg', 'غدير علي', 'منظّمة الرحلة', 'Ghadeer Ali', 'Trip organiser'],
      ['/img/case903/people/farah.jpg', 'فرح مطر', 'صديقة', 'Farah Matar', 'Friend'],
      ['/img/case903/people/noof.jpg', 'نوف محمد', 'صديقة', 'Noof Mohammed', 'Friend'],
      ['/img/case903/people/mariam.jpg', 'مريم يعقوب', 'صديقة', 'Mariam Yaqoub', 'Friend'],
      ['/img/case903/people/shaima.jpg', 'شيماء جليل', 'صديقة', 'Shaima Jaleel', 'Friend'],
    ],
  },
];
// Bundles: a fallback for the store page; the live list comes from fzk_bundles.
window.BUNDLES = [{ id: 'cases3', name: 'باقة 3 قضايا', nameEn: '3-Case Bundle', pick: 3, price: 24, oldPrice: 32 }];
