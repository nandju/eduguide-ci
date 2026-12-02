import { Building2, Compass, GraduationCap, Landmark, School, Users, CheckCircle2, CalendarDays, Briefcase } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/Photo";
import { PhoneMockup } from "@/components/PhoneMockup";
import { FinalCTA } from "@/components/FinalCTA";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Nos solutions",
  description:
    "Accès simplifié à l'information sur les établissements et formations, découverte des filières et débouchés : les solutions Eduguide pour les étudiants, les parents et les établissements.",
  path: "/solutions",
});

const solutions = [
  {
    icon: Building2,
    title: "Information sur les établissements et les formations",
    text: "Un accès simplifié aux informations sur les écoles, universités et formations, réunies dans une seule application.",
  },
  {
    icon: Compass,
    title: "Découverte des filières et des débouchés",
    text: "Explorer les filières par domaine et comprendre les débouchés professionnels auxquels elles mènent.",
  },
  {
    icon: CalendarDays,
    title: "Concours et admissions",
    text: "Des repères sur les concours et les admissions, selon les fonctionnalités disponibles dans l'application.",
  },
];

const audiences = [
  {
    id: "etudiants",
    icon: GraduationCap,
    title: "Pour les élèves, bacheliers et étudiants",
    intro: "Construire son projet d'études avec des informations claires.",
    points: [
      "Rechercher un établissement ou une formation",
      "Découvrir des filières par domaine",
      "Relier une filière à ses débouchés",
      "Retrouver l'essentiel dans son espace personnel",
    ],
  },
  {
    id: "parents",
    icon: Users,
    title: "Pour les parents",
    intro: "Accompagner les choix d'orientation de son enfant en confiance.",
    points: [
      "Accéder facilement à l'information",
      "Comprendre les filières et leurs perspectives",
      "Échanger sur des bases concrètes",
      "Préparer ensemble les étapes de l'orientation",
    ],
  },
  {
    id: "etablissements",
    icon: School,
    title: "Pour les établissements",
    intro: "Être mieux connu des futurs élèves et étudiants.",
    points: [
      "Être présenté sur la plateforme",
      "Mettre en valeur ses formations",
      "Toucher un public en recherche d'orientation",
      "Échanger avec l'équipe Eduguide sur un partenariat",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        n="03"
        eyebrow="Nos solutions"
        title="La bonne information, pour chaque étape de l'orientation"
        intro="Eduguide simplifie l'accès à l'information scolaire et professionnelle, au service des élèves, des étudiants, des parents et des établissements."
        anchors={[
          { id: "solutions", label: "Nos solutions" },
          { id: "etudiants", label: "Étudiants" },
          { id: "parents", label: "Parents" },
          { id: "etablissements", label: "Établissements" },
        ]}
      />

      <section id="solutions" aria-labelledby="sol-title" className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Ce que propose Eduguide" title={<span id="sol-title">Trois réponses concrètes aux questions d&apos;orientation</span>} />
            <ul className="mt-10 space-y-4">
              {solutions.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 80} className="card card-hover flex gap-5 p-6">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green">
                    <s.icon className="size-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold">{s.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={150} className="relative lg:col-span-5">
            <Photo photo="solutions" className="aspect-[4/5] w-full shadow-[var(--shadow-lift)]" />
            <div className="absolute -bottom-8 -left-4 sm:-left-10">
              <PhoneMockup capture="listeEtablissements" size="sm" />
            </div>
          </Reveal>
        </div>
      </section>

      {audiences.map((a, idx) => (
        <section
          key={a.id}
          id={a.id}
          aria-labelledby={`${a.id}-title`}
          className={idx % 2 === 0 ? "bg-mist py-16 sm:py-24" : "py-16 sm:py-24"}
        >
          <div className="container-x grid items-center gap-10 md:grid-cols-2 lg:gap-16">
            <Reveal className={idx % 2 === 1 ? "md:order-2" : ""}>
              <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-white">
                <a.icon className="size-7" aria-hidden />
              </span>
              <h2 id={`${a.id}-title`} className="h-section mt-6">{a.title}</h2>
              <p className="lead mt-4">{a.intro}</p>
              <ul className="mt-6 space-y-3">
                {a.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green" aria-hidden />
                    <span className="text-ink">{p}</span>
                  </li>
                ))}
              </ul>
              {a.id === "etablissements" && (
                <div className="mt-8">
                  <Button href="/partenariats" arrow>Découvrir les partenariats</Button>
                </div>
              )}
            </Reveal>
            <Reveal delay={120} className={idx % 2 === 1 ? "md:order-1" : ""}>
              {a.id === "parents" ? (
                <Photo photo="parents" tone="green" className="aspect-[4/3] w-full shadow-[var(--shadow-lift)]" />
              ) : a.id === "etudiants" ? (
                <div className="flex justify-center rounded-[2.5rem] bg-gradient-to-br from-white to-green-100 py-10">
                  <PhoneMockup capture="accueil" size="md" tilt="right" />
                </div>
              ) : (
                <div className="relative overflow-hidden rounded-[2.5rem] bg-navy p-10 text-white">
                  <div aria-hidden className="bg-grid-light absolute inset-0" />
                  <ul className="relative grid gap-4">
                    {[
                      { icon: Landmark, t: "Universités" },
                      { icon: School, t: "Grandes écoles" },
                      { icon: Building2, t: "Centres de formation" },
                      { icon: Briefcase, t: "Entreprises & institutions" },
                    ].map((x) => (
                      <li key={x.t} className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                        <x.icon className="size-6 text-green-500" aria-hidden />
                        <span className="font-bold">{x.t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
          </div>
        </section>
      ))}

      <FinalCTA />
    </>
  );
}
