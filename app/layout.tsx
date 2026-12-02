import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { MotionProvider, ScrollProgress } from "@/components/motion/MotionProvider";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Orientation scolaire et professionnelle en Côte d'Ivoire`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "orientation scolaire",
    "orientation professionnelle",
    "Côte d'Ivoire",
    "établissements",
    "universités",
    "grandes écoles",
    "filières",
    "métiers",
    "concours",
    "bacheliers",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "/",
    title: `${site.name} — Orientation scolaire et professionnelle`,
    description: site.description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Eduguide" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#10264B",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/eduguide-logo-512.png`,
  description: site.description,
  ...(site.contact.email ? { email: site.contact.email } : {}),
  ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main id="contenu" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
