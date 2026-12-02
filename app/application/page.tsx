import { Building2, Compass, Layers, MapPin, Search, UserRound, BookOpen, Briefcase, Star, Lock, Heart } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FeatureBlock } from "@/components/FeatureBlock";
import { PhoneMockup } from "@/components/PhoneMockup";
import { FinalCTA } from "@/components/FinalCTA";
import { DownloadButtons } from "@/components/DownloadButtons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "L'application",
  description:
    "Découvrez les fonctionnalités de l'application Eduguide : recherche, fiches établissements, exploration des filières, débouchés et espace personnel.",
  path: "/application",
});

const anchors = [
  { id: "recherche", label: "Accueil & recherche" },
  { id: "etablissements", label: "Fiches établissements" },
  { id: "filieres", label: "Explorer les filières" },
  { id: "debouches", label: "Filières & débouchés" },
  { id: "espace-personnel", label: "Espace personnel" },
  { id: "telecharger", label: "Télécharger" },
];

export default function ApplicationPage() {
  return (
    <>
      <PageHero
        n="02"
        eyebrow="L'application"
        title="Une application claire pour s'informer et s'orienter"
        intro="Eduguide met l'information scolaire et professionnelle à portée de main : rechercher un établissement, découvrir une filière, comprendre ses débouchés et retrouver l'essentiel dans un espace personnel."
        anchors={anchors}
      >
        <Button href="#telecharger" arrow>Télécharger l&apos;application</Button>
      </PageHero>

      <FeatureBlock
        id="recherche"
        index="01"
        eyebrow="Accueil & recherche"
        title="Trouver la bonne information en quelques secondes"
        benefit="Dès l'écran d'accueil, un seul champ permet de rechercher une école, une filière ou une ville, avec des filtres pour affiner les résultats."
        caption="Écran d'accueil de l'application Eduguide."
        points={[
          { icon: Search, title: "Recherche école, filière, ville", text: "Un point d'entrée unique, complété par des filtres." },
          { icon: Layers, title: "Catégories d'établissements", text: "Universités, grandes écoles… pour parcourir l'offre par type." },
          { icon: Star, title: "Mieux notés et top établissements", text: "Des sélections pour repérer rapidement les établissements appréciés." },
        ]}
        visual={<PhoneMockup capture="accueil" size="lg" tilt="right" />}
      />

      <FeatureBlock
        id="etablissements"
        index="02"
        eyebrow="Fiches établissements"
        title="Chaque établissement présenté de façon lisible"
        benefit="Chaque fiche réunit les chiffres clés, les programmes proposés et les moyens de contacter ou de localiser l'établissement."
        caption="Exemple : fiche de l'Université Félix Houphouët-Boigny, onglet Programmes."
        reverse
        tone="mist"
        points={[
          { icon: Building2, title: "Chiffres clés", text: "Note, avis, nombre d'étudiants et année de fondation." },
          { icon: BookOpen, title: "Programmes", text: "Les filières proposées, avec leur niveau et leur durée." },
          { icon: MapPin, title: "Contacter et localiser", text: "Joindre l'établissement ou le situer en un geste." },
        ]}
        visual={<PhoneMockup capture="ficheEtablissement" size="lg" tilt="left" />}
      />

      <FeatureBlock
        id="filieres"
        index="03"
        eyebrow="Explorer les filières"
        title="Parcourir les domaines d'études"
        benefit="L'exploration par domaine permet de découvrir des filières auxquelles on n'avait pas pensé et d'élargir ses perspectives."
        caption="Écran « Explorer les filières »."
        points={[
          { icon: Compass, title: "Navigation par domaine", text: "Les filières sont organisées par grands domaines." },
          { icon: Layers, title: "Vue d'ensemble", text: "Comparer facilement les possibilités d'un même domaine." },
        ]}
        visual={<PhoneMockup capture="explorerFilieres" size="lg" tilt="right" />}
      />

      <FeatureBlock
        id="debouches"
        index="04"
        eyebrow="Fiche filière & débouchés"
        title="Comprendre une filière et ce à quoi elle mène"
        benefit="Chaque fiche filière présente une vue d'ensemble de la formation et les débouchés professionnels associés, pour relier études et projet de carrière."
        caption="Vue d'ensemble d'une filière et ses débouchés."
        reverse
        tone="mist"
        points={[
          { icon: BookOpen, title: "Vue d'ensemble", text: "Le contenu et l'organisation de la filière." },
          { icon: Briefcase, title: "Débouchés", text: "Les métiers et secteurs auxquels la filière prépare." },
        ]}
        visual={
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-5">
            <PhoneMockup capture="filiereVueEnsemble" size="md" />
            <PhoneMockup capture="filiereDebouches" size="md" className="sm:mt-14" />
          </div>
        }
      />

      <FeatureBlock
        id="espace-personnel"
        index="05"
        eyebrow="Espace personnel"
        title="Un compte personnel, créé en quelques étapes"
        benefit="L'inscription est guidée pas à pas : quelques informations suffisent pour ouvrir son espace personnel dans l'application."
        caption="Écran « Créer un compte » (données personnelles masquées)."
        points={[
          { icon: UserRound, title: "Inscription guidée", text: "Un parcours en deux étapes, clair et rapide." },
          { icon: Lock, title: "Accès sécurisé", text: "Un compte protégé par mot de passe." },
          { icon: Heart, title: "Un espace à soi", text: "Ajouter des établissements en favoris depuis leur fiche." },
        ]}
        visual={<PhoneMockup capture="compte" size="lg" tilt="right" />}
      />

      <section id="telecharger" aria-labelledby="dl-title" className="bg-mist py-16 sm:py-24">
        <div className="container-x">
          <div className="card mx-auto max-w-3xl p-8 text-center sm:p-12">
            <SectionHeading
              align="center"
              eyebrow="Téléchargement"
              title={<span id="dl-title">Téléchargez Eduguide</span>}
              intro="L'application sera proposée sur les stores officiels. Les liens de téléchargement seront affichés ici dès leur mise en ligne."
            />
            <Reveal className="mt-8 flex justify-center">
              <DownloadButtons />
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
