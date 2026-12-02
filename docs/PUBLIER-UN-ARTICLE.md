# Publier un article dans « Actualités »

1. Copier `content/actualites/_modele-article.md`.
2. Le renommer avec l'adresse souhaitée, en minuscules et tirets : `calendrier-concours-2027.md` → `/actualites/calendrier-concours-2027`.
3. Remplir l'en-tête :
   ```yaml
   title: "Titre de l'article"
   date: 2027-01-15
   category: concours        # orientation | concours | admissions | formations | conseils
   excerpt: "Résumé de 1 à 2 phrases (affiché dans la liste et sur les réseaux sociaux)."
   image: /actualites/calendrier-concours.webp   # facultatif, fichier dans public/actualites/
   imageAlt: "Description de l'image"
   draft: false
   ```
4. Rédiger le texte en Markdown sous l'en-tête (`## Intertitre`, listes `-`, liens `[texte](url)`).
5. Commit + push : l'article est en ligne après le déploiement automatique (≈ 1 minute).

- `draft: true` : article visible uniquement en local (`npm run dev`), jamais en production.
- Supprimer `exemple-article-de-demonstration.md` lorsque les premiers vrais articles sont publiés.
- Les fichiers commençant par `_` ne sont jamais publiés.
- Pour une édition sans Git, ce format est directement compatible avec un CMS Git comme Decap CMS ou TinaCMS.
