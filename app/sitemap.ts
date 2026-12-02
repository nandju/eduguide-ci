import type { MetadataRoute } from "next";
import { mainNav, legalNav, site } from "@/lib/site";
import { getArticles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [...mainNav, ...legalNav].map((p) => ({
    url: `${site.url}${p.href === "/" ? "" : p.href}`,
    lastModified: now,
    changeFrequency: p.href === "/actualites" ? ("weekly" as const) : ("monthly" as const),
    priority: p.href === "/" ? 1 : p.href.startsWith("/mentions") || p.href.startsWith("/confid") ? 0.3 : 0.8,
  }));
  const articles = getArticles().filter((a) => !a.draft).map((a) => ({
    url: `${site.url}/actualites/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...pages, ...articles];
}
