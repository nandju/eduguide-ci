# Eduguide — Site vitrine

Site vitrine officiel d'Eduguide, conforme au **Cahier des charges v1.0 (décembre 2026)**.
Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Three.js / React Three Fiber · Lucide.

## Démarrer

```bash
pnpm install
pnpm dev           # http://localhost:3000
pnpm build         # build de production
```

## Déploiement Vercel

1. Pousser ce dossier sur le dépôt GitHub (voir « Remplacer le contenu du dépôt existant »).
2. Sur Vercel : *Add New Project* → importer le dépôt → framework détecté automatiquement.
3. Variables d'environnement (Settings → Environment Variables) — voir `.env.example` :
   | Variable | Rôle |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | URL publique (SEO, sitemap, Open Graph) |
   | `RESEND_API_KEY` | Clé [Resend](https://resend.com) pour l'envoi du formulaire (**serveur uniquement**) |
   | `CONTACT_TO_EMAIL` | Adresse qui reçoit les messages |
   | `CONTACT_FROM_EMAIL` | Expéditeur (domaine vérifié dans Resend) |
4. Ajouter le domaine fourni par Eduguide (Settings → Domains). HTTPS est automatique (HSTS activé dans `next.config.ts`).

### Dépôt Git

Dépôt : https://github.com/nandju/eduguide-ci — le projet est à la **racine** du dépôt.
Committer `pnpm-lock.yaml` (Vercel l'utilise pour installer exactement les mêmes versions).

## Ce qu'Eduguide doit fournir (§17) — et où le déposer

| Élément | Emplacement | Effet |
|---|---|---|
| **Captures officielles** de l'app | `public/images/captures/` (noms ci-dessous) | Détectées automatiquement au build, intégrées sans recadrage |
| Photos autorisées | `public/images/photos/` (noms ci-dessous) | Remplacent les illustrations géométriques |
| Liens App Store / Google Play | `lib/site.ts` → `downloads` | Les boutons de téléchargement apparaissent partout |
| E-mail, téléphone, adresse | `lib/site.ts` → `contact` | Affichés dans le pied de page et la page Contact |
| Réseaux sociaux | `lib/site.ts` → `socials` | Affichés uniquement s'ils sont renseignés |
| Équipe (noms, fonctions, photos autorisés) | `lib/about.ts` + `public/equipe/` | La section équipe s'affiche |
| Étapes de l'histoire | `lib/about.ts` → `milestones` | Frise chronologique |
| Mentions légales / confidentialité | `app/mentions-legales`, `app/confidentialite` | Compléter les champs `[...]` puis retirer l'encadré « Modèle » |

### Captures (`public/images/captures/`)

Les captures fournies sont **déjà dans un cadre de smartphone** : elles sont détourées (fond transparent) et affichées telles quelles.

| Fichier | Écran | Statut |
|---|---|---|
| `accueil.webp` | Accueil / recherche | ✅ fourni |
| `liste-etablissements.webp` | Liste filtrée par ville | ✅ fourni |
| `fiche-etablissement-ufhb.webp` | Fiche UFHB, onglet Programmes | ✅ fourni |
| `creer-un-compte.webp` | Création de compte (données personnelles floutées) | ✅ fourni |
| `explorer-filieres` | Explorer les filières | ⏳ à fournir |
| `fiche-filiere-vue-ensemble` | Fiche filière — vue d'ensemble | ⏳ à fournir |
| `fiche-filiere-debouches` | Fiche filière — débouchés | ⏳ à fournir |

### Photos (`public/images/photos/`)

| Fichier | Utilisation |
|---|---|
| `accueil-etudiants.webp` | Hero de l'accueil |
| `etudiante-bibliotheque.webp` | Nos solutions |
| `amphi-etudiants.webp` | À propos — mission |
| `projet-numerique.webp` | À propos — histoire |
| `professionnel-entreprise.webp` | Partenariats |
| `conseillere-orientation.webp` | Contact |
| `actualites-reseaux.webp` | Actualités |
| `parents-eleve` | Nos solutions — parents (⏳ à fournir) |

Pour en ajouter : voir le prompt n° 1 dans [docs/PROMPTS.md](docs/PROMPTS.md).
Service d'e-mails : [docs/SERVICE-EMAIL.md](docs/SERVICE-EMAIL.md).

## Actualités (CMS léger)

Voir **[docs/PUBLIER-UN-ARTICLE.md](docs/PUBLIER-UN-ARTICLE.md)**. Sans article publié, la rubrique affiche un état vide soigné.

## Conformité au cahier des charges

- 8 rubriques dans l'ordre imposé (menu + pied de page) ; ancres « Sur cette page » sur les pages longues.
- **Conseiller vocal IA absent** de toutes les pages, menus, visuels et CTA.
- Couleurs : bleu nuit `#10264B`, vert `#078A50`, blanc, gris `#F2F5FA`. Police Manrope (auto-hébergée). Icônes : Lucide uniquement.
- Mobile-first, testé de 320 px à 1440 px sans débordement horizontal.
- Animations Framer Motion (`motion`) : apparitions au défilement, entrée en cascade du hero, parallaxe, inclinaison 3D des smartphones au survol, soulignement animé du menu, transitions de page, barre de progression — toutes désactivées si « réduire les animations » est activé.
- 3D (Three.js) : décorative, chargée à la demande, mise en pause hors écran, figée si « réduire les animations » est activé, absente si WebGL indisponible — elle ne retarde jamais le contenu.
- SEO : titre/description uniques, Open Graph, `sitemap.xml`, `robots.txt`, favicon, données structurées. Page 404 personnalisée.
- Formulaire : validation client + serveur, champ piège, délai minimal, limitation de débit, consentement, message de confirmation. Clés uniquement côté serveur.
- En-têtes de sécurité (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy).

## Sauvegardes et mises à jour (§13)

- **Code et contenus** : versionnés dans Git (chaque modification = un commit, restauration possible à tout moment).
- **Déploiements** : Vercel conserve chaque déploiement ; *Instant Rollback* permet de revenir à une version précédente en un clic.
- **Procédure de mise à jour** : modifier → `pnpm build` en local → commit → push sur `main` → déploiement automatique. Pour les changements importants, travailler sur une branche : Vercel crée une URL de prévisualisation à valider avant fusion.
- **Dépendances** : `pnpm outdated` puis `pnpm update` tous les 3 mois, suivi d'un build de vérification.

## Structure

```
app/                pages (une par rubrique), API contact, sitemap, robots, 404
components/         Header, Footer, PhoneMockup, Photo, FeatureBlock, ContactForm…
components/three/   scènes 3D (toque, réseau, orbite, formes)
content/actualites/ articles Markdown
lib/                configuration (site.ts, assets.ts, about.ts), SEO, articles
public/             logo, captures, photos, image Open Graph
```
