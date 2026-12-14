// What we sell: one list feeds the sales page, the tier stickers on the envelopes and PRICING.md.
// Prices in Kuwaiti dinars. `was` is the crossed-out price shown next to bundle prices.
export const WHATSAPP = '96555803175';
export const WHATSAPP_SHOWN = '+965 5580 3175';

export const CASES = [
  { no: '١٠٧', id: '107', title: 'ليلة الخيران', line: 'غرق في مسبح شاليه… أو جريمة كاملة؟', ready: true },
  { no: '١٠٨', title: 'قريباً', line: 'القضية الثانية', ready: false },
  { no: '١٠٩', title: 'قريباً', line: 'القضية الثالثة', ready: false },
];

// Prices follow the cost sheet in PRICING.md (Kuwait print prices, cheapest build).
export const PACKAGES = [
  {
    id: 'digital', product: '107-digital', name: 'النسخة الرقمية', badge: 'تلعبها الحين', color: '#f2c200',
    price: '3.900', was: '',
    for: 'نفس القضية كاملة على الجوال أو الشاشة، بدون شحن',
    items: ['كل الأوراق والصور داخل ملف رقمي', 'المختبر والتلميحات والاتهام على الموقع', 'كود يشتغل على ٤ أجهزة', 'يوصلك الكود أول ما تدفع'],
    delivery: 'بدون توصيل: الكود يوصلك على الواتساب',
    digital: true,
  },
  {
    id: 'envelope', product: '107-envelope', name: 'ملف القضية', badge: 'الأوفر', color: '#c9a974',
    price: '5.900', was: '',
    for: 'القضية كاملة داخل ظرف ملف سري مختوم',
    items: ['ظرف «ملف القضية» بغلاف القضية', 'ظرفين سريين داخله: المختبر والحل', '١٧ ورقة أدلة + ١١ صورة', '٦ كروت تلميحات', '+ كود النسخة الرقمية هدية'],
    delivery: 'توصيل داخل الكويت ١ د.ك',
    sticker: { top: 'ملف', big: '١٠٧', bottom: 'القضية' },
  },
  {
    id: 'gift', product: '107-gift', name: 'نسخة هدية', badge: 'الأكثر طلباً', color: '#e0453a',
    price: '7.900', was: '',
    for: 'هدية عيد ميلاد، تخرّج، أو مفاجأة لشخص يحب الغموض',
    items: ['ملف القضية كامل + بطاقة شكر', 'شريط «مسرح جريمة» يلف الظرف', 'كيس أدلة فيه الترترة الذهبية', 'بطاقة إهداء باسم المُهدى إليه'],
    delivery: 'توصيل مجاني داخل الكويت',
    sticker: { top: 'نسخة', big: 'هدية', bottom: 'قيد التحقيق' },
  },
  {
    id: 'bundle', name: 'باقة المحقق', badge: 'وفّر ١٫٨٠٠', color: '#3bb36b',
    price: '15.900', was: '17.700',
    for: 'للي يبي يكمل السلسلة: ٣ ملفات قضايا بسعر أقل',
    items: ['ملف القضية ١٠٧ ينشحن الحين', 'القضيتين ١٠٨ و ١٠٩ يوصلونك أول ما ينزلون', 'بطاقة «محقق معتمد» مع آخر قضية'],
    delivery: 'توصيل مجاني لكل القضايا',
    sticker: { top: 'باقة', big: '٣×', bottom: 'المحقق' },
  },
  {
    id: 'diwaniya', product: '107-diwaniya', name: 'ليلة الديوانية', badge: 'للفعاليات والشركات', color: '#6aa9ff',
    price: '19.900', was: '23.600',
    for: 'تحدي بين ٤ فرق: ديوانية، شركة، أو حفلة (لين ٢٤ شخص)',
    items: ['٤ ملفات من نفس القضية، ملف لكل فريق', 'دليل المضيف ولوحة النتائج', 'شريط «مسرح جريمة» لتزيين المكان'],
    delivery: 'توصيل مجاني داخل الكويت',
    sticker: { top: 'ليلة', big: '٤', bottom: 'الديوانية' },
  },
];

export const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
