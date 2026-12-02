import Link from "next/link";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { mainNav, legalNav, site } from "@/lib/site";
import { Logo } from "./ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();
  const { email, phone, address } = site.contact;
  return (
    <footer className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="bg-grid-light absolute inset-0 opacity-60" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo dark />
          <p className="mt-5 max-w-sm leading-relaxed text-white/70">{site.description}</p>
        </div>

        <nav aria-label="Rubriques du site" className="md:col-span-4">
          <h2 className="text-sm font-bold tracking-widest text-white/50 uppercase">Rubriques</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-10 items-center text-white/80 transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="text-sm font-bold tracking-widest text-white/50 uppercase">Nous joindre</h2>
          <ul className="mt-5 space-y-3 text-white/80">
            {email && (
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-green-500" aria-hidden />
                <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
              </li>
            )}
            {phone && (
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-green-500" aria-hidden />
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-white">{phone}</a>
              </li>
            )}
            {address && (
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-green-500" aria-hidden />
                {address}
              </li>
            )}
            <li>
              <Link href="/contact" className="inline-flex min-h-10 items-center font-semibold text-green-500 hover:text-white">
                Formulaire de contact →
              </Link>
            </li>
          </ul>
          {site.socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-sm text-white/80 hover:border-white/40 hover:text-white"
                  >
                    {s.label} <ExternalLink className="size-3.5" aria-hidden />
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Eduguide. Tous droits réservés.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
