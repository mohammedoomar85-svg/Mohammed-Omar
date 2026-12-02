# Adds brand and outdoor products to catalog/products.json and drops nursery items.
# OSE items: price = 10% under the supplier's retail price, rounded down to 0.25; `was` = that retail price.
# Osama Toy Land items: price = cost x 1.35, rounded up to 0.5 (to check against the market).
import json, math
items = json.load(open('products.json'))
NURSERY = {'rings-bear', 'rings-4', 'foam-mat', 'foam-mat-100'}
items = [i for i in items if i['id'] not in NURSERY]

def ose(id, f, r, rsp, ar, en, brand, g, o=False):
    return dict(id=id, price=math.floor(rsp * 0.9 * 4) / 4, was=rsp, cost=round(rsp * 0.7, 3), ar=ar, en=en, b=brand, g=g, o=o, src=dict(t='xlsx', f=f, r=r))
def osama(id, f, n, cost, ar, en, g, k, o=True):
    return dict(id=id, price=math.ceil(cost * 1.35 * 2) / 2, cost=cost, ar=ar, en=en, g=g, o=o, k=k, src=dict(t='pdf', f=f, n=n))
NA, MX = '5d0c90cc', '7b54ea19'
new = [
 # Batman & DC
 ose('dc-spinners', NA, 79, 3.5, 'لعبة باتمان الدوّارة', 'Batman action spinners game', 'batman', 'b'),
 ose('dc-mask', NA, 78, 3.5, 'قناع باتمان', 'Batman mask', 'batman', 'b'),
 ose('dc-batcave', NA, 83, 3.95, 'كهف باتمان الصغير', 'Batman Batcave mini playset', 'batman', 'b'),
 ose('dc-fig4', NA, 70, 5.95, 'مجسم باتمان ٤ إنش', 'Batman 4-inch figure', 'batman', 'b'),
 ose('dc-fig12', NA, 71, 6.95, 'مجسم باتمان كبير ١٢ إنش', 'Batman 12-inch figure', 'batman', 'b'),
 ose('dc-batmobile', NA, 80, 7.5, 'سيارة باتمان Batmobile', 'Batman Batmobile', 'batman', 'b'),
 ose('dc-superman6', NA, 84, 3.5, 'مجسم سوبرمان ٦ إنش', 'Superman 6-inch figure', 'batman', 'b'),
 ose('dc-superman9', NA, 85, 5.95, 'مجسم سوبرمان ٩٫٥ إنش', 'Superman 9.5-inch figure', 'batman', 'b'),
 ose('dc-rc', MX, 444, 6.95, 'سيارة باتمان بالريموت', 'Batman radio-control car', 'batman', 'b'),
 ose('dc-batgirl', MX, 437, 6.95, 'باتجيرل مع سكوتر وحيوانها', 'Batgirl with scooter and pet', 'batman', 'g'),
 ose('dc-wonder', MX, 438, 6.95, 'وندر وومن مع الدرع', 'Wonder Woman with lasso and shield', 'batman', 'g'),
 # Barbie
 ose('bb-case', MX, 423, 3.95, 'شنطة باربي الصغيرة', 'Barbie mini case', 'barbie', 'g'),
 ose('bb-rope', MX, 424, 3.95, 'حبل نط باربي المضيء', 'Barbie light-up skipping rope', 'barbie', 'g', True),
 ose('bb-travel', MX, 416, 4.95, 'طقم باربي للرسم والسفر', 'Barbie creative travel kit', 'barbie', 'g'),
 ose('bb-jewel', MX, 418, 4.95, 'إكسسوارات باربي الفراشة', 'Barbie butterfly jewellery', 'barbie', 'g'),
 ose('bb-adventure', MX, 422, 6.95, 'طقم مغامرات باربي', 'Barbie adventure playset', 'barbie', 'g'),
 ose('bb-jewelbag', MX, 419, 7.95, 'شنطة إكسسوارات باربي', 'Barbie jewellery bag', 'barbie', 'g'),
 ose('bb-backpack', MX, 417, 9.95, 'حقيبة باربي للتلوين', 'Barbie colouring backpack', 'barbie', 'g'),
 ose('bb-headphones', MX, 426, 9.95, 'سماعات باربي بلوتوث', 'Barbie Bluetooth headphones', 'barbie', 'g'),
 ose('bb-boutique', MX, 420, 19.95, 'بوتيك أزياء باربي مع الدمية', 'Barbie fashion boutique with doll', 'barbie', 'g'),
 ose('bb-karaoke', MX, 427, 19.95, 'سماعة كاريوكي باربي', 'Barbie karaoke sound box', 'barbie', 'g'),
 ose('bb-villa', MX, 421, 29.95, 'فيلا باربي الصيفية مع الدمية', 'Barbie dream summer villa with doll', 'barbie', 'g'),
 # Paw Patrol
 ose('pp-tower', NA, 50, 3.95, 'برج مغامرات تشيس الصغير', 'Paw Patrol Chase adventure tower mini', 'pawpatrol', 'bg'),
 ose('pp-launcher', NA, 51, 3.95, 'قاذف تشيس الصغير', 'Paw Patrol Chase launcher mini', 'pawpatrol', 'bg'),
 ose('pp-marshall', NA, 52, 3.95, 'زحليقة مارشال الصغيرة', 'Paw Patrol Marshall wire slider mini', 'pawpatrol', 'bg'),
 ose('pp-pup', NA, 41, 4.95, 'مجسم جرو باو باترول مع إكسسوار', 'Paw Patrol action pup with accessory', 'pawpatrol', 'bg'),
 ose('pp-jumble', NA, 100, 6.5, 'لعبة برج باو باترول', 'Paw Patrol jumbling tower game', 'pawpatrol', 'bg'),
 ose('pp-plush6', NA, 37, 7.5, 'دبدوب باو باترول ٦ إنش', 'Paw Patrol 6-inch plush', 'pawpatrol', 'bg'),
 ose('pp-vehicle', NA, 42, 7.95, 'سيارة باو باترول', 'Paw Patrol vehicle', 'pawpatrol', 'bg'),
 ose('pp-rc', NA, 53, 9.95, 'سيارة باو باترول بالريموت', 'Paw Patrol RC car', 'pawpatrol', 'bg'),
 ose('pp-chase13', NA, 38, 10.95, 'دبدوب تشيس كبير ١٣ إنش', 'Paw Patrol 13-inch Chase plush', 'pawpatrol', 'bg'),
 ose('pp-rubble', NA, 63, 6.95, 'دبدوب رابل وفريقه', 'Rubble & Crew plush', 'pawpatrol', 'b'),
 ose('pp-rubblecar', NA, 54, 9.95, 'شاحنة رابل وفريقه', 'Rubble & Crew vehicle', 'pawpatrol', 'b'),
 # Gabby's Dollhouse
 ose('gb-surprise', NA, 18, 2.5, 'مجسم مفاجأة بيت غابي', "Gabby's Dollhouse surprise figure", 'gabby', 'g'),
 ose('gb-4pack', NA, 24, 3.5, '٤ مجسمات بيت غابي', "Gabby's Dollhouse mini 4-pack", 'gabby', 'g'),
 ose('gb-room', NA, 25, 3.95, 'غرفة بيت غابي الصغيرة', "Gabby's Dollhouse mini room", 'gabby', 'g'),
 ose('gb-2pack', NA, 27, 5.95, 'مجسمين من فيلم غابي', "Gabby's Dollhouse movie 2-pack", 'gabby', 'g'),
 ose('gb-jumble', NA, 101, 6.5, 'لعبة برج بيت غابي', "Gabby's Dollhouse jumbling tower", 'gabby', 'g'),
 ose('gb-balcony', NA, 28, 9.95, 'شرفة بيت غابي', "Gabby's Dollhouse balcony", 'gabby', 'g'),
 ose('gb-dlxroom', NA, 19, 11.95, 'غرفة بيت غابي الفاخرة', "Gabby's Dollhouse deluxe room", 'gabby', 'g'),
 ose('gb-playset', NA, 26, 11.95, 'طقم بيت غابي', "Gabby's Dollhouse playset", 'gabby', 'g'),
 ose('gb-mercat', NA, 21, 14.95, 'دبدوب ميركات المتحرك', "Gabby's Dollhouse MerCat plush", 'gabby', 'g'),
 ose('gb-pool', NA, 22, 19.95, 'مسبح بيت غابي', "Gabby's Dollhouse pool playset", 'gabby', 'g'),
 ose('gb-doll', NA, 23, 24.95, 'دمية غابي المتكلمة', "Gabby's Dollhouse feature doll", 'gabby', 'g'),
 # Stitch
 ose('st-capsule', MX, 325, 2.95, 'كبسولة مجسم ستيتش', 'Stitch mini figure capsule', 'stitch', 'bg'),
 ose('st-5pack', MX, 331, 4.95, '٥ مجسمات ستيتش صغيرة', 'Stitch 5-pack mini figures', 'stitch', 'bg'),
 ose('st-2pack', MX, 330, 4.95, 'مجسمين ستيتش', 'Stitch figure 2-pack', 'stitch', 'bg'),
 ose('st-large', MX, 333, 6.95, 'مجسم ستيتش كبير', 'Stitch large figure', 'stitch', 'bg'),
 ose('st-plush', MX, 335, 8.95, 'دبدوب ستيتش كبير', 'Stitch large plush', 'stitch', 'bg'),
 ose('st-set', MX, 336, 8.95, 'طقم مجسمات ستيتش', 'Stitch figure set', 'stitch', 'bg'),
 ose('st-collector', MX, 337, 11.95, 'طقم ستيتش للمجموعات', 'Stitch collector figure set', 'stitch', 'bg'),
 ose('st-deluxe', MX, 338, 11.95, 'طقم ليلو وستيتش الفاخر', 'Lilo & Stitch deluxe figure set', 'stitch', 'bg'),
 # Super Mario
 ose('mr-kart', MX, 214, 4.95, 'سيارة ماريو كارت', 'Super Mario Kart racer', 'mario', 'b'),
 ose('mr-fig25', MX, 213, 4.95, 'مجسم نينتندو ٢٫٥ إنش', 'Nintendo 2.5-inch figure', 'mario', 'b'),
 ose('mr-movie', MX, 244, 5.5, 'مجسم صغير من فيلم ماريو', 'Super Mario movie mini figure', 'mario', 'b'),
 ose('mr-fig4', MX, 216, 6.95, 'مجسم نينتندو ٤ إنش', 'Nintendo 4-inch figure', 'mario', 'b'),
 ose('mr-plush', MX, 220, 7.95, 'دبدوب سوبر ماريو', 'Super Mario 9-inch plush', 'mario', 'bg'),
 ose('mr-spinkart', NA, 107, 12.95, 'سيارة ماريو كارت الدوّارة', 'Nintendo spin-out kart', 'mario', 'b'),
 ose('mr-dk', NA, 108, 12.95, 'مجسم دونكي كونغ الفاخر', 'Nintendo deluxe Donkey Kong figure', 'mario', 'b'),
 # Sonic
 ose('sn-car', MX, 178, 3.95, 'سيارات سونيك المعدنية', 'Sonic die-cast vehicles', 'sonic', 'b'),
 ose('sn-fig25', NA, 113, 4.5, 'مجسم سونيك ٢٫٥ إنش', 'Sonic 2.5-inch figure', 'sonic', 'b'),
 ose('sn-car9', NA, 112, 4.5, 'سيارة سونيك المعدنية', 'Sonic die-cast vehicle', 'sonic', 'b'),
 ose('sn-fig4', NA, 115, 6.95, 'مجسم سونيك ٤ إنش مع إكسسوار', 'Sonic 4-inch figure with accessory', 'sonic', 'b'),
 ose('sn-plush', MX, 183, 8.95, 'دبدوب سونيك', 'Sonic 9-inch plush', 'sonic', 'b'),
 ose('sn-plushdc', NA, 124, 8.95, 'دبدوب سونيك وأبطال DC', 'Sonic x DC 9-inch plush', 'sonic', 'b'),
 ose('sn-playset', NA, 120, 9.95, 'طقم سونيك الصغير', 'Sonic mini figure playset', 'sonic', 'b'),
 # Hello Kitty & friends
 ose('hk-bean1', MX, 345, 1.95, 'مجسم سانريو صغير', 'Sanrio characters mini bean', 'hellokitty', 'g'),
 ose('hk-bean2', MX, 346, 1.95, 'مجسم سانريو بالشنطة', 'Sanrio characters bag series', 'hellokitty', 'g'),
 ose('hk-kuromi', MX, 348, 1.95, 'مجسم كورومي المضيء', 'Kuromi light-hunt mini bean', 'hellokitty', 'g'),
 ose('hk-box', MX, 352, 3.5, 'صندوق هيلو كيتي الصغير', 'Hello Kitty mini box', 'hellokitty', 'g'),
 ose('hk-bumper', MX, 363, 4.5, 'سيارة سانريو المتصادمة', 'Sanrio bumper car', 'hellokitty', 'g'),
 ose('hk-sweet', MX, 356, 4.95, 'مجسمات هيلو كيتي', 'Hello Kitty sweetheart minis', 'hellokitty', 'g'),
 ose('hk-melody', MX, 357, 4.95, 'ماي ميلودي وكورومي', 'My Melody & Kuromi figures', 'hellokitty', 'g'),
 ose('hk-wobble', MX, 362, 4.95, 'دمية سانريو الهزّازة', 'Sanrio wobble doll', 'hellokitty', 'g'),
 # Miraculous
 ose('ml-box', MX, 396, 2.5, 'صندوق مفاجأة ميراكولس', 'Miraculous surprise box', 'miraculous', 'g'),
 ose('ml-doll', MX, 397, 4.95, 'دمية ميراكولس', 'Miraculous basic doll', 'miraculous', 'g'),
 ose('ml-shake', MX, 398, 6.95, 'دمية ميراكولس المفاجأة', 'Miraculous shake surprise doll', 'miraculous', 'g'),
 ose('ml-roleplay', MX, 399, 7.95, 'طقم الدعسوقة لتقمص الشخصية', 'Miraculous Ladybug role-play set', 'miraculous', 'g'),
 ose('ml-fashion', MX, 400, 8.95, 'دمية ميراكولس للأزياء', 'Miraculous fashion doll', 'miraculous', 'g'),
 ose('ml-switch', MX, 403, 12.95, 'دمية الدعسوقة المتحولة', 'Miraculous hero-switch Ladybug doll', 'miraculous', 'g'),
 ose('ml-collector', MX, 405, 19.95, 'دمية ميراكولس الفاخرة', 'Miraculous 10th anniversary doll', 'miraculous', 'g'),
 # Godzilla x Kong
 ose('gz-fig3', NA, 128, 3.5, 'مجسم غودزيلا وكونغ صغير', 'Godzilla x Kong 3.25-inch figure', 'godzilla', 'b'),
 ose('gz-crystal', MX, 387, 4.95, 'كريستالة المفاجأة غودزيلا', 'Godzilla x Kong crystal blind pack', 'godzilla', 'b'),
 ose('gz-fig6', NA, 129, 7.95, 'مجسم غودزيلا وكونغ ٦ إنش', 'Godzilla x Kong 6-inch figure', 'godzilla', 'b'),
 ose('gz-giant', MX, 389, 13.95, 'مجسم غودزيلا كبير ١١ إنش', 'Godzilla x Kong 11-inch giant figure', 'godzilla', 'b'),
 ose('gz-kongmask', MX, 391, 19.95, 'قناع كونغ بالأصوات', 'Kong role-play mask with sounds', 'godzilla', 'b'),
 ose('gz-godmask', MX, 392, 19.95, 'قناع غودزيلا بالأصوات', 'Godzilla role-play mask with sounds', 'godzilla', 'b'),
 ose('gz-kong24', MX, 394, 45.0, 'كونغ العملاق ٢٤ إنش', 'Titan My Size 24-inch Kong', 'godzilla', 'b'),
 ose('gz-god23', MX, 395, 55.0, 'غودزيلا العملاق ٢٣ إنش', 'Titan My Size 23-inch Godzilla', 'godzilla', 'b'),
 # Monster Jam
 ose('mj-164', NA, 92, 3.95, 'شاحنة مونستر جام صغيرة', 'Monster Jam 1:64 truck', 'monsterjam', 'b'),
 ose('mj-grave', NA, 86, 12.95, 'مونستر جام Grave Digger بالريموت', 'Monster Jam RC Grave Digger 1:24', 'monsterjam', 'b'),
 ose('mj-mega', NA, 87, 13.95, 'مونستر جام Megalodon بالريموت', 'Monster Jam RC Megalodon 1:24', 'monsterjam', 'b'),
 ose('mj-toro', NA, 88, 14.95, 'مونستر جام El Toro Loco بالريموت', 'Monster Jam RC El Toro Loco 1:24', 'monsterjam', 'b'),
 ose('mj-grave15', NA, 90, 29.95, 'مونستر جام Grave Digger الكبير بالريموت', 'Monster Jam RC Grave Digger 1:15', 'monsterjam', 'b'),
]
B1, C3 = '4b2a99f1', '44cbf88f'
new += [
 # bikes
 osama('bike-12', B1, 48, 9, 'دراجة أطفال ١٢ إنش', 'Kids bike 12-inch', 'b', 'bike'),
 osama('bike-16a', B1, 49, 15, 'دراجة أطفال ١٦ إنش', 'Kids bike 16-inch', 'b', 'bike'),
 osama('bike-20a', B1, 6, 15, 'دراجة ٢٠ إنش', 'Bike 20-inch', 'bg', 'bike'),
 osama('bike-20b', B1, 21, 20, 'دراجة ٢٠ إنش سوداء', 'Black bike 20-inch', 'b', 'bike'),
 osama('bike-18', B1, 35, 27, 'دراجة ١٨ إنش حمراء', 'Red bike 18-inch', 'b', 'bike'),
 osama('bike-24', B1, 1, 32, 'دراجة ٢٤ إنش كربون', 'Bike 24-inch carbon look', 'b', 'bike'),
 osama('bike-16pink', B1, 2, 20, 'دراجة بنات ١٦ إنش وردية', 'Girls bike 16-inch, pink', 'g', 'bike'),
 osama('bike-16pink2', B1, 3, 20, 'دراجة بنات ١٦ إنش', 'Girls bike 16-inch', 'g', 'bike'),
 osama('bike-16purple', B1, 4, 17, 'دراجة بنات ١٦ إنش وردي وبنفسجي', 'Girls bike 16-inch, pink and purple', 'g', 'bike'),
 osama('bike-16pink3', B1, 59, 16, 'دراجة بنات ١٦ إنش', 'Girls bike 16-inch', 'g', 'bike'),
 # ride-ons
 osama('ride-police', C3, 1, 27, 'سيارة شرطة شحن ١٢ فولت', 'Police ride-on car 12V', 'b', 'ride'),
 osama('ride-sport', C3, 2, 27, 'سيارة شحن رياضية ١٢ فولت', 'Sports ride-on car 12V', 'bg', 'ride'),
 osama('ride-6299', C3, 3, 27, 'سيارة شحن ١٢ فولت', 'Ride-on car 12V', 'bg', 'ride'),
 osama('ride-jeep', C3, 5, 27, 'جيب شحن ١٢ فولت', 'Ride-on jeep 12V', 'b', 'ride'),
 osama('ride-jeep40', C3, 6, 40, 'جيب شحن كبير ١٢ فولت', 'Large ride-on jeep 12V', 'b', 'ride'),
 osama('ride-pink', C3, 7, 55, 'سيارة شحن فخمة وردية ١٢ فولت', 'Luxury ride-on car 12V, pink', 'g', 'ride'),
 osama('ride-yellow', C3, 10, 30, 'سيارة شحن صفراء ١٢ فولت', 'Yellow ride-on car 12V', 'b', 'ride'),
 osama('ride-round', C3, 13, 22, 'سيارة شحن دائرية ٦ فولت', 'Round bumper ride-on 6V', 'bg', 'ride'),
 osama('ride-digger', C3, 16, 22, 'حفّار شحن ١٢ فولت', 'Ride-on digger 12V', 'b', 'ride'),
 osama('ride-moto', C3, 29, 22, 'دراجة نارية شحن ١٢ فولت', 'Ride-on motorbike 12V', 'b', 'ride'),
 osama('ride-tuktuk', C3, 31, 27, 'توك توك شحن صغير ٦ فولت', 'Mini ride-on tuk-tuk 6V', 'bg', 'ride'),
 # garden & sport
 osama('gd-swing-slide', C3, 58, 30, 'مرجيحة مع زحليقة', 'Swing with slide', 'bg', 'garden'),
 osama('gd-slide', C3, 59, 20, 'زحليقة متوسطة', 'Medium slide', 'bg', 'garden'),
 osama('gd-slide-kr', C3, 61, 35, 'زحليقة كورية', 'Korean slide', 'bg', 'garden'),
 osama('gd-swing-kr', C3, 60, 45, 'مرجيحة مع زحليقة كورية', 'Korean swing with slide', 'bg', 'garden'),
 osama('gd-house', C3, 75, 60, 'بيت ألعاب بلاستيك', 'Plastic playhouse', 'bg', 'garden'),
 osama('gd-house-big', C3, 70, 90, 'بيت ألعاب مع طاولة ومرجيحة وزحليقة', 'Playhouse with table, swing and slide', 'bg', 'garden'),
 osama('gd-swing4', C3, 79, 40, 'مرجيحة حديد ٤ أطفال', 'Metal swing for 4', 'bg', 'garden'),
 osama('gd-bouncer', C3, 54, 80, 'نطاطية هوائية مع زحليقة', 'Inflatable bouncer with slide', 'bg', 'garden'),
 osama('gd-tramp12', C3, 103, 60, 'ترامبولين ١٢ قدم', 'Trampoline 12 ft', 'bg', 'garden'),
 osama('gd-tramp15', C3, 104, 90, 'ترامبولين ١٥ قدم', 'Trampoline 15 ft', 'bg', 'garden'),
 osama('sp-basket2', C3, 86, 15, 'سلة كرة سلة ٢ متر', 'Basketball hoop 2 m', 'b', 'sport'),
 osama('sp-basket3', C3, 85, 25, 'سلة كرة سلة ٣ متر', 'Basketball hoop 3 m', 'b', 'sport'),
 osama('sp-basket-score', C3, 87, 45, 'سلة كرة سلة بعدّاد إلكتروني', 'Basketball arcade with electronic counter', 'b', 'sport'),
 osama('sp-goal240', C3, 98, 12, 'مرمى كرة قدم ٢٤٠ سم', 'Football goal 240 cm', 'b', 'sport'),
 osama('sp-goal366', C3, 99, 19, 'مرمى كرة قدم ٣٦٦ سم', 'Football goal 366 cm', 'b', 'sport'),
 osama('sp-foosball', C3, 94, 35, 'طاولة بيبي فوت', 'Foosball table', 'b', 'sport', False),
 # role play kitchens (indoor)
 osama('kit-pink', C3, 115, 27, 'مطبخ خشب كبير أبيض ووردي', 'Large wooden kitchen, white and pink', 'g', 'role', False),
 osama('kit-big', C3, 116, 30, 'مطبخ خشب كبير', 'Large wooden kitchen', 'g', 'role', False),
 osama('kit-white', C3, 118, 27, 'مطبخ خشب أبيض', 'White wooden kitchen', 'g', 'role', False),
 osama('kit-xl', C3, 121, 45, 'مطبخ خشب فاخر أبيض', 'Deluxe wooden kitchen, white', 'g', 'role', False),
]
# gender / outdoor tags for the existing tier items
TAGS = {'ball-fc3': ('b', True), 'ball-fc2': ('b', True), 'ball-bb': ('b', True), 'side-wheels': ('bg', True), 'light-a53': ('bg', True), 'light-a11': ('bg', True),
 'light-ld109': ('bg', True), 'light-tx300': ('bg', True), 'light-ld14': ('bg', True), 'bubble-wand': ('bg', True), 'bubble-camera': ('bg', True),
 'scooter-mini': ('bg', True), 'trike-t108': ('bg', True), 'chicken-fried': ('bg', False), 'chicken-shake': ('bg', False),
 'bambolina-20': ('g', False), 'bambolina-first': ('g', False), 'bambolina-40': ('g', False), 'dream-giraffe': ('g', False), 'dream-tiger': ('bg', False),
 'cleaning-set': ('g', False), 'hape-chef': ('g', False), 'hape-chefset': ('g', False), 'hape-salad': ('g', False), 'hape-veg': ('g', False),
 'nikko-mini5': ('b', False), 'bbj-laugh': ('b', False), 'bbj-set4': ('b', False), 'braineez': ('b', False), 'street-smash': ('b', False),
 'slammerz': ('b', False), 'electro-stretch': ('b', False), 'stretch-xxl': ('b', False), 'dissect-piranha': ('b', False), 'gem-mining': ('bg', False),
 'pushcar-609': ('b', True), 'pushcar-5168': ('bg', True), 'pushcar-908': ('bg', True), 'scooter-sk8101': ('g', True), 'scooter-sk807': ('bg', True),
 'scooter-sk801': ('bg', True), 'scooter-801a': ('bg', True), 'scooter-2118': ('bg', True), 'scooter-110': ('bg', True)}
KIND = {'ball-fc3': 'sport', 'ball-fc2': 'sport', 'ball-bb': 'sport', 'side-wheels': 'bike', 'light-a53': 'bike', 'light-a11': 'bike', 'light-ld109': 'bike', 'light-tx300': 'bike',
 'light-ld14': 'bike', 'trike-t108': 'bike', 'scooter-mini': 'scooter', 'pushcar-609': 'ride', 'pushcar-5168': 'ride', 'pushcar-908': 'ride', 'bubble-wand': 'garden', 'bubble-camera': 'garden'}
for it in items:
    it['price'] = it.pop('tier', it.get('price')); it['t'] = it['price']
    g, o = TAGS.get(it['id'], ('bg', False)); it.setdefault('g', g); it.setdefault('o', o)
    if it['id'].startswith('scooter'): it['k'] = 'scooter'
    if it['id'] in KIND: it['k'] = KIND[it['id']]
ids = {i['id'] for i in items}
items += [n for n in new if n['id'] not in ids]
json.dump(items, open('products.json', 'w'), ensure_ascii=False, indent=0)
print(len(items), 'products;', len(new), 'new')
