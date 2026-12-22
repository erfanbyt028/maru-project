import { lowestPrice, samplePriceNote, type Category, type Product } from "@/data/products";
import type { Article } from "@/lib/content";
import { services } from "@/data/services";
import { site, socialLinks } from "@/data/site";
import { faDigits, formatPrice } from "@/lib/format";

const suggestions = ["شماره تماس", "فهرست محصولات", "سبد خرید", "ثبت درخواست"];

const stopWords = new Set(["روغن", "صنعتی", "مارو", "گروه", "محصول", "برای", "این", "های"]);

export type AssistantAnswer = {
  answer: string;
  suggestions: string[];
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function has(query: string, keys: string[]) {
  return keys.some((key) => query.includes(normalize(key)));
}

function productHits(query: string, products: Product[]) {
  return products.filter((product) => {
    const name = normalize(product.name);
    if (query.includes(name)) return true;
    return name
      .split(" ")
      .filter((word) => word.length >= 4 && !stopWords.has(word))
      .some((word) => query.includes(word));
  });
}

function describeProduct(slug: string, products: Product[]) {
  const product = products.find((item) => item.slug === slug);
  if (!product) return "";
  const priced = product.options.filter((option) => option.price > 0);
  const priceText =
    priced.length === 0
      ? "قیمتی برایش ثبت نشده است."
      : `قیمت نمونه از ${formatPrice(lowestPrice(product))} است. ${samplePriceNote}`;
  const specs = product.specs.every((spec) => !spec.value.trim())
    ? "مشخصات فنی مانند گرانروی و استاندارد هنوز خالی است."
    : `مشخصات ثبت‌شده: ${product.specs
        .filter((spec) => spec.value.trim())
        .map((spec) => `${spec.label} ${spec.value}`)
        .join("، ")}.`;
  return `${product.name} در گروه ${product.category} است. ${product.summary} ${priceText} ${specs}`;
}

export function answerQuestion(
  raw: string,
  catalog: { products: Product[]; categories: Category[]; articles: Article[] },
): AssistantAnswer {
  const { products, categories, articles } = catalog;
  const query = normalize(raw);
  if (query.length < 2) {
    return { answer: "سؤال را کمی روشن‌تر بنویسید.", suggestions };
  }

  if (has(query, ["سلام", "درود", "وقت بخیر"])) {
    return {
      answer:
        "سلام. از روی اطلاعات همین سایت جواب می‌دهم: محصولات، خدمات، تماس و سبد خرید. اگر چیزی ثبت نشده باشد همان را می‌گویم و حدس نمی‌زنم.",
      suggestions,
    };
  }

  if (has(query, ["تلفن", "شماره", "موبایل", "تماس با"])) {
    const numbers = site.phones.map((phone) => faDigits(phone)).join(" و ");
    return {
      answer: numbers
        ? `شماره‌های تماس مارو: ${numbers}. از موبایل می‌توانید مستقیم تماس بگیرید.`
        : "شماره تماس هنوز ثبت نشده است.",
      suggestions,
    };
  }

  if (has(query, ["ایمیل", "جیمیل", "email"])) {
    return {
      answer: site.email
        ? `ایمیل مارو: ${site.email}`
        : "آدرس ایمیل هنوز ثبت نشده است. تا آن زمان درخواست را از فرم تماس بفرستید.",
      suggestions: ["ثبت درخواست", "شماره تماس"],
    };
  }

  if (has(query, ["آدرس", "نشانی", "نقشه", "لوکیشن"])) {
    return {
      answer: site.address
        ? `نشانی: ${site.address}`
        : "نشانی هنوز ثبت نشده است. جای آن در صفحه تماس و پابرگ خالی مانده تا بعداً اضافه شود.",
      suggestions,
    };
  }

  if (has(query, ["اینستا", "روبیکا", "واتساپ", "واتس اپ", "بله", "شبکه"])) {
    const ready = socialReady();
    return {
      answer: ready
        ? ready
        : "جای روبیکا، واتساپ، بله و اینستاگرام در پابرگ هست، ولی لینک واقعی‌شان هنوز داده نشده و لینک ساختگی گذاشته نشده است.",
      suggestions,
    };
  }

  if (has(query, ["ساعت کار", "ساعات"])) {
    return {
      answer: site.hours ? `ساعات کاری: ${site.hours}` : "ساعات کاری هنوز ثبت نشده است.",
      suggestions,
    };
  }

  if (has(query, ["سبد", "پرداخت", "درگاه", "تسویه"])) {
    return {
      answer:
        "سبد خرید تعداد و جمع قیمت نمونه را نشان می‌دهد و بعد از تازه‌سازی صفحه می‌ماند. می‌توانید تعداد را عوض کنید یا کالا را حذف کنید. درگاه پرداخت ندارد.",
      suggestions: ["فهرست محصولات", "ثبت درخواست"],
    };
  }

  if (has(query, ["قیمت", "قیمت نمونه", "هزینه"])) {
    return {
      answer: `مبلغ روی کارت‌ها و سبد، قیمت نمونه است. ${samplePriceNote} برای قیمت قطعی از فرم تماس، نوع درخواست «خرید» را بفرستید.`,
      suggestions: ["ثبت درخواست", "فهرست محصولات"],
    };
  }

  if (has(query, ["مقاله", "وبلاگ", "آموزش"])) {
    const titles = articles.filter((item) => item.published).slice(0, 4).map((item) => item.title);
    return {
      answer: titles.length
        ? `مقاله‌های منتشرشده: ${titles.join("، ")}. در صفحه مقالات می‌توانید جست‌وجو و فیلتر کنید.`
        : "هنوز مقاله‌ای منتشر نشده است.",
      suggestions: ["فهرست محصولات"],
    };
  }

  const hits = productHits(query, products);
  if (hits.length === 1) {
    return { answer: describeProduct(hits[0].slug, products), suggestions: ["ثبت درخواست", "سبد خرید"] };
  }
  if (hits.length > 1 && hits.length <= 4) {
    return {
      answer: `چند مورد نزدیک پیدا شد: ${hits.map((item) => item.name).join("، ")}. برای جزئیات، صفحه همان محصول را باز کنید.`,
      suggestions: hits.slice(0, 3).map((item) => item.name),
    };
  }

  const category = categories.find((item) => query.includes(normalize(item.name)) || query.includes(normalize(item.slug)));
  if (category || has(query, ["محصول", "فهرست", "دسته"])) {
    if (category) {
      const names = products.filter((item) => item.categorySlug === category.slug).map((item) => item.name);
      return {
        answer: `${category.name}: ${category.description} موارد این گروه: ${names.join("، ")}.`,
        suggestions,
      };
    }
    return {
      answer: `گروه‌های محصول: ${categories.map((item) => item.name).join("، ")}.`,
      suggestions: categories.slice(0, 4).map((item) => item.name),
    };
  }

  if (has(query, ["خدمت", "تامین", "تأمین", "پخش", "مشاوره", "استعلام"])) {
    return {
      answer: services.map((service) => `${service.title}: ${service.summary}`).join(" "),
      suggestions: ["ثبت درخواست", "شماره تماس"],
    };
  }

  if (has(query, ["درباره", "ماروسپند", "کی هستید", "معرفی"])) {
    return {
      answer:
        "مارو نام تجاری ماروسپند صنعت است و در تأمین و پخش روغن‌های صنعتی کار می‌کند. متن نهایی درباره ما هنوز جداگانه داده نشده و آمار تأییدنشده در سایت نیامده است.",
      suggestions,
    };
  }

  if (has(query, ["فرم", "درخواست", "خرید", "راهکار"])) {
    return {
      answer:
        "از صفحه تماس می‌توانید راهکار صنعتی، مشاوره یا خرید را با نام، شماره، موضوع و توضیحات بفرستید. فرم فعلاً فقط اعتبارسنجی می‌شود و به ایمیل شرکت وصل نیست.",
      suggestions: ["شماره تماس"],
    };
  }

  return {
    answer:
      "این را در اطلاعات فعلی سایت پیدا نکردم و حدس نمی‌زنم. می‌توانید محصولات، تماس، خدمات یا سبد را بپرسید یا درخواست را در فرم تماس بنویسید.",
    suggestions,
  };
}

function socialReady() {
  const linked = socialLinks.filter((item) => item.href.trim());
  if (linked.length === 0) return "";
  return linked.map((item) => `${item.label}: ${item.href}`).join(" — ");
}
