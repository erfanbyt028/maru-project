"use server";

import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { Product, ProductTone } from "@/data/products";
import {
  adminConfigured,
  createSessionToken,
  secretsMatch,
  sessionCookie,
  verifySessionToken,
  ADMIN_COOKIE,
} from "@/lib/auth";
import {
  deleteArticle,
  deleteCategory,
  deleteProduct,
  getContent,
  isTone,
  saveArticle,
  saveCategory,
  saveProduct,
  type Article,
} from "@/lib/content";

export type FormState = { error: string };

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const attempts = new Map<string, { count: number; reset: number }>();

async function assertAdmin() {
  const jar = await cookies();
  const ok = await verifySessionToken(jar.get(ADMIN_COOKIE)?.value);
  if (!ok) redirect("/admin/login");
}

function clean(value: FormDataEntryValue | null, max: number) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function lines(value: FormDataEntryValue | null, max: number) {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, max);
}

function money(value: FormDataEntryValue | null) {
  const number = Number(String(value ?? "").replace(/,/g, "").trim());
  if (!Number.isFinite(number) || number < 0 || number > 1_000_000_000_000) return null;
  return Math.round(number);
}

function safeMediaPath(value: string) {
  if (!value) return "";
  if (value.includes("..") || value.includes("\\") || !value.startsWith("/")) return "";
  if (value.startsWith("/uploads/") || value.startsWith("/brand/")) return value;
  return "";
}

function refresh(paths: string[]) {
  for (const item of paths) revalidatePath(item);
  revalidatePath("/", "layout");
}

export async function loginAction(_state: FormState, formData: FormData): Promise<FormState> {
  if (!adminConfigured()) {
    return { error: "ورود غیرفعال است. ADMIN_PASSWORD و ADMIN_SECRET را در فایل محیطی بگذارید." };
  }

  const headerList = await headers();
  const ip = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.reset > now && current.count >= 8) {
    return { error: "تلاش‌های ورود زیاد شده است. چند دقیقه بعد دوباره امتحان کنید." };
  }
  if (!current || current.reset <= now) attempts.set(ip, { count: 0, reset: now + 10 * 60 * 1000 });

  const username = clean(formData.get("username"), 80);
  const password = String(formData.get("password") ?? "");
  const expectedUser = process.env.ADMIN_USER || "admin";
  const expectedPass = process.env.ADMIN_PASSWORD || "";
  console.log("ADMIN_USER:", process.env.ADMIN_USER);
console.log("ADMIN_PASSWORD:", process.env.ADMIN_PASSWORD);
console.log("USERNAME:", username);
console.log("USER_MATCH:", await secretsMatch(username, expectedUser));
console.log("PASS_MATCH:", await secretsMatch(password, expectedPass));
  const userOk = await secretsMatch(username, expectedUser);
  const passOk = await secretsMatch(password, expectedPass);
  if (!userOk || !passOk) {
    const bucket = attempts.get(ip);
    if (bucket) bucket.count += 1;
    return { error: "نام کاربری یا رمز عبور نادرست است." };
  }

  attempts.delete(ip);
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, await createSessionToken(), sessionCookie);
  redirect("/admin");
}

export async function logoutAction() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

export async function uploadImageAction(formData: FormData) {
  await assertAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "فایلی انتخاب نشده است." };
  if (file.size > 2_000_000) return { error: "حجم تصویر باید کمتر از ۲ مگابایت باشد." };
  const types: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
  const ext = types[file.type];
  if (!ext) return { error: "فقط تصویر JPG، PNG یا WEBP مجاز است." };

  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return { path: `/uploads/${name}` };
}

export async function saveProductAction(_state: FormState, formData: FormData): Promise<FormState> {
  await assertAdmin();
  const content = getContent();
  const original = clean(formData.get("originalSlug"), 80);
  const slug = clean(formData.get("slug"), 80);
  const name = clean(formData.get("name"), 140);
  const summary = clean(formData.get("summary"), 400);
  const description = String(formData.get("description") ?? "").trim().slice(0, 4000);
  const tone = clean(formData.get("tone"), 20);
  const categorySlugs = formData.getAll("categorySlugs").map((item) => String(item)).filter(Boolean);

  if (!slugPattern.test(slug)) return { error: "شناسه محصول فقط حروف کوچک انگلیسی، عدد و خط تیره باشد." };
  if (name.length < 2) return { error: "نام محصول را بنویسید." };
  if (summary.length < 10) return { error: "خلاصه محصول را کامل‌تر بنویسید." };
  if (!isTone(tone)) return { error: "رنگ کارت معتبر نیست." };
  if (categorySlugs.length === 0 || categorySlugs.some((item) => !content.categories.some((category) => category.slug === item))) {
    return { error: "حداقل یک دسته معتبر انتخاب کنید." };
  }
  if (original !== slug && content.products.some((item) => item.slug === slug)) {
    return { error: "این شناسه برای محصول دیگری استفاده شده است." };
  }

  const options = [0, 1]
    .map((index) => {
      const label = clean(formData.get(`optionLabel${index}`), 80);
      const price = money(formData.get(`optionPrice${index}`));
      const id = clean(formData.get(`optionId${index}`), 40) || `pack-${index + 1}`;
      return { id, label, price };
    })
    .filter((item) => item.label && item.price !== null) as { id: string; label: string; price: number }[];

  if (options.length === 0) return { error: "حداقل یک بسته با نام و قیمت نمونه لازم است." };

  const specs = [0, 1, 2, 3].map((index) => ({
    label: clean(formData.get(`specLabel${index}`), 40) || "مشخصه",
    value: clean(formData.get(`specValue${index}`), 80),
  }));

  const image = safeMediaPath(clean(formData.get("image"), 200));
  const imageAlt = clean(formData.get("imageAlt"), 180);
  if (String(formData.get("image") ?? "").trim() && !image) {
    return { error: "مسیر تصویر باید داخل /uploads یا /brand باشد." };
  }

  const primary = categorySlugs[0];
  const product: Product = {
    slug,
    name,
    category: content.categories.find((item) => item.slug === primary)?.name ?? primary,
    categorySlug: primary,
    categorySlugs,
    summary,
    description: description || summary,
    uses: lines(formData.get("uses"), 8),
    features: lines(formData.get("features"), 8),
    tone: tone as ProductTone,
    featured: formData.get("featured") === "on",
    specs,
    options,
    images: image ? [{ src: image, alt: imageAlt || name }] : [],
  };

  if (original && original !== slug) deleteProduct(original);
  saveProduct(product);
  refresh(["/products", `/products/${slug}`, `/products/${original}`]);
  redirect("/admin/products?saved=1");
}

