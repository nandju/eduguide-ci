import type { LucideIcon } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { Tilt } from "./motion/Tilt";
import { Parallax } from "./motion/Parallax";
import { cn } from "@/lib/cn";

/** Bloc fonctionnalité : texte d'un côté, smartphone(s) de l'autre, sens alterné (§6.2). */
export function FeatureBlock({
  id,
  index,
  eyebrow,
  title,
  benefit,
  caption,
  points,
  reverse = false,
  visual,
  tone = "white",
}: {
  id: string;
  index?: string;
  eyebrow: string;
  title: string;
  benefit: string;
  caption?: string;
  points?: { icon: LucideIcon; title: string; text: string }[];
  reverse?: boolean;
  visual: React.ReactNode;
  tone?: "white" | "mist";
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-16 sm:py-24", tone === "mist" && "bg-mist")}>
      <div className="container-x grid items-center gap-12 md:grid-cols-2 lg:gap-20">
        <div className={cn(reverse && "md:order-2")}>
          <Reveal>
            <p className="eyebrow">
              {index && <span className="tabular-nums">{index}</span>} {eyebrow}
            </p>
            <h2 id={`${id}-title`} className="h-section mt-4">{title}</h2>
            <p className="lead mt-5">{benefit}</p>
          </Reveal>
          {points && (
            <ul className="mt-8 space-y-4">
              {points.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 80} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green">
                    <p.icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-navy">{p.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          )}
          {caption && (
            <Reveal>
              <p className="mt-6 border-l-2 border-green/40 pl-4 text-sm text-muted italic">{caption}</p>
            </Reveal>
          )}
        </div>
        <Reveal delay={120} className={cn("relative flex justify-center", reverse && "md:order-1")}>
          <div aria-hidden className="absolute inset-x-6 top-1/2 h-3/4 -translate-y-1/2 rounded-[3rem] bg-gradient-to-br from-green-100 via-mist to-[#dbe5f4]" />
          <div aria-hidden className="bg-grid absolute inset-x-6 top-1/2 h-3/4 -translate-y-1/2 rounded-[3rem] opacity-70" />
          <Parallax speed={24} className="relative py-6"><Tilt>{visual}</Tilt></Parallax>
        </Reveal>
      </div>
    </section>
  );
}
