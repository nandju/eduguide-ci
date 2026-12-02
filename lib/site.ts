/**
 * Configuration centrale du site Eduguide.
 * ------------------------------------------------------------------
 * Tous les éléments « à fournir par Eduguide » (cahier des charges §17)
 * se renseignent ICI. Tant qu'une valeur vaut `null` ou une liste vide,
 * l'élément correspondant n'est pas affiché sur le site (aucune
 * information non validée n'est publiée).
 */

export const site = {
  name: "Eduguide",
  tagline: "L'information et l'orientation scolaires et professionnelles",
  description:
    "Eduguide est la plateforme dédiée à l'information et à l'orientation scolaires et professionnelles en Côte d'Ivoire : établissements, formations, filières et métiers réunis dans une seule application.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.eduguide.ci").replace(/\/$/, ""),
  locale: "fr_CI",

  /** Liens officiels de téléchargement — à renseigner dès qu'ils sont disponibles. */
  downloads: {
    appStore: null as string | null,
    googlePlay: null as string | null,
  },

  /** Coordonnées officielles — affichées uniquement si renseignées. */
  contact: {
    email: null as string | null, // ex. "contact@eduguide.ci"
    phone: null as string | null, // ex. "+225 07 00 00 00 00"
    address: null as string | null, // ex. "Abidjan, Côte d'Ivoire"
  },

  /** Réseaux sociaux officiels — affichés uniquement si renseignés. */
  socials: [] as { label: string; href: string }[],
  // ex. [{ label: "Facebook", href: "https://facebook.com/..." }, { label: "LinkedIn", href: "https://linkedin.com/company/..." }]
};

/** Arborescence obligatoire (cahier des charges §5) — ordre imposé. */
export const mainNav = [
  { n: "01", label: "Accueil", href: "/" },
  { n: "02", label: "L'application", href: "/application" },
  { n: "03", label: "Nos solutions", href: "/solutions" },
  { n: "04", label: "Écoles & Métiers", href: "/ecoles-metiers" },
  { n: "05", label: "Partenariats", href: "/partenariats" },
  { n: "06", label: "À propos", href: "/a-propos" },
  { n: "07", label: "Actualités", href: "/actualites" },
  { n: "08", label: "Contact", href: "/contact" },
] as const;

export const legalNav = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/confidentialite" },
] as const;

export const hasDownloads = () => Boolean(site.downloads.appStore || site.downloads.googlePlay);
