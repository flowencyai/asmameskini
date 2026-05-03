import type { MetadataRoute } from "next";
import { blogCategories, blogPosts } from "@/lib/blog-data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/cas-d-usage",
    "/blog",
    "/contact",
    "/politique-confidentialite",
    "/mentions-legales",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const articles: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const categories: MetadataRoute.Sitemap = blogCategories.map((c) => ({
    url: `${base}/blog/categorie/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticPages, ...categories, ...articles];
}
