import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/** Logo officiel — ratio conservé, aucune déformation (§19). */
export function Logo({ dark = false, className, size = 40 }: { dark?: boolean; className?: string; size?: number }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5", className)} aria-label="Eduguide — retour à l'accueil">
      <Image src="/brand/eduguide-logo-512.png" alt="" width={size} height={size} priority className="shrink-0" />
      <span className={cn("text-[1.35rem] font-extrabold tracking-tight", dark ? "text-white" : "text-navy")}>
        Eduguide
      </span>
    </Link>
  );
}
