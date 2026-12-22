import fs from "fs";
import path from "path";
import { categories as seedCategories, products as seedProducts, type Category, type Product, type ProductTone } from "@/data/products";
import { articleCategorySeed, articleSeed } from "@/lib/articles-seed";

export type ArticleCategory = {
  slug: string;
  name: string;
  description: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  categorySlug: string;
  cover: string;
  coverAlt: string;
  publishedAt: string;
  published: boolean;
};

export type Content = {
  categories: Category[];
  products: Product[];
  articleCategories: ArticleCategory[];
  articles: Article[];
};

const filePath = path.join(process.cwd(), "data", "content.json");
const tones: ProductTone[] = ["navy", "bronze", "steel", "charcoal"];

function uniqueCategories(list: Category[]) {
  const seen = new Set<string>();
  return list.map((item, index) => {
    const base = item.slug.trim() || `category-${index + 1}`;
    let slug = base;
    if (seen.has(slug)) slug = `${base}-${index + 1}`;
    seen.add(slug);
    return {
      slug,
      name: item.name.trim(),
      description: item.description.trim(),
    };
  });
}

function seed(): Content {
  const categories = uniqueCategories(seedCategories);
  for (const product of seedProducts) {
    if (!categories.some((item) => item.slug === product.categorySlug)) {
      categories.push({
        slug: product.categorySlug,
        name: product.category,
        description: "این دسته از روی محصول موجود ساخته شده و توضیحش را می‌توانید در پنل کامل کنید.",
      });
    }
  }

  return {
    categories,
    products: seedProducts.map((product) => ({
      ...product,
      categorySlugs: product.categorySlugs?.length ? product.categorySlugs : [product.categorySlug],
    })),
    articleCategories: articleCategorySeed,
    articles: articleSeed,
  };
}

function isContent(value: unknown): value is Content {
  if (!value || typeof value !== "object") return false;
  const data = value as Content;
  return Array.isArray(data.products) && Array.isArray(data.categories) && Array.isArray(data.articles) && Array.isArray(data.articleCategories);
}

export function getContent(): Content {
  try {
    if (!fs.existsSync(filePath)) {
      const initial = seed();
      fs.writeFileSync(filePath, JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    const parsed: unknown = JSON.parse(fs.readFileSync(filePath, "utf8"));
    if (!isContent(parsed)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

function writeContent(data: Content) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

export function productCategorySlugs(product: Product) {
  return product.categorySlugs?.length ? product.categorySlugs : [product.categorySlug];
}

export function categoryName(categories: Category[], slug: string) {
  return categories.find((item) => item.slug === slug)?.name ?? slug;
}

export function publishedArticles(content = getContent()) {
  return content.articles
    .filter((item) => item.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticle(slug: string, includeDraft = false) {
  const content = getContent();
  return content.articles.find((item) => item.slug === slug && (includeDraft || item.published));
}

export function relatedArticles(slug: string) {
  const content = getContent();
  const current = content.articles.find((item) => item.slug === slug);
  if (!current) return [];
  const same = publishedArticles(content).filter((item) => item.slug !== slug && item.categorySlug === current.categorySlug);
  const rest = publishedArticles(content).filter((item) => item.slug !== slug && item.categorySlug !== current.categorySlug);
  return [...same, ...rest].slice(0, 3);
}

export function saveProduct(product: Product) {
  const data = getContent();
  const index = data.products.findIndex((item) => item.slug === product.slug);
  if (index === -1) data.products.unshift(product);
  else data.products[index] = product;
  writeContent(data);
}

export function deleteProduct(slug: string) {
  const data = getContent();
  data.products = data.products.filter((item) => item.slug !== slug);
  writeContent(data);
}

export function saveCategory(kind: "product" | "article", category: Category, previousSlug?: string) {
  const data = getContent();
  const list = kind === "product" ? data.categories : data.articleCategories;
  const key = previousSlug || category.slug;
  const index = list.findIndex((item) => item.slug === key);
  if (index === -1) {
    if (list.some((item) => item.slug === category.slug)) return "این شناسه قبلاً استفاده شده است.";
    list.push(category);
  } else {
    if (category.slug !== key && list.some((item) => item.slug === category.slug)) return "این شناسه قبلاً استفاده شده است.";
    list[index] = category;
    if (kind === "product" && category.slug !== key) {
      data.products = data.products.map((product) => {
        const slugs = productCategorySlugs(product).map((item) => (item === key ? category.slug : item));
        const primary = slugs[0] ?? product.categorySlug;
        return {
          ...product,
          categorySlugs: slugs,
          categorySlug: primary,
          category: data.categories.find((item) => item.slug === primary)?.name ?? product.category,
        };
      });
    }
    if (kind === "article" && category.slug !== key) {
      data.articles = data.articles.map((article) =>
        article.categorySlug === key ? { ...article, categorySlug: category.slug } : article,
      );
    }
  }
  if (kind === "product") {
    data.products = data.products.map((product) => {
      const slugs = productCategorySlugs(product);
      const primary = slugs[0] ?? product.categorySlug;
      return {
        ...product,
        categorySlug: primary,
        category: data.categories.find((item) => item.slug === primary)?.name ?? product.category,
      };
    });
  }
  writeContent(data);
  return "";
}

export function deleteCategory(kind: "product" | "article", slug: string) {
  const data = getContent();
  if (kind === "product" && data.products.some((item) => productCategorySlugs(item).includes(slug))) {
    return "این دسته به محصول وصل است. اول محصول‌ها را به دسته دیگری منتقل کنید.";
  }
  if (kind === "article" && data.articles.some((item) => item.categorySlug === slug)) {
    return "این دسته مقاله دارد. اول دسته مقاله‌ها را عوض کنید.";
  }
  if (kind === "product") data.categories = data.categories.filter((item) => item.slug !== slug);
  else data.articleCategories = data.articleCategories.filter((item) => item.slug !== slug);
  writeContent(data);
  return "";
}

export function saveArticle(article: Article) {
  const data = getContent();
  const index = data.articles.findIndex((item) => item.slug === article.slug);
  if (index === -1) data.articles.unshift(article);
  else data.articles[index] = article;
  writeContent(data);
}

export function deleteArticle(slug: string) {
  const data = getContent();
  data.articles = data.articles.filter((item) => item.slug !== slug);
  writeContent(data);
}

export function isTone(value: string): value is ProductTone {
  return tones.includes(value as ProductTone);
}
