"use client";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";

/** Respecte « réduire les animations » du système pour toutes les animations Framer Motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Barre de progression de lecture, fine, aux couleurs de la marque. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-green to-green-500"
    />
  );
}
