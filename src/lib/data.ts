export type Color = { name: string; hex: string };

export type Category = {
  slug: string;
  name: string;
  en: string;
  image: string;
  blurb: string;
  sub: string[];
  /**
   * The cut-out garment photo that hangs on the home-page rail for this category.
   * src: transparent WebP whose top edge is the hanger hook · w/h: pixel size ·
   * hook: x of the hook tip (0–1) · width: display width in rail units · tag: label.
   */
  rail: { src: string; w: number; h: number; hook: number; width: number; tag: string };
};

export type Review = {
  name: string;
  city: string;
  rating: number;
  date: string;
  text: string;
  size?: string;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  en: string;
  category: string;
  price: number;
  oldPrice?: number;
  colors: Color[];
  sizes: string[];
  material: string;
  images: string[];
  rating: number;
  reviews: number;
  sold: number;
  isNew?: boolean;
  isBest?: boolean;
  deal?: { hours: number; stock: number; sold: number };
  short: string;
  description: string;
  details: string[];
  care: string[];
};

export const COLORS = {
  black: { name: "مشکی", hex: "#1d1c1b" },
  cream: { name: "شیری", hex: "#ece4d6" },
  oat: { name: "کرم", hex: "#d6c7ae" },
  mocha: { name: "موکا", hex: "#6f5444" },
  brown: { name: "قهوه‌ای", hex: "#553c2e" },
  camel: { name: "شتری", hex: "#b4875c" },
  grey: { name: "طوسی ملانژ", hex: "#9d9b98" },
  charcoal: { name: "ذغالی", hex: "#3b3b3d" },
  navy: { name: "سرمه‌ای", hex: "#28324c" },
  sage: { name: "سبز مریمی", hex: "#8c9a80" },
  olive: { name: "زیتونی", hex: "#5d6142" },
  dustypink: { name: "صورتی چرک", hex: "#d4a3a0" },
  lilac: { name: "یاسی", hex: "#b4a4c8" },
  babyblue: { name: "آبی آسمانی", hex: "#a9c1d9" },
  burgundy: { name: "زرشکی", hex: "#6b2430" },
  mint: { name: "نعنایی", hex: "#b8d4c4" },
  pink: { name: "صورتی", hex: "#f2a9c4" },
  red: { name: "قرمز", hex: "#b3202a" },
  mustard: { name: "خردلی", hex: "#d8a41f" },
  plum: { name: "بادمجانی", hex: "#5b1f4a" },
  taupe: { name: "خاکی", hex: "#a79c93" },
} satisfies Record<string, Color>;

export const MATERIALS = ["دورس پنبه", "دورس کرکی", "نخ پنبه", "اکریلیک ترک", "چرم مصنوعی", "پاراشوت", "لاکرا", "فلیس"] as const;

export const FREE_SIZE = "فری‌سایز";
export const SIZES = [FREE_SIZE, "S", "M", "L", "XL"] as const;

