"use client";
import { useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Filtre par catégorie avec contrôles accessibles (pas de carrousel automatique). */
export function NewsList({
  items,
  categories,
}: {
  items: { slug: string; category: string; node: ReactNode }[];
  categories: { key: string; label: string }[];
}) {
  const [active, setActive] = useState<string>("all");
  const visible = active === "all" ? items : items.filter((i) => i.category === active);
  const btn = (key: string, label: string) => (
    <button
      key={key}
      type="button"
      aria-pressed={active === key}
      onClick={() => setActive(key)}
      className={cn(
        "min-h-10 rounded-full px-4 text-sm font-bold transition",
        active === key ? "bg-navy text-white" : "border border-line bg-white text-navy hover:border-green hover:text-green",
      )}
    >
      {label}
    </button>
  );
  return (
    <>
      <div role="group" aria-label="Filtrer par catégorie" className="flex flex-wrap gap-2">
        {btn("all", "Toutes")}
        {categories.map((c) => btn(c.key, c.label))}
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} article(s) affiché(s)</p>
      {visible.length > 0 ? (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((i) => <li key={i.slug}>{i.node}</li>)}
        </ul>
      ) : (
        <p className="mt-10 rounded-2xl bg-mist p-8 text-center text-muted">Aucun article dans cette catégorie pour le moment.</p>
      )}
    </>
  );
}
