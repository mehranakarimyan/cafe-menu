// قیمت‌ها به تومان و نمونه هستند؛ پیش از انتشار با قیمت‌های واقعی جایگزین کنید.
// تصاویر از Unsplash بارگذاری می‌شوند. آیتم‌هایی که `image` ندارند (یا لینکشان باز نشود)
// با آیکون دسته‌بندی نمایش داده می‌شوند. پیش از انتشار، عکس‌های خودتان را جایگزین کنید.
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

const C = {
  coffee: "قهوه‌ها",
  shake: "شیک‌ها",
  icedCoffee: "نوشیدنی سرد بر پایه قهوه",
  hot: "نوشیدنی‌های گرم",
  nostalgia: "نوستالژی",
  cold: "نوشیدنی‌های سرد",
  herbal: "دمنوش",
  dessert: "کیک و دسر",
  hookah: "قلیان",
  snack: "میان‌وعده و پیش‌غذا",
  burger: "برگر",
  italianPizza: "پیتزا ایتالیایی",
  halfMoon: "هالف مون",
  americanPizza: "پیتزا آمریکایی",
  grill: "گریل",
  istanbul: "استانبولی",
  pasta: "پاستا",
  salad: "سالاد",
  drink: "نوشیدنی"
};

// اولین مورد («همه») نشان‌دهنده‌ی حالت بدون فیلتر است
export const categories = ["همه", ...Object.values(C)];

export const categoryIcons = {
  [categories[0]]: "🍽️",
  [C.coffee]: "☕", [C.shake]: "🥤", [C.icedCoffee]: "🧋", [C.hot]: "🍵", [C.nostalgia]: "🥛",
  [C.cold]: "🍹", [C.herbal]: "🫖", [C.dessert]: "🍰", [C.hookah]: "💨", [C.snack]: "🍟",
  [C.burger]: "🍔", [C.italianPizza]: "🍕", [C.halfMoon]: "🥟", [C.americanPizza]: "🍕",
  [C.grill]: "🥩", [C.istanbul]: "🌯", [C.pasta]: "🍝", [C.salad]: "🥗", [C.drink]: "🧃"
};