export const categories: Category[] = [
  {
    slug: "hoodies",
    name: "هودی و دورس",
    en: "Hoodies & Sweats",
    image: "/img/p/mango-hoodie-1.webp",
    blurb: "دورس پنبه‌ی ترک، گرم و نرم",
    sub: ["هودی", "نیم‌زیپ", "دورس باکسی", "دورس بغل‌چاک"],
    rail: { src: "/img/rail/hoodies.webp", w: 765, h: 1100, hook: 0.5071, width: 340, tag: "هودی و دورس" },
  },
  {
    slug: "tees",
    name: "تیشرت و کراپ",
    en: "Tees & Crops",
    image: "/img/p/basic-crop-tee-1.webp",
    blurb: "پایه‌ی هر استایل روزانه",
    sub: ["تیشرت اورسایز", "کراپ", "آستین‌بلند کبریتی"],
    rail: { src: "/img/rail/tees.webp", w: 607, h: 1100, hook: 0.5633, width: 310, tag: "تیشرت" },
  },
  {
    slug: "knitwear",
    name: "بافت",
    en: "Knitwear",
    image: "/img/p/heritage-knit-1.webp",
    blurb: "نخ اکریلیک ترک، برای روزهای سرد",
    sub: ["بافت سنتی", "بافت یقه‌دار", "کاردیگان"],
    rail: { src: "/img/rail/knitwear.webp", w: 674, h: 1100, hook: 0.4648, width: 330, tag: "بافت" },
  },
  {
    slug: "outerwear",
    name: "کاپشن و وست",
    en: "Outerwear",
    image: "/img/p/leather-knit-hood-jacket-1.webp",
    blurb: "لایه‌ی آخر، امضای استایل",
    sub: ["کاپشن چرم", "وست پاراشوت", "پافر"],
    rail: { src: "/img/rail/outerwear.webp", w: 804, h: 1100, hook: 0.4958, width: 340, tag: "کاپشن" },
  },
  {
    slug: "joggers",
    name: "جاگر و شلوار",
    en: "Joggers & Pants",
    image: "/img/p/wide-leg-sweatpants-1.webp",
    blurb: "راحتی تمام‌روز، از خانه تا خیابان",
    sub: ["جاگر", "شلوار بگ", "کارگو"],
    rail: { src: "/img/rail/joggers.webp", w: 533, h: 1100, hook: 0.4941, width: 290, tag: "شلوار" },
  },
  {
    slug: "leggings",
    name: "لگ و ست ورزشی",
    en: "Leggings & Sets",
    image: "/img/p/sport-set-1.webp",
    blurb: "کشسان، خوش‌فرم، همراه تمرین",
    sub: ["لگ کمرپهن", "ست ورزشی"],
    rail: { src: "/img/rail/leggings.webp", w: 474, h: 1100, hook: 0.5018, width: 262, tag: "لگ" },
  },
];

const careKnit = [
  "شستشو با آب سرد (حداکثر ۳۰ درجه) و پشت‌ورو",
  "از سفیدکننده استفاده نشود",
  "خشک کردن به‌صورت خوابیده، دور از نور مستقیم",
  "اتو با حرارت ملایم از پشت پارچه",
];

type Seed = Omit<Product, "id" | "description" | "details" | "care" | "images"> & {
  details?: string[];
  /** Number of photos in public/img/p/<slug>-N.webp */
  shots: number;
};

const C = COLORS;

/*
 * `real: true` in the comments below marks products taken from the shop's own
 * Instagram posts (name, specs and photo are theirs). The rest are similar items
 * with free-licence stock photos (Pexels / Unsplash) as placeholders.
 */
