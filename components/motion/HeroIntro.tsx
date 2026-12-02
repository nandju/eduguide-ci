"use client";
import { motion } from "motion/react";

/** Entrée en cascade du texte du hero. */
export function HeroIntro({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } } }}
    >
      {children}
    </motion.div>
  );
}

export function HeroItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Entrée des smartphones du hero : le principal monte, les secondaires glissent depuis les côtés. */
export function PhoneEnter({
  children,
  from = "up",
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  from?: "up" | "left" | "right";
  delay?: number;
  className?: string;
}) {
  const initial = from === "up" ? { opacity: 0, y: 60, scale: 0.96 } : { opacity: 0, x: from === "left" ? -50 : 50, rotate: from === "left" ? -4 : 4 };
  return (
    <motion.div
      className={className}
      initial={initial}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      transition={{ duration: 1, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
