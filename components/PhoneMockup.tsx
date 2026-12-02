import Image from "next/image";
import { captureAsset, captures, type CaptureKey } from "@/lib/assets";
import { cn } from "@/lib/cn";

const widths = {
  xl: "w-[250px] sm:w-[280px] lg:w-[300px]",
  lg: "w-[236px] sm:w-[260px] lg:w-[280px]",
  md: "w-[200px] sm:w-[220px] lg:w-[240px]",
  sm: "w-[150px] sm:w-[170px] lg:w-[190px]",
};

/**
 * Mockup de smartphone homogène (§9, §9.1).
 * - La capture officielle (déjà encadrée) est intégrée TELLE QUELLE : ni recadrage, ni déformation.
 * - Tant que la capture n'est pas déposée dans /public/images/captures, un écran neutre aux couleurs
 *   de la marque est affiché — aucun écran d'application n'est inventé.
 */
export function PhoneMockup({
  capture,
  size = "lg",
  tilt,
  priority = false,
  className,
  alt,
}: {
  capture: CaptureKey;
  size?: keyof typeof widths;
  tilt?: "left" | "right";
  priority?: boolean;
  className?: string;
  alt?: string;
}) {
  const asset = captureAsset(capture);
  const label = captures[capture].label;
  const tiltCls = cn(tilt === "left" && "phone-tilt-left", tilt === "right" && "phone-tilt-right");

  // Capture officielle déjà présentée dans un cadre de smartphone : intégrée telle quelle,
  // ratio d'origine conservé, sans recadrage ni second cadre.
  if (asset) {
    return (
      <figure className={cn("relative shrink-0", widths[size], tiltCls, className)} data-capture={captures[capture].file}>
        <Image
          src={asset.src}
          width={asset.width}
          height={asset.height}
          alt={alt ?? `Capture de l'application Eduguide : ${label}`}
          priority={priority}
          sizes="(max-width: 640px) 260px, 320px"
          className="h-auto w-full drop-shadow-[0_28px_40px_rgb(10_26_54/0.35)]"
        />
        <figcaption className="sr-only">{label}</figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={cn(
        "relative shrink-0",
        widths[size],
        tiltCls,
        className,
      )}
      data-capture={captures[capture].file}
    >
      <div className="relative rounded-[2.6rem] bg-gradient-to-b from-[#1d2b45] to-[#0b1426] p-[9px] shadow-[var(--shadow-phone)] ring-1 ring-white/10">
        {/* boutons latéraux */}
        <span aria-hidden className="absolute top-24 -left-[3px] h-10 w-[3px] rounded-l bg-[#16223a]" />
        <span aria-hidden className="absolute top-36 -left-[3px] h-14 w-[3px] rounded-l bg-[#16223a]" />
        <span aria-hidden className="absolute top-32 -right-[3px] h-20 w-[3px] rounded-r bg-[#16223a]" />

        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.05rem] bg-white">
          <BrandScreen label={label} />
          {/* Dynamic island discrète */}
          <span aria-hidden className="absolute top-2 left-1/2 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-[#0b1426]" />
        </div>
      </div>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}

function BrandScreen({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={`Emplacement de la capture officielle : ${label}`}
      className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-white via-mist to-[#e6eef8] px-6 text-center"
    >
      <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
      <Image src="/brand/eduguide-logo-512.png" alt="" width={84} height={84} className="relative" />
      <p className="relative text-lg font-extrabold text-navy">Eduguide</p>
      <p className="relative rounded-full bg-white/80 px-3 py-1 text-[0.7rem] font-semibold text-muted ring-1 ring-line">
        {label}
      </p>
    </div>
  );
}
