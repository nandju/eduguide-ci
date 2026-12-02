import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Scene3D } from "./three/Scene3D";
import type { SceneVariant } from "./three/scenes";
import { Photo } from "./Photo";
import type { PhotoKey } from "@/lib/assets";

export function PageHero({
  n,
  eyebrow,
  title,
  intro,
  anchors,
  scene = "shapes",
  photo,
  children,
}: {
  n: string;
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  anchors?: { id: string; label: string }[];
  scene?: SceneVariant;
  /** Photographie à la place de la scène 3D */
  photo?: PhotoKey;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-mist pt-[4.5rem]">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="absolute -top-40 -right-40 size-[34rem] rounded-full bg-green/10 blur-3xl" />
      <div className="container-x relative grid items-center gap-8 py-14 md:grid-cols-12 md:py-20 lg:py-24">
        <div className="md:col-span-7">
          <nav aria-label="Fil d'Ariane" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-muted">
              <li><Link href="/" className="hover:text-navy">Accueil</Link></li>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="font-semibold text-navy">{eyebrow}</li>
            </ol>
          </nav>
          <p className="eyebrow">{n} — {eyebrow}</p>
          <h1 className="h-display mt-4">{title}</h1>
          <p className="lead mt-5 max-w-xl">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {photo ? (
          <div className="relative md:col-span-5">
            <Photo photo={photo} priority position="50% 20%" className="aspect-[4/3] w-full shadow-[var(--shadow-lift)] md:aspect-[4/5] lg:aspect-[1/1]" sizes="(max-width:768px) 100vw, 40vw" />
            <Scene3D variant="shapes" className="absolute -inset-10 hidden md:block" />
          </div>
        ) : (
          <div className="relative hidden h-[340px] md:col-span-5 md:block lg:h-[400px]">
            <Scene3D variant={scene} className="absolute inset-0" />
          </div>
        )}
      </div>
      {anchors && anchors.length > 0 && (
        <nav aria-label="Sur cette page" className="relative border-t border-line bg-white/70 backdrop-blur">
          <div className="container-x flex items-center gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
            <span className="shrink-0 pr-2 text-xs font-bold tracking-widest text-muted uppercase">Sur cette page</span>
            {anchors.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy transition hover:border-green hover:text-green"
              >
                {a.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </section>
  );
}
