export type ProductTone = "navy" | "bronze" | "steel" | "charcoal";

export type ProductOption = {
  id: string;
  label: string;
  price: number;
};

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  summary: string;
  description: string;
  uses: string[];
  features: string[];
  tone: ProductTone;
  featured?: boolean;
  specs: { label: string; value: string }[];
  /** مبلغ‌ها نمونه هستند تا سبد جمع‌شدنی باشد. قیمت قطعی فروش نیستند. */
  options: ProductOption[];
  images: ProductImage[];
  /** اگر خالی باشد، فقط categorySlug ملاک است. دستهٔ اول همان categorySlug است. */
  categorySlugs?: string[];
};

export type Category = {
  slug: string;
  name: string;
  description: string;
};

/** قیمت‌ها و نام بسته‌ها نمونه و قابل ویرایش‌اند. حجم واقعی بسته هنوز ثبت نشده است. */
export const samplePriceNote =
  "قیمت‌ها نمونه و قابل ویرایش‌اند و قیمت قطعی فروش نیستند. نوع و حجم بسته‌بندی واقعی هنوز ثبت نشده است.";

const blankSpecs = [
  { label: "گرید", value: "" },
  { label: "گرانروی", value: "" },
  { label: "استاندارد", value: "" },
  { label: "بسته‌بندی", value: "" },
];

const barrelImage: ProductImage = {
  src: "/brand/barrel.png",
  alt: "نمونه بشکه روغن مارو؛ این عکس اختصاصی همین کالا نیست",
};

type Draft = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  summary: string;
  uses: string[];
  tone: ProductTone;
  featured?: boolean;
  priceA: number;
  priceB: number;
  photo?: boolean;
};

function finalize(draft: Draft): Product {
  const { priceA, priceB, photo = true, ...rest } = draft;
  return {
    ...rest,
    description: `${draft.summary} این متن معرفی گروه کالا است و برگه فنی، موجودی یا قیمت قطعی را جایگزین نمی‌کند.`,
    features: draft.uses,
    specs: blankSpecs,
    images: photo ? [barrelImage] : [],
    options: [
      { id: "pack-a", label: "بسته نمونه الف", price: priceA },
      { id: "pack-b", label: "بسته نمونه ب", price: priceB },
    ],
  };
}

export const categories: Category[] = [
  {
    slug: "compressor",
    name: "روغن کمپرسور",
    description: "برای روانکاری کمپرسورهای هوای فشرده وکمپرس های گاز و کمپرس های تبریدی متناسب با نوع دستگاه.",
  },
  {
    slug: "hydraulic",
    name: "روغن هیدرولیک",
    description: "برای سیستم‌های انتقال نیروی هیدرولیک در ماشین‌آلات و خطوط صنعتی.",
  },
  {
    slug: "gear",
    name: " روغن دنده صنعتی",
    description: "برای جعبه‌دنده و مجموعه‌های چرخ‌دنده و گیربکس های صنعتی.",
  },
  // {
  //   slug: "grease",
  //   name: "گریس صنعتی",
  //   description: "برای یاتاقان، شاسی و نقاطی که روانکار جامد یا نیمه‌جامد لازم دارند.",
  // },
  {
    slug: "turbine",
    name: "روغن ترانسفورماتور",
    description: "انواع روغن های عایق الکتریکی جهت ترانسفورماتور ها",
  },
  {
    slug: "heat",
    name: "انتقال حرارت",
    description: "برای مدارهای بسته انتقال حرارت، (با پمپ) و انواع روغن حرارت دیفینل جهت صنایع پتروشیمی و نساجی.",
  },
  {
    slug: "metalworking",
    name: "ماشین‌کاری",
    description: "برای روانکاری و خنک‌کاری در براده‌برداری و اسلاید ماشین‌ابزار. انواع آب صابون ماشین کاری  سنتیتک و معدنی",
  },
  {
    slug: "engine",
    name: "موتور و گردشی",
    description: "برای موتورهای دیزل و موتورهای گازسور صنعتی و سیستم‌های روانکاری گردشی.",
  },
  {
    slug: "engine",
    name: "روغن های نساجی",
    description: "برای ماشبن آلات و فرایند تولید ریسندگی و نساجی و بافندگی. و چاپ و تکمیل",
  },
  {
    slug: "engine",
    name: "روغن و گیریس گیربکس های صنعتی",
    description: "برای گیربکس های صنعتی . و کوره های حرارتی",
  },
  {
    slug: "engine",
    name: "روغن  و گیریس کوره های صنعتی ",
    description: "روانکاری و حفاظت از فطعات در شرایط دمایی بالا.",
  },
  {
    slug: "heat",
    name: "روغن وکیوم",
    description: "انواع روغن های پمپ های خلا با کیفیت های بالا",
  },
  {
    slug: "heat",
    name: "روغن های زنجیر",
    description: "برای انواع سیستم های زنجیره ای در دماهای بسیار بالا.",
  },
  {
    slug: "heat",
    name: "روغن های توربین",
    description: "برای  انواع توربین های آب بخار و گاز و توربوکمپرسور ها در گرید های مختلف",
  },
  {
    slug: "heat",
    name: "روغن های توربین",
    description: "برای  انواع توربین های آب بخار و گاز و توربوکمپرسور ها در گرید های مختلف",
  },
];

