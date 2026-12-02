import { Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Scene3D } from "@/components/three/Scene3D";
import { mainNav } from "@/lib/site";
import Link from "next/link";

export const metadata = { title: "Page introuvable", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-mist pt-[4.5rem]">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="container-x relative grid min-h-[80vh] items-center gap-8 py-16 md:grid-cols-2">
        <div>
          <p className="eyebrow">Erreur 404</p>
          <h1 className="h-display mt-4">Cette page s&apos;est égarée en chemin.</h1>
          <p className="lead mt-5 max-w-md">La page demandée n&apos;existe pas ou a été déplacée. Reprenons la bonne orientation.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" arrow>Retour à l&apos;accueil</Button>
            <Button href="/contact" variant="secondary">Nous contacter</Button>
          </div>
          <nav aria-label="Rubriques" className="mt-10">
            <p className="flex items-center gap-2 text-sm font-bold text-navy"><Compass className="size-4 text-green" aria-hidden />Rubriques du site</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {mainNav.slice(1).map((n) => (
                <li key={n.href}><Link href={n.href} className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy hover:border-green hover:text-green">{n.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="relative h-[320px] md:h-[480px]">
          <Scene3D variant="cap" className="absolute inset-0" />
        </div>
      </div>
    </section>
  );
}
