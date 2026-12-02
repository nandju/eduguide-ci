import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { categories, formatDate, getArticle, getArticles } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { ArticleCard } from "@/components/ArticleCard";

export const dynamicParams = false;

export function generateStaticParams() {
  const list = getArticles().map((a) => ({ slug: a.slug }));
  // Next exige au moins un paramètre en export statique : la page 404 prend le relais.
  return list.length ? list : [{ slug: "aucun-article" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Article introuvable", robots: { index: false } };
  return {
    ...pageMeta({ title: a.title, description: a.excerpt, path: `/actualites/${a.slug}`, image: a.image ?? undefined, type: "article" }),
    ...(a.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const others = getArticles().filter((x) => x.slug !== a.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/eduguide-logo-512.png` } },
    mainEntityOfPage: `${site.url}/actualites/${a.slug}`,
    ...(a.image ? { image: `${site.url}${a.image}` } : {}),
  };

  return (
    <>
      <article className="pt-[4.5rem]">
        <header className="bg-mist">
          <div className="container-x max-w-3xl py-12 sm:py-16">
            <Link href="/actualites" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-green hover:text-green-700">
              <ArrowLeft className="size-4" aria-hidden /> Toutes les actualités
            </Link>
            <p className="mt-6">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy ring-1 ring-line">{categories[a.category]}</span>
              {a.draft && <span className="ml-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Brouillon</span>}
            </p>
            <h1 className="mt-5 text-3xl leading-tight font-extrabold sm:text-[2.6rem]">{a.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{a.excerpt}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-2"><CalendarDays className="size-4" aria-hidden /><time dateTime={a.date}>{formatDate(a.date)}</time></span>
              <span className="flex items-center gap-2"><Clock className="size-4" aria-hidden />{a.readingMinutes} min de lecture</span>
            </p>
          </div>
        </header>
        {a.image && (
          <div className="container-x max-w-4xl">
            <div className="relative -mt-2 aspect-[16/9] overflow-hidden rounded-3xl">
              <Image src={a.image} alt={a.imageAlt} fill priority sizes="(max-width:900px) 100vw, 900px" className="object-cover" />
            </div>
          </div>
        )}
        <div className="container-x max-w-3xl py-12 sm:py-16">
          <div className="prose-article" dangerouslySetInnerHTML={{ __html: a.html }} />
        </div>
      </article>
      {others.length > 0 && (
        <section aria-labelledby="autres" className="bg-mist py-16">
          <div className="container-x">
            <h2 id="autres" className="text-2xl font-extrabold">À lire aussi</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {others.map((o) => <li key={o.slug}><ArticleCard a={o} /></li>)}
            </ul>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
