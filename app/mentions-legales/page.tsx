import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Mentions légales", description: "Mentions légales du site Eduguide.", path: "/mentions-legales" });

export default function Page() {
  return (
    <LegalPage title="Mentions légales" updated="décembre 2026">
      <h2>Éditeur du site</h2>
      <p>[Raison sociale] — [forme juridique] au capital de [montant]<br />Siège : [adresse], Côte d&apos;Ivoire<br />RCCM : [numéro] — Compte contribuable : [numéro]<br />Directeur de la publication : [nom]<br />Contact : [e-mail officiel]</p>
      <h2>Hébergement</h2>
      <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com</p>
      <h2>Propriété intellectuelle</h2>
      <p>Le logo, la marque Eduguide, les captures de l&apos;application et l&apos;ensemble des contenus de ce site sont protégés. Toute reproduction sans autorisation écrite préalable est interdite. Les photographies sont utilisées sous licence ou avec l&apos;autorisation des personnes concernées.</p>
      <h2>Responsabilité</h2>
      <p>Ce site présente l&apos;application Eduguide. Les informations détaillées sur les établissements, filières et métiers sont consultables dans l&apos;application. Eduguide s&apos;efforce d&apos;assurer l&apos;exactitude des informations publiées, sans pouvoir garantir leur exhaustivité.</p>
      <h2>Données personnelles</h2>
      <p>Voir la <a href="/confidentialite">politique de confidentialité</a>.</p>
    </LegalPage>
  );
}
