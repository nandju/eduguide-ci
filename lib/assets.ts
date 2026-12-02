import "server-only";
import fs from "node:fs";
import path from "node:path";
import manifest from "./images-manifest.json";

/**
 * Médias du site — tout est rangé dans /public/images :
 *   /public/images/captures  → captures officielles de l'application (déjà dans un cadre de smartphone, fond transparent)
 *   /public/images/photos    → photographies éditoriales
 * Formats acceptés : .webp, .avif, .png, .jpg, .jpeg. Un fichier ajouté avec le bon nom est détecté au build.
 */
export const captures = {
  accueil: { file: "accueil", label: "Accueil et recherche" },
  listeEtablissements: { file: "liste-etablissements", label: "Liste des établissements filtrée par ville" },
  ficheEtablissement: { file: "fiche-etablissement-ufhb", label: "Fiche de l'Université Félix Houphouët-Boigny" },
  compte: { file: "creer-un-compte", label: "Création du compte personnel" },
  // Captures encore attendues — un écran neutre s'affiche tant qu'elles manquent :
  explorerFilieres: { file: "explorer-filieres", label: "Explorer les filières" },
  filiereVueEnsemble: { file: "fiche-filiere-vue-ensemble", label: "Fiche filière — vue d'ensemble" },
  filiereDebouches: { file: "fiche-filiere-debouches", label: "Fiche filière — débouchés" },
} as const;

export type CaptureKey = keyof typeof captures;

export const photos = {
  hero: { file: "accueil-etudiants", alt: "Étudiants échangeant dans une bibliothèque universitaire, dossiers à la main" },
  solutions: { file: "etudiante-bibliotheque", alt: "Étudiante travaillant sur son ordinateur dans une bibliothèque" },
  amphi: { file: "amphi-etudiants", alt: "Étudiants concentrés dans un amphithéâtre" },
  projet: { file: "projet-numerique", alt: "Étudiants travaillant en groupe sur un projet numérique" },
  partenariats: { file: "professionnel-entreprise", alt: "Professionnel souriant travaillant sur son ordinateur en entreprise" },
  conseillere: { file: "conseillere-orientation", alt: "Jeune femme tenant un porte-documents" },
  actualites: { file: "actualites-reseaux", alt: "Smartphone filmant un événement, avec des réactions de réseaux sociaux" },
  parents: { file: "parents-eleve", alt: "Parent et élève préparant ensemble un choix d'orientation" },
} as const;

export type PhotoKey = keyof typeof photos;

const EXT = [".webp", ".avif", ".png", ".jpg", ".jpeg"];
const dims = manifest as unknown as Record<string, [number, number]>;

function find(dir: string, base: string): string | null {
  for (const ext of EXT) {
    const rel = `/images/${dir}/${base}${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}

export function captureAsset(key: CaptureKey) {
  const { file } = captures[key];
  const src = find("captures", file);
  const d = dims[`captures/${file}`];
  return src ? { src, width: d?.[0] ?? 660, height: d?.[1] ?? 1270 } : null;
}

export function photoSrc(key: PhotoKey) {
  return find("photos", photos[key].file);
}
