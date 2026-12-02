"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { SceneVariant } from "./scenes";
import { cn } from "@/lib/cn";

// Three.js n'est chargé qu'à l'approche de la scène : il ne retarde jamais le contenu (§12, §15.2).
const SceneCanvas = dynamic(() => import("./scenes"), { ssr: false, loading: () => null });

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Élément 3D décoratif.
 * - monté uniquement lorsqu'il approche de l'écran ;
 * - animation suspendue hors écran ;
 * - image fixe si l'utilisateur préfère réduire les animations.
 */
export function Scene3D({ variant, className }: { variant: SceneVariant; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(webglAvailable());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);

    const el = ref.current;
    let io: IntersectionObserver | undefined;
    if (el) {
      io = new IntersectionObserver(
        ([e]) => {
          setInView(e.isIntersecting);
          if (e.isIntersecting) setMounted(true);
        },
        { rootMargin: "200px 0px" },
      );
      io.observe(el);
    }
    return () => {
      mq.removeEventListener("change", onChange);
      io?.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none", className)}>
      {mounted && supported && <SceneCanvas variant={variant} active={inView} reduced={reduced} />}
    </div>
  );
}
