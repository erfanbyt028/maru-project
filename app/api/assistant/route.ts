import { NextResponse } from "next/server";
import { answerQuestion } from "@/lib/assistant";
import { getContent } from "@/lib/content";

export async function POST(request: Request) {
  let message = "";
  try {
    const body = (await request.json()) as { message?: unknown };
    message = String(body.message ?? "").trim();
  } catch {
    return NextResponse.json({ ok: false, message: "قالب درخواست نامعتبر است." }, { status: 400 });
  }

  if (message.length < 2) {
    return NextResponse.json({ ok: false, message: "سؤال را بنویسید." }, { status: 400 });
  }
  if (message.length > 500) {
    return NextResponse.json({ ok: false, message: "سؤال طولانی است. آن را کوتاه‌تر بنویسید." }, { status: 400 });
  }

  const { products, categories, articles } = await getContent();
  const reply = answerQuestion(message, { products, categories, articles });
  return NextResponse.json({ ok: true, ...reply });
}
