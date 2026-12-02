import { Apple, Play, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Liens officiels de téléchargement (§2, §13) — affichés seulement lorsqu'ils sont fournis. */
export function DownloadButtons({ dark = false, className }: { dark?: boolean; className?: string }) {
  const { appStore, googlePlay } = site.downloads;
  const base = cn(
    "inline-flex min-h-14 items-center gap-3 rounded-xl px-5 py-2.5 transition",
    dark ? "bg-white text-navy hover:bg-green-100" : "bg-navy text-white hover:bg-navy-700",
  );

  if (!appStore && !googlePlay) {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-3 rounded-xl border px-5 py-3.5",
          dark ? "border-white/20 text-white/85" : "border-line bg-white text-navy",
          className,
        )}
      >
        <Clock className="size-5 text-green" aria-hidden />
        <p className="text-sm">
          <strong className="font-bold">Bientôt disponible</strong> sur App Store et Google Play.
        </p>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {appStore && (
        <a href={appStore} target="_blank" rel="noopener noreferrer" className={base}>
          <Apple className="size-6" aria-hidden />
          <span className="text-left leading-tight">
            <span className="block text-[0.7rem] opacity-75">Télécharger sur l&apos;</span>
            <span className="block font-bold">App Store</span>
          </span>
          <span className="sr-only">(lien externe)</span>
        </a>
      )}
      {googlePlay && (
        <a href={googlePlay} target="_blank" rel="noopener noreferrer" className={base}>
          <Play className="size-6" aria-hidden />
          <span className="text-left leading-tight">
            <span className="block text-[0.7rem] opacity-75">Disponible sur</span>
            <span className="block font-bold">Google Play</span>
          </span>
          <span className="sr-only">(lien externe)</span>
        </a>
      )}
    </div>
  );
}