const seeds: Seed[] = [
  /* ── هودی و دورس ─────────────────────────────── */
  {
    // real
    slug: "mango-hoodie",
    name: "هودی منگو",
    en: "Mango Hoodie",
    category: "hoodies",
    price: 1_890_000,
    oldPrice: 2_150_000,
    colors: [C.pink, C.cream, C.black, C.grey, C.sage, C.lilac],
    sizes: [FREE_SIZE],
    material: "دورس پنبه",
    shots: 2,
    rating: 4.9,
    reviews: 142,
    sold: 486,
    isBest: true,
    deal: { hours: 10, stock: 60, sold: 41 },
    short: "هودی کراپ دورس پنبه با کلاه و بند؛ فری‌سایز، قد ۵۵ سانتی‌متر، در ۶ رنگ.",
    details: ["جنس: دورس پنبه", "فری‌سایز، فرم کراپ و گشاد", "قد: ۵۵ سانتی‌متر", "کلاه با بند", "۶ رنگ"],
  },
  {
    // real
    slug: "wild-half-zip",
    name: "نیم‌زیپ وایلد",
    en: "Wild Half-Zip",
    category: "hoodies",
    price: 2_150_000,
    colors: [C.cream, C.black, C.mocha, C.grey, C.navy, C.dustypink],
    sizes: [FREE_SIZE],
    material: "دورس پنبه",
    shots: 2,
    rating: 4.8,
    reviews: 67,
    sold: 214,
    isNew: true,
    short: "نیم‌زیپ یقه‌دار دورس پنبه‌ی ترک با گلدوزی روی سینه؛ فری‌سایز، قد ۶۰ سانتی‌متر.",
    details: ["جنس: دورس پنبه‌ی ترک", "فری‌سایز", "قد: ۶۰ سانتی‌متر", "یقه‌ی برگردان با زیپ فلزی", "گلدوزی روی سینه", "۶ رنگ"],
  },
  {
    // real
    slug: "boxy-fleece-sweat",
    name: "دورس باکسی کرکی",
    en: "Boxy Fleece Sweat",
    category: "hoodies",
    price: 1_690_000,
    colors: [C.burgundy, C.black, C.grey, C.oat],
    sizes: [FREE_SIZE],
    material: "دورس کرکی",
    shots: 2,
    rating: 4.8,
    reviews: 93,
    sold: 302,
    isBest: true,
    short: "دورس باکسی داخل کرک با یقه‌ی گرد و چاپ روی سینه؛ قد ۶۰ سانتی‌متر با ضمانت شستشو.",
    details: ["جنس: پنبه با داخل کرک", "فرم باکسی، فری‌سایز", "قد: ۶۰ سانتی‌متر", "ضمانت شستشو", "رنگ‌ها مطابق عکس"],
  },
  {
    // real
    slug: "side-slit-dors",
    name: "دورس بغل‌چاک",
    en: "Side-Slit Sweat",
    category: "hoodies",
    price: 1_450_000,
    colors: [C.cream, C.black, C.grey, C.sage, C.dustypink, C.babyblue],
    sizes: [FREE_SIZE],
    material: "دورس پنبه",
    shots: 2,
    rating: 4.9,
    reviews: 118,
    sold: 433,
    isBest: true,
    short: "دورس اورسایز با چاک‌های کناری؛ پنبه‌ی خارجی، قد ۵۵ سانتی‌متر، ۶ رنگ.",
    details: ["جنس: دورس پنبه‌ی خارجی", "فرم اورسایز، فری‌سایز", "قد: ۵۵ سانتی‌متر", "چاک کناری", "۶ رنگ"],
  },

  /* ── تیشرت و کراپ ─────────────────────────────── */
  {
    slug: "basic-crop-tee",
    name: "کراپ تیشرت بیسیک",
    en: "Basic Crop Tee",
    category: "tees",
    price: 690_000,
    oldPrice: 790_000,
    colors: [C.black, C.cream, C.lilac],
    sizes: [FREE_SIZE],
    material: "نخ پنبه",
    shots: 1,
    rating: 4.7,
    reviews: 74,
    sold: 268,
    deal: { hours: 6, stock: 50, sold: 37 },
    short: "کراپ تیشرت نخ پنبه با فرم باکسی؛ ست‌شدنی با جاگر و شلوار بگ.",
  },
  {
    slug: "oversized-tee",
    name: "تیشرت اورسایز بیسیک",
    en: "Basic Oversized Tee",
    category: "tees",
    price: 890_000,
    colors: [C.black, C.mustard],
    sizes: [FREE_SIZE],
    material: "نخ پنبه",
    shots: 2,
    rating: 4.6,
    reviews: 29,
    sold: 97,
    isNew: true,
    short: "تیشرت اورسایز نخ پنبه با سرشانه‌ی افتاده و قد بلند.",
  },
  {
    slug: "ribbed-long-crop",
    name: "کراپ آستین‌بلند کبریتی",
    en: "Ribbed Long-Sleeve Crop",
    category: "tees",
    price: 790_000,
    colors: [C.burgundy, C.sage, C.black],
    sizes: [FREE_SIZE],
    material: "نخ پنبه",
    shots: 2,
    rating: 4.8,
    reviews: 51,
    sold: 176,
    short: "کراپ آستین‌بلند کبریتی و جذب؛ زیر هودی و کاپشن یا تنها.",
  },

  /* ── بافت ─────────────────────────────────────── */
  {
    // real
    slug: "heritage-knit",
    name: "بافت سنتی",
    en: "Heritage Knit",
    category: "knitwear",
    price: 2_450_000,
    colors: [C.burgundy],
    sizes: [FREE_SIZE],
    material: "اکریلیک ترک",
    shots: 3,
    rating: 4.9,
    reviews: 57,
    sold: 189,
    isBest: true,
    short: "بافت یقه‌دار با نقش سنتی، نخ اکریلیک ترک؛ قد ۷۱ و سینه‌ی ۱۴۵ سانتی‌متر.",
    details: ["جنس: نخ اکریلیک ترک", "فری‌سایز", "قد: ۷۱ سانتی‌متر", "سینه: ۱۴۵ سانتی‌متر", "تک‌رنگ"],
  },
  {
    // real
    slug: "collared-rib-knit",
    name: "بافت یقه‌دار رینگی",
    en: "Collared Stripe Knit",
    category: "knitwear",
    price: 2_190_000,
    colors: [C.cream],
    sizes: [FREE_SIZE],
    material: "اکریلیک ترک",
    shots: 1,
    rating: 4.8,
    reviews: 33,
    sold: 112,
    isNew: true,
    short: "بافت راه‌راه یقه‌دار با یقه‌ی رنگی، نخ اکریلیک ترک؛ فری‌سایز.",
  },
  {
    slug: "button-cardigan",
    name: "کاردیگان دکمه‌دار",
    en: "Button Cardigan",
    category: "knitwear",
    price: 1_990_000,
    colors: [C.red, C.cream],
    sizes: [FREE_SIZE],
    material: "اکریلیک ترک",
    shots: 2,
    rating: 4.7,
    reviews: 41,
    sold: 138,
    short: "کاردیگان بافت درشت یقه‌هفت با دکمه؛ روی کراپ و تیشرت.",
  },

  /* ── کاپشن و وست ──────────────────────────────── */
  {
    // real
    slug: "leather-knit-hood-jacket",
    name: "کاپشن چرم کلاه دورس",
    en: "Leather Jacket, Knit Hood",
    category: "outerwear",
    price: 3_850_000,
    oldPrice: 4_400_000,
    colors: [C.black, C.brown, C.camel],
    sizes: [FREE_SIZE],
    material: "چرم مصنوعی",
    shots: 2,
    rating: 4.9,
    reviews: 62,
    sold: 205,
    isNew: true,
    deal: { hours: 16, stock: 30, sold: 22 },
    short: "کاپشن چرم کوتاه با کلاه دورس و زیپ فلزی؛ فری‌سایز در ۳ رنگ.",
    details: ["جنس: چرم مصنوعی", "کلاه: دورس", "فری‌سایز", "زیپ فلزی", "۳ رنگ"],
  },
  {
    // real
    slug: "parachute-vest",
    name: "وست پاراشوت",
    en: "Parachute Vest",
    category: "outerwear",
    price: 1_590_000,
    colors: [C.olive, C.black, C.cream],
    sizes: [FREE_SIZE],
    material: "پاراشوت",
    shots: 2,
    rating: 4.8,
    reviews: 48,
    sold: 167,
    isBest: true,
    short: "وست پاراشوت استرکشی با جیب‌های فلپ‌دار و بند تنظیم؛ فری‌سایز، قد ۵۰ سانتی‌متر.",
    details: ["جنس: پاراشوت", "استرکشی کامل", "فری‌سایز", "قد: ۵۰ سانتی‌متر", "جیب فلپ‌دار و بند تنظیم"],
  },
  {
    slug: "short-puffer",
    name: "پافر کوتاه",
    en: "Short Puffer",
    category: "outerwear",
    price: 3_250_000,
    colors: [C.cream, C.black],
    sizes: [FREE_SIZE],
    material: "پاراشوت",
    shots: 2,
    rating: 4.7,
    reviews: 26,
    sold: 84,
    isNew: true,
    short: "پافر کوتاه پاراشوت با لایه‌ی گرم و یقه‌ی ایستاده.",
  },

  /* ── جاگر و شلوار ─────────────────────────────── */
  {
    slug: "autumn-jogger",
    name: "جاگر دورس پاییزه",
    en: "Autumn Jogger",
    category: "joggers",
    price: 1_190_000,
    colors: [C.oat, C.black, C.grey],
    sizes: [FREE_SIZE],
    material: "دورس کرکی",
    shots: 2,
    rating: 4.9,
    reviews: 156,
    sold: 512,
    isBest: true,
    deal: { hours: 12, stock: 80, sold: 58 },
    short: "جاگر دورس داخل کرک با کمر کشی و بند؛ مچ کش‌باف، مناسب پاییز و زمستان.",
  },
  {
    slug: "wide-leg-sweatpants",
    name: "شلوار بگ دورس",
    en: "Wide-Leg Sweatpants",
    category: "joggers",
    price: 1_290_000,
    colors: [C.taupe, C.black],
    sizes: [FREE_SIZE],
    material: "دورس پنبه",
    shots: 2,
    rating: 4.8,
    reviews: 64,
    sold: 221,
    isNew: true,
    short: "شلوار بگ دورس با پاچه‌ی گشاد و کمر کشی بنددار.",
  },
  {
    slug: "parachute-cargo",
    name: "شلوار کارگو مچ‌دار",
    en: "Cargo Jogger",
    category: "joggers",
    price: 1_490_000,
    colors: [C.lilac, C.dustypink],
    sizes: [FREE_SIZE],
    material: "پاراشوت",
    shots: 2,
    rating: 4.6,
    reviews: 31,
    sold: 109,
    short: "کارگو با جیب‌های کناری، کمر کشی بنددار و مچ کشی.",
  },

  /* ── لگ و ست ورزشی ────────────────────────────── */
  {
    slug: "high-waist-leggings",
    name: "لگ ورزشی کمرپهن",
    en: "High-Waist Leggings",
    category: "leggings",
    price: 790_000,
    colors: [C.black],
    sizes: ["S", "M", "L", "XL"],
    material: "لاکرا",
    shots: 2,
    rating: 4.9,
    reviews: 131,
    sold: 467,
    isBest: true,
    short: "لگ لاکرا با کمر پهن و فرم‌دهنده؛ مناسب باشگاه و استفاده‌ی روزانه.",
  },
  {
    slug: "sport-set",
    name: "ست ورزشی نیم‌تنه و لگ",
    en: "Bra & Leggings Set",
    category: "leggings",
    price: 1_390_000,
    oldPrice: 1_590_000,
    colors: [C.dustypink, C.plum],
    sizes: ["S", "M", "L"],
    material: "لاکرا",
    shots: 2,
    rating: 4.8,
    reviews: 45,
    sold: 153,
    deal: { hours: 20, stock: 40, sold: 26 },
    short: "ست دوتکه‌ی نیم‌تنه و لگ کمرپهن، هم‌رنگ و کشسان.",
  },
];

