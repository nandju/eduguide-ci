import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "light" | "outline-light";

const styles: Record<Variant, string> = {
  primary:
    "bg-green text-white shadow-[0_8px_20px_-8px_rgb(7_138_80/0.6)] hover:bg-green-700 active:bg-green-700 active:translate-y-px",
  secondary:
    "border border-navy/15 bg-white text-navy hover:border-navy/40 hover:bg-mist active:translate-y-px",
  light: "bg-white text-navy hover:bg-green-100 active:translate-y-px",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/10 active:translate-y-px",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

export function Button({ href, children, variant = "primary", className, arrow = false, external = false }: Props) {
  const cls = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] px-6 py-3 text-[0.95rem] font-bold transition duration-200",
    styles[variant],
    className,
  );
  const icon = external ? (
    <ExternalLink aria-hidden className="size-4" />
  ) : arrow ? (
    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
  ) : null;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        {icon}
        <span className="sr-only">(lien externe, nouvel onglet)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {icon}
    </Link>
  );
}
