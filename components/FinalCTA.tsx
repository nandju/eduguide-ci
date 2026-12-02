import Image from "next/image";
import { Button } from "./ui/Button";
import { PhoneMockup } from "./PhoneMockup";
import { Reveal } from "./ui/Reveal";
import { Scene3D } from "./three/Scene3D";
import { DownloadButtons } from "./DownloadButtons";
import { hasDownloads } from "@/lib/site";

/** Appel à l'action final : logo, smartphone et bouton clair (§9). */
export function FinalCTA({
  title = "Toute l'orientation, dans votre poche.",
  text = "Établissements, formations, filières et métiers : Eduguide réunit l'information utile pour faire des choix éclairés.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="cta-final">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div aria-hidden className="bg-grid-light absolute inset-0" />
          <div aria-hidden className="absolute -bottom-32 -left-24 size-96 rounded-full bg-green/25 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <Image src="/brand/eduguide-logo-512.png" alt="Logo Eduguide" width={72} height={72} />
              <h2 id="cta-final" className="h-section mt-6 text-white">{title}</h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/75">{text}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {hasDownloads() ? (
                  <DownloadButtons dark />
                ) : (
                  <>
                    <Button href="/application" variant="primary" arrow>Découvrir l&apos;application</Button>
                    <Button href="/contact" variant="outline-light">Contacter Eduguide</Button>
                  </>
                )}
              </div>
            </Reveal>
            <div className="relative flex min-h-[420px] items-center justify-center">
              <Scene3D variant="shapes" className="absolute inset-0 opacity-90" />
              <Reveal delay={120} className="relative">
                <PhoneMockup capture="accueil" size="md" tilt="right" />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