const drafts: Draft[] = [
  {
    slug: "hydraulic-oil",
    name: "روغن هیدرولیک صنعتی",
    category: "روغن هیدرولیک",
    categorySlug: "hydraulic",
    summary: "روانکار سیستم‌های هیدرولیک تجهیزات صنعتی. گرید دقیق را باید با دفترچه تجهیز و شرایط کاری تطبیق داد.",
    uses: ["پرس و خطوط هیدرولیک", "ماشین‌آلات راه‌سازی و معدنی", "یونیت‌های هیدرولیک صنعتی"],
    tone: "navy",
    featured: true,
    priceA: 4_850_000,
    priceB: 620_000,
  },
  {
    slug: "gear-oil",
    name: "روغن دنده صنعتی",
    category: "روغن دنده",
    categorySlug: "gear",
    summary: "برای جعبه‌دنده‌هایی که سازنده، روغن دنده صنعتی مشخص کرده است. نوع فشارپذیر یا معمولی در مشخصات فنی ثبت می‌شود.",
    uses: ["گیربکس خطوط تولید", "دنده ماشین‌آلات سنگین", "مجموعه‌های کاهنده"],
    tone: "charcoal",
    featured: true,
    priceA: 5_200_000,
    priceB: 690_000,
  },
  {
    slug: "compressor-oil",
    name: "روغن کمپرسور",
    category: "روغن کمپرسور",
    categorySlug: "compressor",
    summary: "برای روانکاری کمپرسور. انتخاب آن به نوع کمپرسور، گاز و توصیه سازنده وابسته است.",
    uses: ["کمپرسور هوای اسکرو", "کمپرسور پیستونی", "ایستگاه‌های هوای فشرده"],
    tone: "steel",
    featured: true,
    priceA: 6_100_000,
    priceB: 780_000,
  },
  {
    slug: "industrial-grease",
    name: "گریس صنعتی",
    category: "گریس صنعتی",
    categorySlug: "grease",
    summary: "برای نقاطی که به‌جای روغن، گریس توصیه شده است. پایه صابون و درجه نفوذ هنوز ثبت نشده است.",
    uses: ["یاتاقان", "شاسی ماشین‌آلات", "نقاط گریس‌خور با دسترسی دوره‌ای"],
    tone: "bronze",
    featured: true,
    priceA: 3_400_000,
    priceB: 540_000,
    photo: false,
  },
  {
    slug: "turbine-oil",
    name: "روغن توربین",
    category: "روغن توربین",
    categorySlug: "turbine",
    summary: "گروه روغن توربین برای سیستم‌هایی که سازنده همین خانواده را مشخص کرده است. مشخصات اکسیداسیون و جداپذیری آب بعداً تکمیل می‌شود.",
    uses: ["توربین‌های صنعتی", "سیستم‌های روانکاری گردشی بزرگ"],
    tone: "navy",
    priceA: 7_800_000,
    priceB: 960_000,
  },
  {
    slug: "heat-transfer-oil",
    name: "روغن انتقال حرارت",
    category: "انتقال حرارت",
    categorySlug: "heat",
    summary: "سیال مدارهای انتقال حرارت. محدوده دما و سازگاری با مدار باید از داده واقعی محصول خوانده شود، نه از این متن.",
    uses: ["کوره‌ها و هیترهای غیرمستقیم", "مدارهای بسته روغن داغ"],
    tone: "bronze",
    priceA: 5_600_000,
    priceB: 740_000,
  },
  {
    slug: "metalworking-fluid",
    name: "روغن ماشین‌کاری",
    category: "ماشین‌کاری",
    categorySlug: "metalworking",
    summary: "برای روانکاری و خنک‌کاری فرایند براده‌برداری. محلول‌شونده یا خالص بودن آن هنوز ثبت نشده است.",
    uses: ["تراش و فرز", "برش فلز", "ماشین‌ابزار عمومی"],
    tone: "steel",
    priceA: 2_900_000,
    priceB: 410_000,
  },
  {
    slug: "slideway-oil",
    name: "روغن راهنمای ماشین‌ابزار",
    category: "ماشین‌کاری",
    categorySlug: "metalworking",
    summary: "برای ریل و اسلاید ماشین‌ابزار، جایی که چسبندگی فیلم روغن و حرکت نرم میز مهم است.",
    uses: ["ریل ماشین‌ابزار", "میز دستگاه", "راهگاه‌های کشویی"],
    tone: "charcoal",
    priceA: 3_150_000,
    priceB: 460_000,
  },
  {
    slug: "diesel-engine-oil",
    name: "روغن موتور دیزل صنعتی",
    category: "موتور و گردشی",
    categorySlug: "engine",
    summary: "برای موتورهای دیزل ثابت و ماشین‌آلات. سطح کارایی و گرانروی باید مطابق سازنده موتور ثبت شود.",
    uses: ["دیزل ژنراتور", "ماشین‌آلات عمرانی", "موتورهای ثابت صنعتی"],
    tone: "navy",
    priceA: 4_400_000,
    priceB: 580_000,
  },
  {
    slug: "circulating-oil",
    name: "روغن گردشی",
    category: "موتور و گردشی",
    categorySlug: "engine",
    summary: "برای سیستم‌های روانکاری گردشی که چند نقطه را از یک مخزن تغذیه می‌کنند.",
    uses: ["سیستم گردشی کارخانه", "یاتاقان‌های روغن‌کاری متمرکز"],
    tone: "steel",
    priceA: 3_750_000,
    priceB: 510_000,
  },
];

export const products: Product[] = drafts.map(finalize);

export function getProduct(slug: string) {
  return products.find((item) => item.slug === slug);
}

export function lowestPrice(product: Product) {
  return Math.min(...product.options.map((item) => item.price));
}

export function optionById(product: Product, optionId: string) {
  return product.options.find((item) => item.id === optionId) ?? product.options[0];
}

export function relatedProducts(slug: string) {
  const current = getProduct(slug);
  if (!current) return [];
  const same = products.filter((item) => item.categorySlug === current.categorySlug && item.slug !== slug);
  const rest = products.filter((item) => item.slug !== slug && item.categorySlug !== current.categorySlug);
  return [...same, ...rest].slice(0, 3);
}
