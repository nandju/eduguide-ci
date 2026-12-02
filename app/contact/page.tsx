import { Suspense } from "react";
import { Mail, Phone, MapPin, ShieldCheck, ExternalLink, Handshake } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Contactez Eduguide pour une demande d'information, de partenariat, de presse ou de collaboration.",
  path: "/contact",
});

export default function ContactPage() {
  const { email, phone, address } = site.contact;
  return (
    <>
      <PageHero
        n="08"
        eyebrow="Contact"
        title="Parlons de votre projet"
        photo="conseillere"
        intro="Une question, une demande de partenariat ou de presse ? Écrivez-nous : l'équipe Eduguide vous répondra dans les meilleurs délais."
      />
      <section className="py-16 sm:py-24" aria-label="Formulaire et coordonnées">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="card h-[640px] animate-pulse" />}>
              <ContactForm />
            </Suspense>
          </div>
          <aside className="space-y-6 lg:col-span-4" aria-label="Coordonnées">
            {(email || phone || address || site.socials.length > 0) && (
              <div className="card p-6">
                <h2 className="text-lg font-extrabold">Coordonnées</h2>
                <ul className="mt-4 space-y-3">
                  {email && <li className="flex items-center gap-3"><Mail className="size-5 text-green" aria-hidden /><a className="hover:text-green" href={`mailto:${email}`}>{email}</a></li>}
                  {phone && <li className="flex items-center gap-3"><Phone className="size-5 text-green" aria-hidden /><a className="hover:text-green" href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>}
                  {address && <li className="flex items-center gap-3"><MapPin className="size-5 text-green" aria-hidden />{address}</li>}
                </ul>
                {site.socials.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {site.socials.map((s) => (
                      <li key={s.href}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-semibold text-navy hover:border-green hover:text-green">
                          {s.label} <ExternalLink className="size-3.5" aria-hidden /><span className="sr-only">(nouvel onglet)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            <div className="card p-6">
              <Handshake className="size-7 text-green" aria-hidden />
              <h2 className="mt-4 text-lg font-extrabold">Établissements &amp; organisations</h2>
              <p className="mt-2 leading-relaxed text-muted">Pour une demande de partenariat, choisissez le motif « Partenariat » : votre demande sera orientée vers la bonne personne.</p>
            </div>
            <div className="rounded-2xl bg-navy p-6 text-white">
              <ShieldCheck className="size-7 text-green-500" aria-hidden />
              <h2 className="mt-4 text-lg font-extrabold text-white">Vos données</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Seules les informations nécessaires à votre demande sont collectées. Elles servent uniquement à vous répondre et ne sont
                ni cédées ni utilisées à des fins commerciales.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
