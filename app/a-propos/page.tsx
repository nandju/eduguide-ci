import { Target, Eye, ShieldCheck, Heart, Lightbulb, Users, Scale } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/Photo";
import { FinalCTA } from "@/components/FinalCTA";
import { team, history } from "@/lib/about";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "À propos",
  description: "Mission, vision, valeurs et histoire d'Eduguide, la plateforme d'information et d'orientation scolaires et professionnelles.",
  path: "/a-propos",
});

const values = [
  { icon: ShieldCheck, t: "Fiabilité", d: "Une information sérieuse, présentée avec rigueur." },
  { icon: Scale, t: "Accessibilité", d: "Rendre l'information compréhensible et accessible au plus grand nombre." },
  { icon: Heart, t: "Bienveillance", d: "Accompagner chaque parcours avec respect et écoute." },
  { icon: Lightbulb, t: "Innovation", d: "Utiliser la technologie au service de l'orientation." },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        n="06"
        eyebrow="À propos"
        title="Rendre l'orientation plus claire pour tous"
        intro="Eduguide est né d'une conviction : bien s'orienter commence par une information accessible, claire et fiable."
        anchors={[
          { id: "mission", label: "Mission & vision" },
          { id: "valeurs", label: "Valeurs" },
          { id: "histoire", label: "Histoire" },
          { id: "equipe", label: "Équipe" },
        ]}
      />

      <section id="mission" aria-label="Mission et vision" className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="grid gap-6">
            <Reveal className="card p-8">
              <Target className="size-8 text-green" aria-hidden />
              <h2 className="mt-5 text-2xl font-extrabold">Notre mission</h2>
              <p className="mt-3 leading-relaxed text-muted">
                Faciliter l&apos;accès à l&apos;information scolaire et professionnelle pour aider les élèves, les étudiants et
                leurs familles à faire des choix d&apos;orientation éclairés.
              </p>
            </Reveal>
            <Reveal delay={100} className="card p-8">
              <Eye className="size-8 text-green" aria-hidden />
              <h2 className="mt-5 text-2xl font-extrabold">Notre vision</h2>
              <p className="mt-3 leading-relaxed text-muted">
                Un parcours d&apos;orientation où chaque jeune dispose des repères nécessaires pour construire son projet
                d&apos;études et de carrière.
              </p>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <Photo photo="amphi" className="aspect-[4/5] w-full shadow-[var(--shadow-lift)]" />
          </Reveal>
        </div>
      </section>

      <section id="valeurs" aria-labelledby="v-title" className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Nos valeurs" title={<span id="v-title">Ce qui guide notre action</span>} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.t} delay={i * 70} className="card card-hover p-6">
                <span className="flex size-12 items-center justify-center rounded-xl bg-green-100 text-green">
                  <v.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-extrabold">{v.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="histoire" aria-labelledby="h-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Notre histoire" title={<span id="h-title">L&apos;origine du projet</span>} />
            <Reveal className="mt-8">
              <Photo photo="projet" className="aspect-[4/3] w-full" />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            {history.intro && (
              <Reveal>
                <p className="lead">{history.intro}</p>
              </Reveal>
            )}
            {history.milestones.length > 0 && (
              <ol className="mt-10 space-y-0 border-l-2 border-line">
                {history.milestones.map((m, i) => (
                  <Reveal as="li" key={m.title} delay={i * 80} className="relative pb-10 pl-8 last:pb-0">
                    <span aria-hidden className="absolute top-1 -left-[9px] size-4 rounded-full border-4 border-white bg-green shadow" />
                    <p className="text-sm font-bold text-green">{m.when}</p>
                    <h3 className="mt-1 text-lg font-extrabold">{m.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{m.text}</p>
                  </Reveal>
                ))}
              </ol>
            )}
          </div>
        </div>
      </section>

      <section id="equipe" aria-labelledby="e-title" className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="L'équipe" title={<span id="e-title">Les personnes derrière Eduguide</span>} />
          {team.length > 0 ? (
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <li key={m.name} className="card overflow-hidden">
                  <div className="relative aspect-square bg-white">
                    <Image src={m.photo} alt={`Portrait de ${m.name}`} fill sizes="(max-width:640px) 100vw, 25vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-extrabold">{m.name}</h3>
                    <p className="text-sm text-muted">{m.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="mt-10 flex items-center gap-4 rounded-2xl border border-dashed border-navy/20 bg-white p-6">
              <Users className="size-7 shrink-0 text-green" aria-hidden />
              <p className="text-muted">
                Une équipe engagée pour l&apos;orientation des jeunes. La présentation de l&apos;équipe sera publiée prochainement.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