const longDesc = (p: Pick<Seed, "short" | "material">) =>
  `${p.short} این محصول از گالری دی مد در گرگان انتخاب شده؛ جایی که پوشاک روزمره‌ی زنانه را با پارچه‌ی خوب و قیمت منصفانه کنار هم می‌گذاریم. جنس ${p.material} هم راحت است و هم بعد از شستشو فرمش را حفظ می‌کند. با جاگر، شلوار بگ یا لگ ست کنید تا یک استایل راحت و مرتب برای هر روز داشته باشید.`;


export const products: Product[] = seeds.map(({ shots, ...s }, i) => ({
  ...s,
  id: i + 1,
  images: Array.from({ length: shots }, (_, n) => `/img/p/${s.slug}-${n + 1}.webp`),
  description: longDesc(s),
  details: s.details ?? [
    `جنس: ${s.material}`,
    s.sizes.length === 1 ? s.sizes[0] : `سایزبندی: ${s.sizes.join(" تا ")}`,
    `${s.colors.length} رنگ`,
    "دوخت تمیز با سردوزی",
    "قابل تعویض تا ۷ روز",
  ],
  care: careKnit,
}));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const newArrivals = products.filter((p) => p.isNew);
export const bestSellers = [...products].filter((p) => p.isBest).sort((a, b) => b.sold - a.sold);
export const deals = products.filter((p) => p.deal);
export const discountPercent = (p: Product) =>
  p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;

