import {
  Building2, BookOpen, MapPin, Info, Stethoscope, Cpu, Scale, Calculator, Palette, Leaf, Wrench, Landmark, TrendingUp,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneMockup } from "@/components/PhoneMockup";
import { Scene3D } from "@/components/three/Scene3D";
import { FinalCTA } from "@/components/FinalCTA";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Écoles & Métiers",
  description:
    "Recherche d'établissements, fiches écoles et universités, exploration des filières et débouchés professionnels en Côte d'Ivoire : découvrez comment Eduguide éclaire chaque étape.",
  path: "/ecoles-metiers",
});

const domains = [
  { icon: Stethoscope, t: "Santé" },
  { icon: Cpu, t: "Numérique" },
  { icon: Scale, t: "Droit" },
  { icon: Calculator, t: "Économie & gestion" },
  { icon: Wrench, t: "Ingénierie" },
  { icon: Leaf, t: "Agronomie" },
  { icon: Palette, t: "Arts & communication" },
  { icon: Landmark, t: "Sciences humaines" },
];

export default function EcolesMetiersPage() {
  return (
    <>
      <PageHero
        n="04"
        eyebrow="Écoles & Métiers"
        title="Des établissements aux métiers, chaque étape éclairée"
        intro="Avec Eduguide, la recherche d'un établissement, la découverte d'une filière et la compréhension de ses débouchés s'enchaînent naturellement."
        scene="orbit"
        anchors={[
          { id: "recherche", label: "Rechercher" },
          { id: "fiche-etablissement", label: "Fiche établissement" },
          { id: "filieres", label: "Filières" },
          { id: "debouches", label: "Débouchés" },
        ]}
      />

      {/* Recherche : accueil/recherche + liste établissements — 2 téléphones sur grand écran, empilés sur mobile */}
      <section id="recherche" aria-labelledby="rech-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Recherche d'établissements"
            title={<span id="rech-title">De la recherche à la liste des établissements</span>}
            intro="Depuis l'accueil, la recherche mène à une liste d'établissements filtrable par ville, avec pour chacun sa note, sa localisation et ses frais annuels."
          />
          <div className="relative mt-14">
            <div aria-hidden className="absolute inset-x-0 top-1/2 mx-auto h-2/3 max-w-3xl -translate-y-1/2 rounded-[3rem] bg-gradient-to-r from-mist via-green-100 to-mist" />
            <div className="relative flex flex-col items-center justify-center gap-10 md:flex-row md:gap-16">
              <Reveal className="flex flex-col items-center">
                <PhoneMockup capture="accueil" size="lg" tilt="left" />
                <p className="mt-5 text-sm font-bold text-navy">1. Accueil &amp; recherche</p>
              </Reveal>
              <Reveal delay={120} className="flex flex-col items-center md:mt-16">
                <PhoneMockup capture="listeEtablissements" size="lg" tilt="right" />
                <p className="mt-5 text-sm font-bold text-navy">2. Liste des établissements</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Fiche UFHB en grand + 3 explications courtes avec icônes */}
      <section id="fiche-etablissement" aria-labelledby="fiche-title" className="bg-mist py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 md:grid-cols-2 lg:gap-20">
          <Reveal className="flex justify-center">
            <PhoneMockup capture="ficheEtablissement" size="xl" />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Fiche établissement"
              title={<span id="fiche-title">Tout savoir sur un établissement, en un coup d&apos;œil</span>}
              intro="Exemple : la fiche de l'Université Félix Houphouët-Boigny, telle qu'elle apparaît dans l'application."
            />
            <ul className="mt-8 space-y-4">
              {[
                { icon: Info, t: "Chiffres clés", d: "Note, avis, nombre d'étudiants et année de fondation." },
                { icon: BookOpen, t: "Programmes", d: "Les filières proposées, avec leur niveau et leur durée." },
                { icon: MapPin, t: "Contacter et localiser", d: "Joindre l'établissement ou le situer directement." },
              ].map((x, i) => (
                <Reveal as="li" key={x.t} delay={i * 80} className="card flex gap-4 p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green">
                    <x.icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-extrabold">{x.t}</h3>
                    <p className="mt-1 text-muted">{x.d}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Explorer les filières : capture principale + icônes secondaires des domaines */}
      <section id="filieres" aria-labelledby="fil-title" className="relative overflow-hidden py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 md:grid-cols-2 lg:gap-20">
          <div className="md:order-2">
            <SectionHeading
              eyebrow="Explorer les filières"
              title={<span id="fil-title">Découvrir les filières par grands domaines</span>}
              intro="L'écran « Explorer les filières » organise les formations par domaine, pour comparer les possibilités et ouvrir de nouvelles pistes."
            />
            <Reveal className="mt-8">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Exemples de domaines">
                {domains.map((d) => (
                  <li key={d.t} className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-white p-4 text-center transition hover:border-green/40 hover:shadow-[var(--shadow-soft)]">
                    <d.icon className="size-6 text-green" aria-hidden />
                    <span className="text-xs font-bold text-navy">{d.t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted">Domaines donnés à titre d&apos;illustration.</p>
            </Reveal>
          </div>
          <Reveal className="relative flex justify-center md:order-1">
            <Scene3D variant="shapes" className="absolute -inset-x-24 -inset-y-10 opacity-80" />
            <PhoneMockup capture="explorerFilieres" size="xl" className="relative" />
          </Reveal>
        </div>
      </section>

      {/* Fiche filière & débouchés : deux smartphones alignés */}
      <section id="debouches" aria-labelledby="deb-title" className="bg-navy py-20 text-white sm:py-28">
        <div className="container-x">
          <SectionHeading
            dark
            align="center"
            eyebrow="Fiche filière & débouchés"
            title={<span id="deb-title">De la filière au métier</span>}
            intro="La vue d'ensemble présente la filière ; l'onglet débouchés montre les métiers et secteurs auxquels elle prépare."
          />
          <div className="mt-14 grid items-start justify-items-center gap-10 md:grid-cols-2 md:gap-6 lg:mx-auto lg:max-w-4xl">
            {[
              { c: "filiereVueEnsemble" as const, icon: BookOpen, t: "Vue d'ensemble", d: "Le contenu et l'organisation de la formation." },
              { c: "filiereDebouches" as const, icon: TrendingUp, t: "Débouchés", d: "Les métiers et secteurs accessibles." },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 120} className="flex flex-col items-center text-center">
                <PhoneMockup capture={x.c} size="lg" />
                <div className="mt-8 flex items-center gap-2">
                  <x.icon className="size-5 text-green-500" aria-hidden />
                  <h3 className="text-lg font-extrabold text-white">{x.t}</h3>
                </div>
                <p className="mt-1 text-white/70">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mention obligatoire §6.4 */}
      <section aria-label="Précision" className="py-12">
        <div className="container-x">
          <Reveal className="mx-auto flex max-w-3xl items-start gap-4 rounded-2xl border border-line bg-mist p-6">
            <Building2 className="mt-0.5 size-6 shrink-0 text-navy" aria-hidden />
            <p className="leading-relaxed text-muted">
              <strong className="text-navy">À noter :</strong> ce site présente l&apos;application Eduguide et ses fonctionnalités.
              Il ne reproduit pas l&apos;ensemble de sa base de données : pour consulter les établissements, filières et métiers,
              utilisez l&apos;application.
            </p>
          </Reveal>
        </div>
      </section>

      <FinalCTA title="Explorez les établissements et les métiers dans l'application." />
    </>
  );
}
