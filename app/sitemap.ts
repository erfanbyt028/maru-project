import type { MetadataRoute } from "next";
import { getContent, publishedArticles } from "@/lib/content";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const { products } = getContent();
  const staticRoutes = ["", "/about", "/products", "/articles", "/services", "/contact"].map((path) => ({
    url: `${origin}${path || "/"}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const productRoutes = products.map((product) => ({
    url: `${origin}/products/${product.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));
  const articleRoutes = publishedArticles().map((article) => ({
    url: `${origin}/articles/${article.slug}`,
    lastModified: article.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...staticRoutes, ...productRoutes, ...articleRoutes];
}
