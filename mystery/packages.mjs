// What we sell: one list feeds the sales page (site), the tier stickers on the boxes and PRICING.md.
// Prices in Kuwaiti dinars. `was` is the crossed-out price shown next to bundle prices.
export const WHATSAPP = '96555803175';
export const WHATSAPP_SHOWN = '+965 5580 3175';

export const CASES = [
  { no: '١٠٧', title: 'ليلة الخيران', line: 'غرق في مسبح شاليه… أو جريمة كاملة؟', ready: true },
  { no: '١٠٨', title: 'قريباً', line: 'القضية الثانية', ready: false },
  { no: '١٠٩', title: 'قريباً', line: 'القضية الثالثة', ready: false },
];

export const PACKAGES = [
  {
    id: 'single', name: 'ملف قضية', badge: '', color: '#f2c200',
    price: '12.900', was: '',
    for: 'لعشاق الألغاز، للعايلة أو الربع (١–٦ لاعبين)',
    items: ['صندوق القضية ١٠٧ «ليلة الخيران»', '٣ ظروف سرية: ٢٩ ورقة أدلة', 'ورقتين محقق', 'دخول موقع المختبر والتلميحات'],
    delivery: 'توصيل داخل الكويت ١ د.ك',
    sticker: { top: 'القضية', big: '١٠٧', bottom: 'ملف قضية' },
  },
  {
    id: 'gift', name: 'ملف هدية', badge: 'الأكثر طلباً', color: '#e0453a',
    price: '15.900', was: '',
    for: 'هدية عيد ميلاد، تخرّج، أو مفاجأة لشخص يحب الغموض',
    items: ['كل محتويات «ملف قضية»', 'شريط «مسرح جريمة» يلف الصندوق', 'كيس أدلة فيه الترترة الذهبية الحقيقية', 'بطاقة إهداء مكتوب عليها اسم المُهدى إليه', 'ختم «سري» على الصندوق'],
    delivery: 'توصيل مجاني داخل الكويت',
    sticker: { top: 'نسخة', big: 'هدية', bottom: 'قيد التحقيق' },
  },
  {
    id: 'bundle', name: 'باقة المحقق', badge: 'وفّر ٣٫٨٠٠', color: '#3bb36b',
    price: '34.900', was: '38.700',
    for: 'للي يبي يكمل السلسلة: ٣ قضايا بسعر أقل',
    items: ['القضية ١٠٧ تنشحن الحين', 'القضيتين ١٠٨ و ١٠٩ يوصلونك أول ما ينزلون', 'شارة «محقق معتمد» مع آخر قضية', 'أولوية الحجز في القضايا الجاية'],
    delivery: 'توصيل مجاني لكل القضايا',
    sticker: { top: 'باقة', big: '٣×', bottom: 'المحقق' },
  },
  {
    id: 'diwaniya', name: 'ليلة الديوانية', badge: 'للفعاليات والشركات', color: '#6aa9ff',
    price: '44.900', was: '51.600',
    for: 'تحدي بين فرق: ديوانية، شركة، أو حفلة (لين ٢٤ شخص)',
    items: ['٤ نسخ من نفس القضية، نسخة لكل فريق', 'ورقة نتائج للمضيف وترتيب الفرق', 'بطاقة «المضيف» فيها طريقة إدارة الليلة', 'شريط «مسرح جريمة» لتزيين المكان'],
    delivery: 'توصيل مجاني داخل الكويت',
    sticker: { top: 'ليلة', big: '٤', bottom: 'الديوانية' },
  },
];

export const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
