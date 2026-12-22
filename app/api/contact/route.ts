import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact";
import { getContent } from "@/lib/content";

export async function POST(request: Request) {
  let body: Partial<ContactInput>;
  try {
    body = (await request.json()) as Partial<ContactInput>;
  } catch {
    return NextResponse.json({ ok: false, message: "قالب درخواست نامعتبر است." }, { status: 400 });
  }

  const input: ContactInput = {
    name: String(body.name ?? ""),
    company: String(body.company ?? ""),
    phone: String(body.phone ?? ""),
    email: String(body.email ?? ""),
    topic: String(body.topic ?? ""),
    subject: String(body.subject ?? ""),
    contactMethod: String(body.contactMethod ?? ""),
    product: String(body.product ?? ""),
    message: String(body.message ?? ""),
    website: String(body.website ?? ""),
  };

  if (input.website) {
    return NextResponse.json({
      ok: true,
      message: "درخواست بررسی شد.",
    });
  }

  const { products } = await getContent();
  const errors = validateContact(
    input,
    products.map((item) => item.slug),
  );
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "بعضی فیلدها نیاز به اصلاح دارند.", errors },
      { status: 422 },
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      "اطلاعات فرم درست است. در این نسخه هنوز به ایمیل یا سامانه داخلی مارو وصل نشده و جایی ذخیره نمی‌شود. بعد از اتصال، همین مسیر درخواست را می‌فرستد.",
  });
}
