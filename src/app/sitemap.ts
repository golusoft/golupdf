import type { MetadataRoute } from "next";
import { tools, categories } from "@/data/tools";
import { posts } from "@/data/blog";
import { programmaticPages } from "@/data/programmatic";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();
  const staticPages = ["", "/tools", "/blog", "/tutorials", "/about", "/contact", "/privacy", "/terms", "/disclaimer"];
  return [
    ...staticPages.map((p) => ({
      url: `${base}${p || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1.0 : 0.7,
    })),
    ...tools.map((t) => ({
      url: `${base}/tools/${t.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: t.featured ? 0.9 : 0.8,
    })),
    ...categories.map((c) => ({
      url: `${base}/categories/${c}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...programmaticPages.map((p) => ({
      url: `${base}/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
