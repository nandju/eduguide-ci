# Prompts prêts à l'emploi (Claude Code / Cursor)

À coller dans votre assistant de code, à la racine du projet.

---

## 1. Ajouter ou remplacer des images

```
Dans ce projet Next.js (pnpm), les médias sont dans public/images :
- public/images/captures : captures officielles de l'app Eduguide, DÉJÀ dans un cadre de smartphone, fond transparent (.webp)
- public/images/photos : photos éditoriales (.webp, 2000 px max)
La correspondance nom de fichier → emplacement est dans lib/assets.ts (objets `captures` et `photos`) ;
lib/images-manifest.json contient les dimensions [largeur, hauteur].

Tâche : j'ai déposé de nouvelles images dans public/images/_a-traiter/.
Pour chacune :
1. Identifie ce qu'elle montre (regarde l'image).
2. Si c'est une capture de l'app dans un cadre de téléphone : détoure le fond blanc (fond transparent),
   recadre au plus près, exporte en .webp qualité 90 dans public/images/captures avec le nom attendu par lib/assets.ts
   (ex. explorer-filieres, fiche-filiere-vue-ensemble, fiche-filiere-debouches).
   MASQUE (flou fort) toute donnée personnelle visible : nom, e-mail, téléphone.
3. Si c'est une photo : convertis en .webp qualité 80, 2000 px de large max, dans public/images/photos,
   puis ajoute/associe une entrée dans `photos` (lib/assets.ts) avec un texte alternatif descriptif en français.
4. Mets à jour lib/images-manifest.json avec les dimensions.
5. N'ajoute AUCUNE image évoquant un conseiller vocal ou une IA (exclu par le cahier des charges).
6. Supprime public/images/_a-traiter, lance `pnpm build` et corrige toute erreur.
```

## 2. Brancher le service d'e-mails (Resend)

```
Le formulaire de contact (components/ContactForm.tsx → app/api/contact/route.ts) envoie via l'API Resend
avec fetch, en lisant RESEND_API_KEY, CONTACT_TO_EMAIL et CONTACT_FROM_EMAIL.
1. Vérifie que .env.local existe (sinon crée-le depuis .env.example) et que ces 3 variables sont définies ;
   ne commite jamais .env.local.
2. Lance `pnpm dev`, envoie une requête de test valide à POST /api/contact (champ t = Date.now() - 5000,
   consentement: true, site_web vide) et affiche la réponse.
3. Si la réponse n'est pas { ok: true }, diagnostique (clé invalide, domaine non vérifié, expéditeur non autorisé)
   et explique-moi la correction côté Resend.
4. Ajoute aussi un e-mail d'accusé de réception envoyé au visiteur (sujet « Nous avons bien reçu votre message »,
   texte court aux couleurs Eduguide, sans répéter son message), uniquement si l'envoi principal a réussi.
```

## 3. Renforcer l'anti-spam (Cloudflare Turnstile, gratuit)

```
Ajoute Cloudflare Turnstile au formulaire de contact :
- widget invisible/managed dans components/ContactForm.tsx (clé publique NEXT_PUBLIC_TURNSTILE_SITE_KEY),
- vérification serveur dans app/api/contact/route.ts via https://challenges.cloudflare.com/turnstile/v0/siteverify
  (clé TURNSTILE_SECRET_KEY), refus 403 si invalide,
- si les clés sont absentes, le formulaire continue de fonctionner sans Turnstile (dev),
- mets à jour .env.example et docs/SERVICE-EMAIL.md. Respecte l'accessibilité (pas de CAPTCHA visuel bloquant).
```

## 4. Publier les liens des stores

```
Dans lib/site.ts, renseigne downloads.appStore = "<URL App Store>" et downloads.googlePlay = "<URL Google Play>".
Vérifie que les boutons apparaissent sur /application#telecharger et dans l'appel à l'action final, puis `pnpm build`.
```
