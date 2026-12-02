import Image from "next/image";
import { photoSrc, photos, type PhotoKey } from "@/lib/assets";
import { cn } from "@/lib/cn";

/**
 * Photographie éditoriale (§8). Affiche la photo autorisée déposée dans /public/photos.
 * En son absence, une illustration géométrique aux couleurs de la marque est utilisée
 * (élément secondaire, décoratif) — aucune photo non licenciée n'est intégrée.
 */
export function Photo({
  photo,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  tone = "navy",
  position = "center",
}: {
  photo: PhotoKey;
  className?: string;
  priority?: boolean;
  sizes?: string;
  tone?: "navy" | "green" | "light";
  position?: string;
}) {
  const src = photoSrc(photo);
  return (
    <div className={cn("relative overflow-hidden rounded-3xl", className)}>
      {src ? (
        <Image src={src} alt={photos[photo].alt} fill priority={priority} sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      ) : (
        <GeometricArt tone={tone} />
      )}
    </div>
  );
}

export function GeometricArt({ tone = "navy" }: { tone?: "navy" | "green" | "light" }) {
  const bg =
    tone === "navy"
      ? "from-navy-700 via-navy to-navy-900"
      : tone === "green"
        ? "from-green-500 via-green to-green-700"
        : "from-white via-mist to-[#e3ebf6]";
  const stroke = tone === "light" ? "rgb(16 38 75 / 0.12)" : "rgb(255 255 255 / 0.12)";
  const fillA = tone === "green" ? "rgb(16 38 75 / 0.85)" : "#078a50";
  const fillB = tone === "light" ? "#10264b" : "rgb(255 255 255 / 0.9)";
  return (
    <div aria-hidden className={cn("absolute inset-0 bg-gradient-to-br", bg)}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`g-${tone}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke={stroke} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#g-${tone})`} />
        <circle cx="320" cy="70" r="70" fill="none" stroke={stroke} strokeWidth="1.5" />
        <circle cx="320" cy="70" r="40" fill="none" stroke={stroke} strokeWidth="1.5" />
        <g transform="translate(90 120) rotate(-18)">
          <rect x="0" y="0" width="120" height="120" rx="18" fill={fillA} opacity="0.92" />
        </g>
        <g transform="translate(170 150) rotate(12)">
          <rect x="0" y="0" width="90" height="90" rx="14" fill={fillB} opacity="0.18" />
        </g>
        <polygon points="300,190 350,280 250,280" fill={fillA} opacity="0.55" />
        <circle cx="60" cy="60" r="10" fill={fillB} opacity="0.5" />
        <circle cx="360" cy="230" r="6" fill={fillB} opacity="0.6" />
      </svg>
    </div>
  );
}
