# Service d'e-mails du formulaire de contact (Resend)

Le formulaire `/contact` envoie les messages à l'équipe Eduguide via **Resend** (API d'envoi d'e-mails).
Le code est déjà prêt (`app/api/contact/route.ts`) : il ne manque que la configuration.

## 1. Créer le compte et vérifier le domaine (≈ 15 min)

1. Créer un compte sur https://resend.com (offre gratuite : 3 000 e-mails/mois, 100/jour — largement suffisant).
2. **Domains → Add Domain** → saisir le domaine d'Eduguide (ex. `eduguide.ci`). Région : *Ireland (eu-west-1)*.
3. Resend affiche des enregistrements DNS (MX, TXT SPF, TXT DKIM). Les ajouter chez le registrar du domaine.
4. Attendre le statut **Verified** (quelques minutes à quelques heures).
5. **API Keys → Create API Key** → permission *Sending access*, domaine `eduguide.ci` → copier la clé `re_…` (affichée une seule fois).

> En attendant la vérification du domaine, on peut tester avec l'expéditeur `onboarding@resend.dev`,
> mais Resend n'envoie alors **qu'à l'adresse du compte Resend**.

## 2. Variables d'environnement

**Vercel** → projet → *Settings → Environment Variables* (cocher Production + Preview) :

| Nom | Valeur |
|---|---|
| `RESEND_API_KEY` | `re_xxxxxxxx` |
| `CONTACT_TO_EMAIL` | adresse qui reçoit les messages, ex. `contact@eduguide.ci` |
| `CONTACT_FROM_EMAIL` | `Eduguide <site@eduguide.ci>` (adresse du domaine vérifié) |
| `NEXT_PUBLIC_SITE_URL` | `https://www.eduguide.ci` |

Puis **Deployments → ⋯ → Redeploy** (les variables ne s'appliquent qu'au déploiement suivant).

**En local** : copier `.env.example` en `.env.local` et remplir les mêmes valeurs (ce fichier n'est jamais commité).

## 3. Tester

1. Ouvrir `/contact`, remplir le formulaire, attendre au moins 3 secondes avant d'envoyer (protection anti-robot).
2. Le message doit arriver sur `CONTACT_TO_EMAIL` ; **Répondre** répond directement au visiteur (`reply_to`).
3. En cas d'échec : Resend → *Logs*, et Vercel → *Logs* (recherche `[contact]`).

Comportement sans configuration : en local, le message s'affiche dans le terminal ; en production, le visiteur voit
« service momentanément indisponible » (aucun message n'est perdu silencieusement).

## Sécurité en place

Validation serveur (zod) · champ piège invisible · délai minimal de saisie · 5 envois max / 10 min / IP ·
échappement HTML · clés uniquement côté serveur · consentement obligatoire.
Pour un anti-spam plus fort en production, voir le prompt « Turnstile » dans `docs/PROMPTS.md`.
