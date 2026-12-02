import { PageHero } from "@/components/PageHero";
import { ArticleCard, NewsEmptyState } from "@/components/ArticleCard";
import { NewsList } from "@/components/NewsList";
import { categories, getArticles } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Actualités",
  description: "Conseils d'orientation, concours, admissions et formations : les actualités éducatives publiées par Eduguide.",
  path: "/actualites",
});

export default function ActualitesPage() {
  const articles = getArticles();
  return (
    <>
      <PageHero
        n="07"
        eyebrow="Actualités"
        title="Conseils, concours et actualités éducatives"
        photo="actualites"
        intro="Orientation, concours, admissions, formations et conseils pratiques : suivez les publications de l'équipe Eduguide."
      />
      <section aria-label="Liste des articles" className="py-16 sm:py-24">
        <div className="container-x">
          {articles.length > 0 ? (
            <NewsList
              categories={Object.entries(categories).map(([key, label]) => ({ key, label }))}
              items={articles.map((a) => ({ slug: a.slug, category: a.category, node: <ArticleCard a={a} headingLevel="h2" /> }))}
            />
          ) : (
            <NewsEmptyState />
          )}
        </div>
      </section>
    </>
  );
}
