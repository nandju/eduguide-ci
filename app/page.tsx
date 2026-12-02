import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  GraduationCap,
  Handshake,
  Landmark,
  Megaphone,
  Search,
  UserRound,
  Users,
  Briefcase,
  School,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroIntro, HeroItem, PhoneEnter } from "@/components/motion/HeroIntro";
import { Parallax } from "@/components/motion/Parallax";
import { Tilt } from "@/components/motion/Tilt";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhoneMockup } from "@/components/PhoneMockup";
import { Photo } from "@/components/Photo";
import { Scene3D } from "@/components/three/Scene3D";
import { FinalCTA } from "@/components/FinalCTA";
import { ArticleCard, NewsEmptyState } from "@/components/ArticleCard";
import { getArticles } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "Orientation scolaire et professionnelle en Côte d'Ivoire",
    description:
      "Eduguide réunit dans une application l'information sur les établissements, formations, filières et métiers pour aider élèves, étudiants et parents à faire des choix d'orientation éclairés.",
    path: "/",
  }),
  title: { absolute: "Eduguide — Orientation scolaire et professionnelle en Côte d'Ivoire" },
};

const benefits = [
  { icon: Search, title: "Une information centralisée", text: "Établissements, formations et filières réunis au même endroit, au lieu de sources dispersées." },
  { icon: Building2, title: "Des fiches établissements claires", text: "Les informations essentielles de chaque école ou université, présentées de façon lisible." },
  { icon: Compass, title: "Des filières à explorer", text: "Découvrir les domaines d'études, le contenu des filières et les débouchés professionnels." },
  { icon: UserRound, title: "Un espace personnel", text: "Un compte pour retrouver facilement les informations qui comptent dans votre parcours." },
];

const audiences = [
  { icon: GraduationCap, title: "Élèves, bacheliers et étudiants", text: "Comprendre l'application, découvrir les filières et trouver des informations utiles." },
  { icon: Users, title: "Parents", text: "Accéder facilement à l'information pour accompagner les choix d'orientation." },
  { icon: School, title: "Écoles et universités", text: "Découvrir l'intérêt d'être présentées sur la plateforme et demander un partenariat." },
  { icon: Briefcase, title: "Entreprises et organisations", text: "Identifier les possibilités de collaboration et de visibilité." },
  { icon: Megaphone, title: "Médias et grand public", text: "Comprendre la mission, l'actualité et les coordonnées d'Eduguide." },
];

const appTeaser = [
  { capture: "accueil" as const, title: "Rechercher", text: "Trouvez rapidement un établissement ou une formation." },
  { capture: "ficheEtablissement" as const, title: "Comparer les établissements", text: "Consultez des fiches claires et structurées." },
  { capture: "compte" as const, title: "Créer son compte", text: "Un espace personnel ouvert en quelques étapes." },
];

