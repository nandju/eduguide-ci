import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Actualités — CMS léger basé sur des fichiers Markdown (§6.7, §13).
 * Publier un article = ajouter un fichier .md dans /content/actualites
 * (voir docs/PUBLIER-UN-ARTICLE.md).
 */

export const categories = {
  orientation: "Orientation",
  concours: "Concours",
  admissions: "Admissions",
  formations: "Formations",
  conseils: "Conseils",
} as const;

export type CategoryKey = keyof typeof categories;

export type Article = {
  slug: string;
  title: string;
  date: string;
  category: CategoryKey;
  excerpt: string;
  image: string | null;
  imageAlt: string;
  draft: boolean;
  html: string;
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "content", "actualites");
const showDrafts = process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

function read(file: string): Article {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");
  const cat = (String(data.category || "orientation").toLowerCase() as CategoryKey);
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: String(data.title ?? slug),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
    category: cat in categories ? cat : "orientation",
    excerpt: String(data.excerpt ?? ""),
    image: data.image ? String(data.image) : null,
    imageAlt: String(data.imageAlt ?? data.title ?? ""),
    draft: Boolean(data.draft),
    html: marked.parse(content, { async: false }) as string,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

export function getArticles(): Article[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(read)
    .filter((a) => showDrafts || !a.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string): Article | null {
  return getArticles().find((a) => a.slug === slug) ?? null;
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(d);
}
