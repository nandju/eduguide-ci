import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Politique de confidentialité", description: "Comment Eduguide traite les données personnelles collectées via le site.", path: "/confidentialite" });

export default function Page() {
  return (
    <LegalPage title="Politique de confidentialité" updated="décembre 2026">
      <h2>Responsable du traitement</h2>
      <p>[Raison sociale Eduguide], [adresse]. Contact : [e-mail officiel].</p>
      <h2>Données collectées</h2>
      <p>Le site collecte uniquement les données saisies dans le formulaire de contact : nom, adresse e-mail, objet, motif (facultatif) et message. Aucun compte utilisateur n&apos;est créé sur le site.</p>
      <h2>Finalité</h2>
      <p>Ces données servent exclusivement à répondre à votre demande d&apos;information, de partenariat, de presse ou de collaboration. Elles ne sont ni vendues, ni cédées, ni utilisées à des fins publicitaires.</p>
      <h2>Base légale et durée de conservation</h2>
      <p>Le traitement repose sur votre consentement, recueilli lors de l&apos;envoi du formulaire. Les messages sont conservés [durée, ex. 12 mois] après le dernier échange, puis supprimés.</p>
      <h2>Destinataires</h2>
      <p>Les messages sont transmis par e-mail à l&apos;équipe Eduguide via un prestataire d&apos;envoi ([nom du prestataire]). Le site ne stocke pas les messages.</p>
      <h2>Vos droits</h2>
      <p>Conformément à la loi ivoirienne n° 2013-450 relative à la protection des données à caractère personnel, vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;opposition et de suppression. Pour l&apos;exercer : [e-mail officiel]. Vous pouvez également saisir l&apos;ARTCI.</p>
      <h2>Cookies et mesure d&apos;audience</h2>
      <p>Le site n&apos;utilise pas de cookies publicitaires. [Préciser l&apos;outil de mesure d&apos;audience s&apos;il est ajouté.]</p>
      <h2>Sécurité</h2>
      <p>Le site est servi exclusivement en HTTPS. Le formulaire est protégé contre le spam et aucune clé d&apos;accès n&apos;est exposée dans le navigateur.</p>
    </LegalPage>
  );
}
