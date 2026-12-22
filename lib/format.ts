export function faDigits(value: string) {
  return value.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)] ?? digit);
}

export function faNum(value: number) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

export function formatPrice(value: number) {
  return `${new Intl.NumberFormat("fa-IR").format(value)} تومان`;
}

export function isEmpty(value?: string) {
  return !value || !value.trim();
}
