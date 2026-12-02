import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Newspaper } from "lucide-react";
import { categories, formatDate, type Article } from "@/lib/articles";
import { GeometricArt } from "./Photo";

export function ArticleCard({ a, headingLevel = "h3" }: { a: Article; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        {a.image ? (
          <Image src={a.image} alt={a.imageAlt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
        ) : (
          <GeometricArt tone={a.category === "concours" || a.category === "admissions" ? "green" : "navy"} />
        )}
        <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-navy shadow-sm">
          {categories[a.category]}
        </span>
        {a.draft && (
          <span className="absolute top-4 right-4 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Brouillon</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-sm text-muted">
          <CalendarDays className="size-4" aria-hidden />
          <time dateTime={a.date}>{formatDate(a.date)}</time>
        </p>
        <H className="mt-3 text-lg leading-snug font-extrabold">
          <Link href={`/actualites/${a.slug}`} className="after:absolute after:inset-0 hover:text-green">
            {a.title}
          </Link>
        </H>
        <p className="mt-2 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">{a.excerpt}</p>
      </div>
    </article>
  );
}

export function NewsEmptyState({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-dashed border-navy/20 bg-mist text-center ${compact ? "px-6 py-12" : "px-6 py-16 sm:py-20"}`}>
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-md">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-white text-green shadow-[var(--shadow-soft)]">
          <Newspaper className="size-7" aria-hidden />
        </span>
        <p className="mt-6 text-xl font-extrabold text-navy">Les premières actualités arrivent bientôt</p>
        <p className="mt-3 leading-relaxed text-muted">
          Conseils d&apos;orientation, calendriers des concours, admissions et formations : retrouvez ici prochainement les
          publications de l&apos;équipe Eduguide.
        </p>
        <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center font-bold text-green hover:text-green-700">
          Une question en attendant ? Écrivez-nous →
        </Link>
      </div>
    </div>
  );
}
