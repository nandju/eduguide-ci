/**
 * Contenus « À propos » à valider par Eduguide (§6.6, §17).
 * - L'équipe n'est affichée que si des membres sont renseignés (noms, fonctions et photos AUTORISÉS).
 *   Photos à placer dans /public/equipe.
 */
export const team: { name: string; role: string; photo: string }[] = [
  // { name: "Prénom Nom", role: "Fonction", photo: "/equipe/prenom-nom.webp" },
];

export const history = {
  intro:
    "Eduguide est né d'un constat partagé par de nombreux élèves, étudiants et parents : l'information sur les établissements, les formations et les métiers est souvent dispersée et difficile à comparer. Le projet a été conçu pour la rassembler dans une application simple, au service de l'orientation.",
  /** Étapes clés de l'histoire du projet — à compléter avec les informations validées. */
  milestones: [] as { when: string; title: string; text: string }[],
  // ex. { when: "2025", title: "Naissance du projet", text: "..." }
};