export default function HomePage() {
  const articles = getArticles().slice(0, 3);

  return (
    <>
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist via-white to-white pt-[4.5rem]" aria-labelledby="hero-title">
        <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div aria-hidden className="absolute top-20 -left-40 size-[30rem] rounded-full bg-green/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-10 pt-10 pb-16 lg:grid-cols-12 lg:gap-6 lg:pt-16 lg:pb-24">
          <HeroIntro className="lg:col-span-6">
            <HeroItem><p className="eyebrow">Information &amp; orientation</p></HeroItem>
            <HeroItem>
              <h1 id="hero-title" className="h-display mt-5">
                Choisir son avenir, <span className="text-green">avec les bonnes informations.</span>
              </h1>
            </HeroItem>
            <HeroItem>
              <p className="lead mt-6 max-w-xl">
                Eduguide est la plateforme dédiée à l&apos;information et à l&apos;orientation scolaires et professionnelles.
                Établissements, formations, filières et métiers : l&apos;essentiel pour décider sereinement, réuni dans une
                application.
              </p>
            </HeroItem>
            <HeroItem className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/application" arrow>Découvrir l&apos;application</Button>
              <Button href="/application#telecharger" variant="secondary">Télécharger</Button>
            </HeroItem>
            <HeroItem>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-navy/80">
                <li className="flex items-center gap-2"><Landmark className="size-4 text-green" aria-hidden />Écoles et universités</li>
                <li className="flex items-center gap-2"><Compass className="size-4 text-green" aria-hidden />Filières et débouchés</li>
                <li className="flex items-center gap-2"><Briefcase className="size-4 text-green" aria-hidden />Métiers</li>
              </ul>
            </HeroItem>
          </HeroIntro>

          {/* Composition : photographie éditoriale + 1 smartphone principal + 2 écrans secondaires décalés (§9) */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto h-[460px] max-w-[560px] sm:h-[580px] lg:h-[640px]">
              <PhoneEnter from="up" className="absolute inset-x-4 top-6 h-[78%] sm:top-0 sm:right-0 sm:left-auto sm:h-[66%] sm:w-[64%]">
                <Parallax speed={30} className="h-full">
                  <Photo photo="hero" priority position="45% 30%" className="h-full w-full shadow-[var(--shadow-lift)]" sizes="(max-width:1024px) 90vw, 45vw" />
                </Parallax>
              </PhoneEnter>
              <Scene3D variant="float" className="absolute inset-0" />
              <div className="absolute bottom-[4%] -left-[4%] hidden sm:block">
                <PhoneEnter from="left" delay={0.35}>
                  <Parallax speed={-45}>
                    <div className="animate-float [animation-delay:-2s]">
                      <PhoneMockup capture="listeEtablissements" size="sm" tilt="left" priority />
                    </div>
                  </Parallax>
                </PhoneEnter>
              </div>
              <div className="absolute -right-[2%] bottom-0 hidden sm:block">
                <PhoneEnter from="right" delay={0.5}>
                  <Parallax speed={-60}>
                    <div className="animate-float [animation-delay:-4s]">
                      <PhoneMockup capture="ficheEtablissement" size="sm" tilt="right" priority />
                    </div>
                  </Parallax>
                </PhoneEnter>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 sm:top-[54%] sm:left-[36%]">
                <PhoneEnter from="up" delay={0.15}>
                  <Tilt>
                    <PhoneMockup capture="accueil" size="xl" priority />
                  </Tilt>
                </PhoneEnter>
              </div>
            </div>
            {/* Écrans secondaires visibles sur mobile, à taille lisible */}
            <div className="mt-6 grid grid-cols-2 justify-items-center gap-4 sm:hidden">
              <PhoneMockup capture="listeEtablissements" size="sm" />
              <PhoneMockup capture="ficheEtablissement" size="sm" />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── BÉNÉFICES ───────────────────────── */}
      <section id="benefices" className="py-20 sm:py-28" aria-labelledby="benefices-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="relative order-2 h-[320px] sm:h-[420px] lg:order-1 lg:col-span-5 lg:h-[520px]">
            <div aria-hidden className="absolute inset-8 rounded-full bg-gradient-to-br from-mist to-green-100 blur-2xl" />
            <Scene3D variant="cap" className="absolute inset-0" />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <SectionHeading
              eyebrow="Pourquoi Eduguide"
              title={<span id="benefices-title">L&apos;orientation devient plus simple quand l&apos;information est claire.</span>}
              intro="Eduguide rassemble les informations utiles aux choix d'études et de carrière, pour avancer pas à pas, en confiance."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {benefits.map((b, i) => (
                <Reveal as="li" key={b.title} delay={i * 80} className="card card-hover p-6">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-green-100 text-green">
                    <b.icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{b.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────────────────── PUBLICS ───────────────────────── */}
      <section id="publics" className="bg-mist py-20 sm:py-28" aria-labelledby="publics-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Pour qui ?"
            title={<span id="publics-title">Une plateforme pensée pour chaque acteur de l&apos;orientation</span>}
            intro="Des élèves aux établissements, chacun trouve dans Eduguide une réponse adaptée à ses besoins."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {audiences.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 70} className="card card-hover flex flex-col p-6">
                <a.icon className="size-7 text-green" aria-hidden />
                <h3 className="mt-5 text-base font-extrabold">{a.title}</h3>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{a.text}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10">
            <Link href="/solutions" className="inline-flex min-h-11 items-center gap-2 font-bold text-green hover:text-green-700">
              Voir nos solutions par public <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── APPLICATION ───────────────────────── */}
      <section id="application" className="py-20 sm:py-28" aria-labelledby="app-title">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="L'application"
              title={<span id="app-title">Tout ce qu&apos;il faut pour s&apos;orienter, dans un seul écran</span>}
            />
            <Reveal>
              <Button href="/application" variant="secondary" arrow>Voir toutes les fonctionnalités</Button>
            </Reveal>
          </div>
          <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6">
            {appTeaser.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 100} className="flex flex-col items-center text-center">
                <div className="relative flex w-full justify-center rounded-[2rem] bg-gradient-to-b from-mist to-white px-4 pt-10 pb-0">
                  <Tilt><PhoneMockup capture={f.capture} size="md" className="-mb-6" /></Tilt>
                </div>
                <h3 className="mt-12 text-xl font-extrabold">{f.title}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-muted">{f.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────────────────── ÉCOLES & MÉTIERS ───────────────────────── */}
      <section id="ecoles-metiers" className="bg-mist py-20 sm:py-28" aria-labelledby="em-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Écoles & Métiers"
              title={<span id="em-title">Des établissements aux métiers, un parcours lisible</span>}
              intro="Recherchez un établissement, explorez les filières par domaine et découvrez les débouchés professionnels qui y sont associés."
            />
            <Reveal className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Building2, t: "Établissements" },
                { icon: Compass, t: "Filières" },
                { icon: Briefcase, t: "Métiers" },
              ].map((x) => (
                <div key={x.t} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-[var(--shadow-soft)]">
                  <x.icon className="size-5 text-green" aria-hidden />
                  <span className="font-bold text-navy">{x.t}</span>
                </div>
              ))}
            </Reveal>
            <Reveal className="mt-8">
              <Button href="/ecoles-metiers" arrow>Explorer Écoles &amp; Métiers</Button>
            </Reveal>
          </div>
          <div className="relative h-[360px] sm:h-[460px]">
            <Scene3D variant="orbit" className="absolute inset-0" />
          </div>
        </div>
      </section>

      {/* ───────────────────────── PARTENARIATS ───────────────────────── */}
      <section id="partenariats" className="relative overflow-hidden bg-navy py-20 text-white sm:py-28" aria-labelledby="part-title">
        <div aria-hidden className="bg-grid-light absolute inset-0" />
        <div aria-hidden className="absolute -right-40 -bottom-40 size-[36rem] rounded-full bg-green/20 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 h-[340px] sm:h-[440px] lg:order-1">
            <Scene3D variant="network" className="absolute inset-0" />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              dark
              eyebrow="Partenariats"
              title={<span id="part-title">Construisons ensemble un meilleur accès à l&apos;information</span>}
              intro="Écoles, universités, centres de formation, entreprises et institutions : rejoignez Eduguide pour mieux informer les élèves, les étudiants et leurs familles."
            />
            <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact?motif=partenariat" variant="primary" arrow>Devenir partenaire</Button>
              <Button href="/partenariats" variant="outline-light">En savoir plus</Button>
            </Reveal>
            <Reveal className="mt-8 flex items-center gap-3 text-sm text-white/65">
              <Handshake className="size-5 text-green-500" aria-hidden />
              Établissements, entreprises et institutions
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── ACTUALITÉS ───────────────────────── */}
      <section id="actualites" className="py-20 sm:py-28" aria-labelledby="news-title">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Actualités"
              title={<span id="news-title">Conseils, concours et actualités éducatives</span>}
            />
            {articles.length > 0 && (
              <Reveal>
                <Button href="/actualites" variant="secondary" arrow>Toutes les actualités</Button>
              </Reveal>
            )}
          </div>
          <div className="mt-12">
            {articles.length > 0 ? (
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((a, i) => (
                  <Reveal as="li" key={a.slug} delay={i * 80}>
                    <ArticleCard a={a} />
                  </Reveal>
                ))}
              </ul>
            ) : (
              <NewsEmptyState compact />
            )}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
