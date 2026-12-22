export const topics = [
  { value: "solution", label: "راهکار صنعتی" },
  { value: "consult", label: "مشاوره" },
  { value: "purchase", label: "خرید" },
] as const;

export const contactMethods = [
  { value: "phone", label: "تماس تلفنی" },
  { value: "whatsapp", label: "واتساپ" },
  { value: "rubika", label: "روبیکا" },
  { value: "bale", label: "بله" },
] as const;

export type Topic = (typeof topics)[number]["value"];
export type ContactMethod = (typeof contactMethods)[number]["value"];

export type ContactInput = {
  name: string;
  company: string;
  phone: string;
  email: string;
  topic: string;
  subject: string;
  contactMethod: string;
  product: string;
  message: string;
  website?: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizePhone(value: string) {
  const digits = value
    .trim()
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[\s\-()]/g, "");
  if (digits.startsWith("+98")) return `0${digits.slice(3)}`;
  if (digits.startsWith("0098")) return `0${digits.slice(4)}`;
  return digits;
}

export function validateContact(input: ContactInput, productSlugs?: string[]): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const phone = normalizePhone(input.phone);
  const email = input.email.trim();
  const message = input.message.trim();
  const company = input.company.trim();
  const subject = input.subject.trim();

  if (name.length < 2) errors.name = "نام را کامل‌تر بنویسید.";
  else if (name.length > 80) errors.name = "نام طولانی است.";

  if (!/^0\d{10}$/.test(phone)) {
    errors.phone = "شماره را با صفر و ۱۱ رقم وارد کنید. نمونه: ۰۹۱۲۳۴۵۶۷۸۹";
  }

  if (email && !emailPattern.test(email)) errors.email = "ایمیل درست نیست.";
  if (email.length > 120) errors.email = "ایمیل طولانی است.";

  if (company.length > 120) errors.company = "نام شرکت طولانی است.";

  if (!topics.some((item) => item.value === input.topic)) {
    errors.topic = "نوع درخواست را انتخاب کنید.";
  }

  if (subject.length < 2) errors.subject = "موضوع درخواست را بنویسید.";
  else if (subject.length > 120) errors.subject = "موضوع طولانی است.";

  if (!contactMethods.some((item) => item.value === input.contactMethod)) {
    errors.contactMethod = "روش تماس را انتخاب کنید.";
  }

  if (input.product && productSlugs && !productSlugs.includes(input.product)) {
    errors.product = "محصول انتخاب‌شده در فهرست نیست.";
  }

  if (message.length < 10) errors.message = "حداقل ده نویسه بنویسید تا درخواست روشن باشد.";
  else if (message.length > 2000) errors.message = "متن درخواست بیش از حد طولانی است.";

  return errors;
}

export function isTopic(value: string | undefined): value is Topic {
  return topics.some((item) => item.value === value);
}

export function resolveTopic(value?: string): Topic {
  if (value === "quote") return "purchase";
  if (isTopic(value)) return value;
  return "consult";
}