export const productReviews: Review[] = [
  { name: "نگار رحیمی", city: "گرگان", rating: 5, date: "۱۲ آذر ۱۴۰۵", size: FREE_SIZE, text: "پارچه‌ی دورسش خیلی نرمه و بعد از شستشو هیچ تغییری نکرد. فری‌سایزش هم برای من که ۴۰ می‌پوشم عالی بود." },
  { name: "سارا محمدی", city: "تهران", rating: 5, date: "۳ آذر ۱۴۰۵", size: FREE_SIZE, text: "دو روزه به دستم رسید و رنگش دقیقاً همون رنگ پیج بود. اقساطی هم خریدم که خیلی راحت بود." },
  { name: "مهسا کریمی", city: "ساری", rating: 4, date: "۲۸ آبان ۱۴۰۵", size: "M", text: "فرمش اورسایز و خوش‌دوخته. فقط کمی بلندتر از انتظارم بود که با کراپ ست کردم." },
  { name: "الهام نوری", city: "مشهد", rating: 5, date: "۱۹ آبان ۱۴۰۵", size: FREE_SIZE, text: "سومین خریدم از دی مده و هر بار راضی‌تر. پشتیبانی دایرکت هم برای انتخاب رنگ کمکم کرد." },
];

export const testimonials = [
  { name: "نیلوفر احمدی", city: "گرگان", product: "هودی منگو", rating: 5, text: "پارچه‌ی دورسش واقعاً درجه‌یکه و رنگش بعد از چند بار شستن هنوز مثل روز اوله. فری‌سایزش هم خوب می‌شینه." },
  { name: "ترانه صالحی", city: "تهران", product: "نیم‌زیپ وایلد", rating: 5, text: "یقه‌ی ایستاده و زیپش خیلی شیکه. با جاگر طوسی ست کردم و هرجا رفتم پرسیدن از کجا خریدم." },
  { name: "پریا موسوی", city: "گنبد", product: "جاگر دورس پاییزه", rating: 5, text: "داخلش کرکیه و برای زمستون عالیه. مچ‌هاش کش نمی‌ده و فرمش رو حفظ می‌کنه." },
  { name: "شیدا کاظمی", city: "ساری", product: "کاپشن چرم کلاه دورس", rating: 5, text: "ترکیب چرم و کلاه دورس فوق‌العاده‌ست. با اسنپ‌پی قسطی خریدم و خیلی راحت بود." },
  { name: "رویا جعفری", city: "رشت", product: "دورس بغل‌چاک", rating: 4, text: "رنگ سفیدش رو گرفتم، خیلی تمیز و خوش‌فرمه. چاک‌های کنارش استایل رو قشنگ‌تر کرده." },
  { name: "آیدا فرهمند", city: "کرج", product: "بافت سنتی", rating: 5, text: "بافتش گرم و سنگینه ولی اذیت نمی‌کنه. دقیقاً همونی بود که توی پیج دیدم." },
  { name: "مریم یزدانی", city: "مشهد", product: "لگ ورزشی کمرپهن", rating: 5, text: "کمرش پهنه و موقع تمرین پایین نمی‌آد. جنسش هم نمای پشت نداره." },
  { name: "هانیه رضایی", city: "بندر ترکمن", product: "وست پاراشوت", rating: 5, text: "سبک و گرمه، روی هودی می‌پوشمش. استرکشیش خیلی تمیزه." },
];

export const store = {
  name: "دی مد",
  en: "DAY MODE",
  tagline: "بورس پوشاک زنانه",
  phone: "09216536174",
  phoneFa: "۰۹۲۱-۶۵۳-۶۱۷۴",
  mobile: "09216536174",
  mobileFa: "۰۹۲۱-۶۵۳-۶۱۷۴",
  email: "hello@daymode.ir",
  address: "گرگان، پاساژ هیرکان، طبقه همکف، واحد ۱۰۷",
  hours: "شنبه تا پنجشنبه ۱۰ صبح تا ۹ شب",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D9%BE%D8%A7%D8%B3%D8%A7%DA%98+%D9%87%DB%8C%D8%B1%DA%A9%D8%A7%D9%86+%DA%AF%D8%B1%DA%AF%D8%A7%D9%86",
  neshanUrl: "https://nshn.ir/",
  socials: {
    instagram: "https://www.instagram.com/day_mode_gallery",
    telegram: "https://t.me/daymode",
    bale: "https://ble.ir/daymode",
    whatsapp: "https://wa.me/989216536174",
  },
};
