import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
  as: H = "h2",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow", dark && "text-green-500", align === "center" && "justify-center")}>{eyebrow}</p>}
      <H className={cn("h-section mt-3", dark && "text-white")}>{title}</H>
      {intro && <p className={cn("lead mt-4", dark && "text-white/75")}>{intro}</p>}
    </Reveal>
  );
}
