import { Landmark, School, Building2, Briefcase, Building, Megaphone, BookOpen, Users, Handshake, MessageSquare, ListChecks, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/Photo";
import { Scene3D } from "@/components/three/Scene3D";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Partenariats",
  description:
    "Écoles, universités, centres de formation, entreprises et institutions : découvrez comment collaborer avec Eduguide pour mieux informer élèves, étudiants et familles.",
  path: "/partenariats",
});

const partners = [
  { icon: School, t: "Écoles", d: "Établissements d'enseignement souhaitant être mieux connus des élèves." },
  { icon: Landmark, t: "Universités", d: "Universités publiques et privées présentant leurs formations." },
  { icon: Building2, t: "Centres de formation", d: "Organismes de formation professionnelle et continue." },
  { icon: Briefcase, t: "Entreprises", d: "Organisations souhaitant mieux faire connaître leurs métiers." },
  { icon: Building, t: "Institutions", d: "Acteurs publics et associatifs de l'éducation et de l'emploi." },
];

const forms = [
  { icon: BookOpen, t: "Présentation sur la plateforme", d: "Faire connaître votre établissement et vos formations auprès des utilisateurs d'Eduguide." },
  { icon: Megaphone, t: "Visibilité et communication", d: "Étudier ensemble des actions pour mieux informer les publics concernés." },
  { icon: Users, t: "Information sur les métiers", d: "Contribuer à la découverte des métiers et des débouchés professionnels." },
  { icon: Handshake, t: "Projets communs", d: "Construire des collaborations au service de l'orientation des jeunes." },
];

const steps = [
  { icon: MessageSquare, t: "Prise de contact", d: "Vous nous présentez votre structure et vos attentes via le formulaire." },
  { icon: ListChecks, t: "Échange", d: "L'équipe Eduguide revient vers vous pour étudier les possibilités adaptées." },
  { icon: CheckCircle2, t: "Mise en place", d: "La collaboration retenue est définie ensemble, puis mise en œuvre." },
];

export default function PartenariatsPage() {
  return (
    <>
      <PageHero
        n="05"
        eyebrow="Partenariats"
        title="Construisons ensemble un meilleur accès à l'information"
        intro="Eduguide souhaite collaborer avec les acteurs de l'éducation et de l'emploi pour aider élèves, étudiants et familles à faire des choix éclairés."
        scene="network"
        anchors={[
          { id: "partenaires", label: "Partenaires recherchés" },
          { id: "collaboration", label: "Formes de collaboration" },
          { id: "demarche", label: "Démarche" },
        ]}
      >
        <Button href="/contact?motif=partenariat" arrow>Devenir partenaire</Button>
      </PageHero>

      <section id="partenaires" aria-labelledby="p-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Partenaires recherchés" title={<span id="p-title">Avec qui souhaitons-nous travailler ?</span>} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {partners.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 70} className="card card-hover p-6">
                <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-white">
                  <p.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-extrabold">{p.t}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="collaboration" aria-labelledby="c-title" className="bg-mist py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Formes de collaboration"
              title={<span id="c-title">Des collaborations définies ensemble</span>}
              intro="Chaque partenariat est étudié au cas par cas avec l'équipe Eduguide. Voici quelques pistes possibles."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {forms.map((f, i) => (
                <Reveal as="li" key={f.t} delay={i * 70} className="card p-6">
                  <f.icon className="size-6 text-green" aria-hidden />
                  <h3 className="mt-4 font-extrabold">{f.t}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{f.d}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={120}>
            <Photo photo="partenariats" className="aspect-[4/5] w-full shadow-[var(--shadow-lift)]" />
          </Reveal>
        </div>
      </section>

      <section id="demarche" aria-labelledby="d-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Démarche" title={<span id="d-title">Comment devenir partenaire ?</span>} />
          <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 100} className="relative text-center">
                <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-green-100 text-green">
                  <s.icon className="size-7" aria-hidden />
                </span>
                <p className="mt-5 text-xs font-bold tracking-widest text-muted">ÉTAPE {i + 1}</p>
                <h3 className="mt-1 text-lg font-extrabold">{s.t}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-muted">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="cta-p" className="pb-20 sm:pb-28">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center sm:px-12">
            <div aria-hidden className="bg-grid-light absolute inset-0" />
            <Scene3D variant="network" className="absolute -right-20 -bottom-20 hidden h-[420px] w-[420px] opacity-60 md:block" />
            <div className="relative mx-auto max-w-2xl">
              <h2 id="cta-p" className="h-section text-white">Vous représentez un établissement ou une organisation ?</h2>
              <p className="mt-4 text-lg text-white/75">Parlons de la façon dont nous pouvons travailler ensemble.</p>
              <div className="mt-8 flex justify-center">
                <Button href="/contact?motif=partenariat" arrow>Devenir partenaire</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