export async function deleteProductAction(formData: FormData) {
  await assertAdmin();
  const slug = clean(formData.get("originalSlug"), 80) || clean(formData.get("slug"), 80);
  deleteProduct(slug);
  refresh(["/products", `/products/${slug}`]);
  redirect("/admin/products?deleted=1");
}

export async function saveArticleAction(_state: FormState, formData: FormData): Promise<FormState> {
  await assertAdmin();
  const content = getContent();
  const original = clean(formData.get("originalSlug"), 80);
  const slug = clean(formData.get("slug"), 80);
  const title = clean(formData.get("title"), 160);
  const excerpt = clean(formData.get("excerpt"), 320);
  const body = String(formData.get("body") ?? "").trim().slice(0, 20000);
  const categorySlug = clean(formData.get("categorySlug"), 80);
  const publishedAt = clean(formData.get("publishedAt"), 10);
  const cover = safeMediaPath(clean(formData.get("cover"), 200));
  const coverAlt = clean(formData.get("coverAlt"), 180);

  if (!slugPattern.test(slug)) return { error: "شناسه مقاله فقط حروف کوچک انگلیسی، عدد و خط تیره باشد." };
  if (title.length < 4) return { error: "عنوان مقاله را بنویسید." };
  if (excerpt.length < 10) return { error: "خلاصه مقاله را بنویسید." };
  if (body.length < 40) return { error: "متن مقاله کوتاه است." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishedAt)) return { error: "تاریخ را به شکل ۲۰۲۶-۰۴-۰۱ وارد کنید." };
  if (!content.articleCategories.some((item) => item.slug === categorySlug)) return { error: "دسته مقاله را انتخاب کنید." };
  if (original !== slug && content.articles.some((item) => item.slug === slug)) return { error: "این شناسه برای مقاله دیگری است." };
  if (String(formData.get("cover") ?? "").trim() && !cover) return { error: "مسیر تصویر شاخص معتبر نیست." };

  const article: Article = {
    slug,
    title,
    excerpt,
    body,
    categorySlug,
    cover: cover || "/brand/barrel.jpg",
    coverAlt: coverAlt || title,
    publishedAt,
    published: formData.get("published") === "on",
  };

  if (original && original !== slug) deleteArticle(original);
  saveArticle(article);
  refresh(["/articles", `/articles/${slug}`, `/articles/${original}`]);
  redirect("/admin/articles?saved=1");
}

export async function deleteArticleAction(formData: FormData) {
  await assertAdmin();
  const slug = clean(formData.get("originalSlug"), 80) || clean(formData.get("slug"), 80);
  deleteArticle(slug);
  refresh(["/articles", `/articles/${slug}`]);
  redirect("/admin/articles?deleted=1");
}

export async function saveCategoryAction(_state: FormState, formData: FormData): Promise<FormState> {
  await assertAdmin();
  const kind = formData.get("kind") === "article" ? "article" : "product";
  const previous = clean(formData.get("previousSlug"), 80);
  const slug = clean(formData.get("slug"), 80);
  const name = clean(formData.get("name"), 80);
  const description = clean(formData.get("description"), 400);
  if (!slugPattern.test(slug)) return { error: "شناسه دسته فقط حروف کوچک انگلیسی، عدد و خط تیره باشد." };
  if (name.length < 2) return { error: "نام دسته را بنویسید." };
  const error = saveCategory(kind, { slug, name, description }, previous || undefined);
  if (error) return { error };
  refresh(kind === "product" ? ["/products"] : ["/articles"]);
  redirect(kind === "product" ? "/admin/categories?saved=1" : "/admin/article-categories?saved=1");
}

export async function deleteCategoryAction(formData: FormData) {
  await assertAdmin();
  const kind = formData.get("kind") === "article" ? "article" : "product";
  const slug = clean(formData.get("slug"), 80);
  const error = deleteCategory(kind, slug);
  const target = kind === "product" ? "/admin/categories" : "/admin/article-categories";
  if (error) redirect(`${target}?error=${encodeURIComponent(error)}`);
  refresh(kind === "product" ? ["/products"] : ["/articles"]);
  redirect(`${target}?deleted=1`);
}
