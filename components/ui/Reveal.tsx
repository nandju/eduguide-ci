"use client";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

const tags = { div: motion.div, li: motion.li, section: motion.section, article: motion.article };

/**
 * Apparition au défilement (Framer Motion).
 * Discrète, jouée une seule fois, désactivée si l'utilisateur préfère réduire les animations (MotionConfig).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  y = 26,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof typeof tags;
  y?: number;
}) {
  const Tag = tags[as];
  return (
    <Tag
      className={cn(className)}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.75, delay: delay / 1000, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Tag>
  );
}