const items = [
  // قهوه‌ها
  { name: "کارامل لاته", category: C.coffee, price: 195000, popular: true, description: "دبل اسپرسو، شیر بخارداده‌شده‌ی ابریشمی و کارامل خانگی.", image: u("photo-1461023058943-07fcbe16d735") },
  { name: "وانیل کاپوچینو", category: C.coffee, price: 170000, description: "کاپوچینوی کلاسیک با رایحه‌ای لطیف از وانیل.", image: u("photo-1570968915860-54d5c301fa9f") },
  { name: "فندق موکا", category: C.coffee, price: 180000, popular: true, description: "کاکائوی غنی، فندق برشته و یک دبل شات.", image: u("photo-1578662996442-48f60103fc96") },
  { name: "اسپرسو ماکیاتو", category: C.coffee, price: 120000, description: "اسپرسویی متعادل و دلپذیر، با ابری از فوم شیر.", image: u("photo-1510707577719-ae7c14805e3a") },
  { name: "آمریکانو", category: C.coffee, price: 130000, description: "دبل اسپرسو با آب داغ؛ ساده، تمیز و پررایحه." },
  { name: "فلت وایت", category: C.coffee, price: 165000, description: "دو شات ریسترتو با شیر مخملی؛ غلیظ‌تر و قوی‌تر از لاته.", image: u("photo-1461023058943-07fcbe16d735") },

  // شیک‌ها
  { name: "شیک شکلات بلژیکی", category: C.shake, price: 200000, popular: true, description: "بستنی وانیلی، شکلات بلژیکی و خامه‌ی تازه.", image: u("photo-1572490122747-3968b75cc699") },
  { name: "شیک وانیل", category: C.shake, price: 180000, description: "بستنی وانیلی غلیظ با دانه‌های واقعی وانیل." },
  { name: "شیک توت‌فرنگی", category: C.shake, price: 195000, description: "توت‌فرنگی تازه و بستنی خامه‌ای، همراه با تکه‌های میوه." },
  { name: "شیک کارامل و نمک دریا", category: C.shake, price: 200000, description: "کارامل خانگی، کمی نمک دریا و خامه‌ی فرم‌گرفته.", image: u("photo-1572490122747-3968b75cc699") },

  // نوشیدنی سرد بر پایه قهوه
  { name: "کلد برو با شکر قهوه‌ای", category: C.icedCoffee, price: 190000, popular: true, description: "۱۸ ساعت به‌آرامی دم‌کشیده و با خامه‌ی شکر قهوه‌ای تکمیل شده است.", image: u("photo-1517701604599-bb29b565090c") },
  { name: "آیس لاته شیر جو دوسر", category: C.icedCoffee, price: 175000, description: "اسپرسوی ویژه‌ی ما روی یخ، همراه با شیر جو دوسر خامه‌ای.", image: u("photo-1461023058943-07fcbe16d735") },
  { name: "آیس آمریکانو", category: C.icedCoffee, price: 135000, description: "دبل اسپرسو روی یخ؛ سبک، تند و انرژی‌بخش." },
  { name: "فراپه کارامل", category: C.icedCoffee, price: 205000, popular: true, description: "قهوه‌ی یخی میکس‌شده با کارامل و خامه‌ی فرم‌گرفته." },
  { name: "اسپرسو تونیک", category: C.icedCoffee, price: 160000, description: "اسپرسو، تونیک گازدار و پوست لیمو؛ شاداب و غیرمنتظره." },

  // نوشیدنی‌های گرم
  { name: "هات چاکلت", category: C.hot, price: 160000, popular: true, description: "شکلات تلخ واقعی، شیر داغ و مارشمالو.", image: u("photo-1542990253-0d0f5be5f0ed") },
  { name: "چای ماسالا", category: C.hot, price: 135000, description: "چای سیاه با ادویه‌های هندی، دارچین، هل و شیر." },
  { name: "شیر عسل و دارچین", category: C.hot, price: 130000, description: "شیر داغ، عسل طبیعی و کمی دارچین؛ مناسب شب‌های سرد." },
  { name: "سیب‌دارچین گرم", category: C.hot, price: 135000, description: "شربت سیب تازه با دارچین و میخک." },

  // نوستالژی
  { name: "شیر کاکائو شیشه‌ای", category: C.nostalgia, price: 105000, popular: true, description: "همان طعم قدیمی، سرد و در بطری شیشه‌ای." },
  { name: "شربت آلبالو", category: C.nostalgia, price: 110000, description: "شربت آلبالوی خانگی با یخ و کمی گلاب." },
  { name: "پالوده شیرازی", category: C.nostalgia, price: 140000, popular: true, description: "فالوده‌ی نازک، آب‌لیمو، گلاب و یخ‌ریز." },
  { name: "بستنی سنتی زعفرانی", category: C.nostalgia, price: 135000, description: "بستنی زعفرانی با پسته و تکه‌های خامه‌ی یخ‌زده." },

  // نوشیدنی‌های سرد
  { name: "لیموناد نعناع", category: C.cold, price: 135000, popular: true, description: "لیموی تازه، نعناع و کمی عسل؛ خنک و شاداب.", image: u("photo-1556679343-c7306c1976bc") },
  { name: "ابر ماچا", category: C.cold, price: 165000, popular: true, description: "ماچای درجه‌ی تشریفاتی که آرام همزده می‌شود و با فوم سرد تکمیل می‌شود.", image: u("photo-1515823064-d6e0c04616a7") },
  { name: "آیس‌تی هلو", category: C.cold, price: 130000, description: "چای سیاه سردشده با عصاره‌ی هلو و برگ نعناع." },
  { name: "موهیتوی توت‌فرنگی", category: C.cold, price: 160000, description: "نعناع تازه، لیمو، توت‌فرنگی و آب گازدار؛ بدون الکل." },

  // دمنوش
  { name: "چای سبز یاس", category: C.herbal, price: 130000, description: "چای سبز برگ کامل و خوش‌عطر با نت‌های گلی لطیف.", image: u("photo-1544787219-7f47ccb76574") },
  { name: "دمنوش بهارنارنج و بابونه", category: C.herbal, price: 120000, popular: true, description: "ترکیبی آرام‌بخش برای پایان روز." },
  { name: "دمنوش به‌لیمو و زنجبیل", category: C.herbal, price: 130000, description: "گرم، گیاهی و مناسب روزهای سرماخوردگی." },
  { name: "دمنوش گل‌گاوزبان و دارچین", category: C.herbal, price: 120000, description: "عطری گرم و ملایم، بدون کافئین." },

  // کیک و دسر
  { name: "کوکی کره قهوه‌ای", category: C.dessert, price: 110000, popular: true, description: "لبه‌های طلایی، مغز نرم و تکه‌های شکلات تلخ.", image: u("photo-1499636136210-6f4ee915583e") },
  { name: "کیک لیمو و روغن زیتون", category: C.dessert, price: 165000, description: "کیک لیمویی نرم و لطیف که با کمی پودر قند تکمیل می‌شود.", image: u("photo-1578985545062-69928b1d9587") },
  { name: "چیزکیک نیویورکی", category: C.dessert, price: 195000, popular: true, description: "پنیر خامه‌ای مخملی روی پایه‌ی بیسکویتی، با سس توت.", image: u("photo-1533134242443-d4fd215305ad") },
  { name: "تیرامیسو", category: C.dessert, price: 190000, description: "لایه‌های بیسکویت قهوه‌ای، ماسکارپونه و کاکائو.", image: u("photo-1571877227200-a0d98ea607e9") },
  { name: "براونی گرم با بستنی", category: C.dessert, price: 200000, description: "براونی شکلاتی گرم با یک اسکوپ بستنی وانیلی.", image: u("photo-1606313564200-e75d5e30476c") },

  // قلیان
  { name: "قلیان دو سیب", category: C.hookah, price: 360000, popular: true, description: "کلاسیک و خوش‌عطر، با دودی نرم." },
  { name: "قلیان نعناع و لیمو", category: C.hookah, price: 375000, description: "خنک و شاداب؛ مناسب شب‌های تابستان." },
  { name: "قلیان بلوبری و یخ", category: C.hookah, price: 390000, description: "طعمی میوه‌ای با نسیمی از یخ." },

  // میان‌وعده و پیش‌غذا
  { name: "تست آووکادو", category: C.snack, price: 285000, popular: true, description: "نان خمیرترش، آووکادوی له‌شده، لیمو و پولک فلفل.", image: u("photo-1525351484163-7529414344d8") },
  { name: "بول گرانولا و توت‌ها", category: C.snack, price: 260000, description: "ماست یونانی، توت‌های فصلی، جو دوسر برشته و عسل.", image: u("photo-1494597564530-871f2b93ac55") },
  { name: "سیب‌زمینی ویژه با پنیر", category: C.snack, price: 195000, popular: true, description: "سیب‌زمینی سرخ‌کرده‌ی ترد با پنیر ذوب‌شده و جعفری.", image: u("photo-1573080496219-bb080dd4f877") },
  { name: "بال مرغ تند و ترد", category: C.snack, price: 240000, description: "بال‌های کریسپی با سس باربیکیو یا سس تند.", image: u("photo-1527477396000-e27163b481c2") },
  { name: "سوپ قارچ و خامه", category: C.snack, price: 170000, description: "سوپ مخملی قارچ، همراه با نان تست.", image: u("photo-1547592166-23ac45744acd") },

  // برگر
  { name: "کلاسیک برگر", category: C.burger, price: 315000, popular: true, description: "۱۸۰ گرم گوشت گوساله، کاهو، گوجه، خیارشور و سس مخصوص.", image: u("photo-1568901346375-23c9450c58cd") },
  { name: "چیزبرگر دوبل", category: C.burger, price: 390000, popular: true, description: "دو لایه گوشت، پنیر چدار ذوب‌شده و پیاز کاراملی.", image: u("photo-1550547660-d9450f859349") },
  { name: "برگر مرغ کریسپی", category: C.burger, price: 290000, description: "سینه‌ی مرغ ترد، کاهو و مایونز ادویه‌دار.", image: u("photo-1529042410759-befb1204b468") },
  { name: "برگر قارچ و پنیر سوئیسی", category: C.burger, price: 345000, description: "گوشت گریل‌شده، قارچ سوته و پنیر سوئیسی." },

  // پیتزا ایتالیایی
  { name: "مارگاریتا", category: C.italianPizza, price: 285000, popular: true, description: "خمیر نازک، سس گوجه، موزارلا و ریحان تازه.", image: u("photo-1513104890138-7c749659a591") },
  { name: "کواترو فورماجی", category: C.italianPizza, price: 345000, description: "ترکیب چهار پنیر: موزارلا، پارمزان، گورگونزولا و فونتینا." },
  { name: "پروشوتو و آرگولا", category: C.italianPizza, price: 375000, description: "ژامبون ایتالیایی، آرگولای تازه و پولک پارمزان." },

  // هالف مون
  { name: "هالف مون مرغ و قارچ", category: C.halfMoon, price: 270000, popular: true, description: "خمیر تاشده، مرغ گریل‌شده، قارچ و پنیر موزارلا." },
  { name: "هالف مون گوشت و پنیر", category: C.halfMoon, price: 300000, description: "گوشت چرخ‌کرده‌ی ادویه‌دار با پنیر پیتزا." },
  { name: "هالف مون پپرونی", category: C.halfMoon, price: 285000, description: "پپرونی، زیتون و پنیر فراوان." },

  // پیتزا آمریکایی
  { name: "پپرونی مخصوص", category: C.americanPizza, price: 330000, popular: true, description: "خمیر ضخیم، پنیر فراوان و پپرونی ترد.", image: u("photo-1565299624946-b28f40a0ae38") },
  { name: "پیتزا مخلوط", category: C.americanPizza, price: 345000, description: "ژامبون، قارچ، فلفل دلمه‌ای و زیتون." },
  { name: "پیتزا مرغ و قارچ", category: C.americanPizza, price: 320000, description: "مرغ گریل‌شده، قارچ و سس سفید." },

  // گریل
  { name: "استیک راسته", category: C.grill, price: 540000, popular: true, description: "۲۵۰ گرم راسته‌ی گوساله با سیب‌زمینی و سس قارچ.", image: u("photo-1544025162-d76694265947") },
  { name: "مرغ گریل با سبزیجات", category: C.grill, price: 375000, description: "سینه‌ی مرغ مزه‌دار با سبزیجات گریل‌شده.", image: u("photo-1555939594-58d7cb561ad1") },
  { name: "سالمون گریل", category: C.grill, price: 510000, description: "فیله‌ی سالمون با کره‌ی لیمو و سبزیجات فصل." },

  // استانبولی
  { name: "استانبولی مرغ و پنیر", category: C.istanbul, price: 255000, popular: true, description: "نان تنوری، مرغ گریل‌شده، پنیر و سس مخصوص.", image: u("photo-1626700051175-6818013e1d4f") },
  { name: "استانبولی گوشت", category: C.istanbul, price: 285000, description: "گوشت گوساله‌ی ادویه‌دار با سبزیجات تازه." },
  { name: "استانبولی سوسیس و قارچ", category: C.istanbul, price: 260000, description: "سوسیس گریل‌شده، قارچ سوته و پنیر." },

  // پاستا
  { name: "پنه آلفردو", category: C.pasta, price: 315000, popular: true, description: "خامه، پارمزان و مرغ گریل‌شده.", image: u("photo-1621996346565-e3dbc646d9a9") },
  { name: "اسپاگتی بولونز", category: C.pasta, price: 315000, description: "سس گوشت و گوجه که ساعت‌ها آرام پخته شده است.", image: u("photo-1551183053-bf91a1d81141") },
  { name: "پنه آرابیاتا", category: C.pasta, price: 290000, description: "سس گوجه‌ی تند با سیر و فلفل." },
  { name: "پاستا پستو", category: C.pasta, price: 300000, description: "ریحان تازه، مغز صنوبر و پارمزان." },

  // سالاد
  { name: "سالاد سزار", category: C.salad, price: 270000, popular: true, description: "کاهوی رومی، مرغ گریل‌شده، پارمزان و نان تست ترد.", image: u("photo-1546069901-ba9599a7e63c") },
  { name: "سالاد یونانی", category: C.salad, price: 255000, description: "خیار، گوجه، زیتون و پنیر فتا با روغن زیتون.", image: u("photo-1512621776951-a57141f2eefd") },
  { name: "سالاد کینوا و انار", category: C.salad, price: 280000, popular: true, description: "کینوا، انار، آووکادو و سس لیمو و عسل." },
  { name: "سالاد فصل", category: C.salad, price: 210000, description: "سبزیجات تازه‌ی روز با سس مخصوص." },

  // نوشیدنی
  { name: "نوشابه‌ی کلاسیک", category: C.drink, price: 75000, description: "قوطی ۳۳۰ میلی‌لیتری، سرد و گازدار.", image: u("photo-1581636625402-29b2a704ef13") },
  { name: "نوشابه بدون قند", category: C.drink, price: 75000, description: "همان طعم آشنا، بدون قند." },
  { name: "دوغ محلی", category: C.drink, price: 80000, popular: true, description: "دوغ کفی با نعناع خشک." },
  { name: "آب معدنی", category: C.drink, price: 45000, description: "بطری ۵۰۰ میلی‌لیتری." }
];

export const menuItems = items.map((item, i) => ({ id: i + 1, popular: false, ...item }));
