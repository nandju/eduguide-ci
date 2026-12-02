"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { mainNav } from "@/lib/site";
import { Logo } from "./ui/Logo";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fermeture après sélection (§10)
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b border-line bg-white/90 backdrop-blur-xl" : "bg-white/0",
      )}
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 2xl:px-10">
        <Logo className="shrink-0" />

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-0.5 2xl:gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative block rounded-lg px-2.5 py-2 text-[0.875rem] leading-none font-semibold whitespace-nowrap transition-colors 2xl:px-3.5 2xl:text-[0.92rem]",
                    isActive(item.href) ? "text-green" : "text-navy/80 hover:text-navy",
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-underline"
                      aria-hidden
                      className="absolute inset-x-2.5 -bottom-1 h-0.5 rounded-full bg-green 2xl:inset-x-3.5"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/application#telecharger"
            className="hidden min-h-11 items-center gap-2 rounded-[var(--radius-btn)] bg-green px-4 text-sm font-bold whitespace-nowrap text-white transition hover:bg-green-700 sm:inline-flex 2xl:px-5"
          >
            Télécharger<span className="hidden 2xl:inline">&nbsp;l&apos;app</span>
          </Link>
          <button
            ref={btnRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex size-12 items-center justify-center rounded-xl text-navy transition hover:bg-mist xl:hidden"
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            key="menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4.5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-y-auto border-t border-line bg-white xl:hidden"
          >
            <nav aria-label="Navigation mobile" className="container-x py-6">
              <motion.ul
                className="grid gap-1"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } } }}
              >
                {mainNav.map((item) => (
                  <motion.li key={item.href} variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex min-h-14 items-center gap-4 rounded-xl px-4 text-lg font-bold transition",
                        isActive(item.href) ? "bg-green-100 text-green-700" : "text-navy hover:bg-mist",
                      )}
                    >
                      <span className="w-7 text-xs font-bold text-muted tabular-nums">{item.n}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
              <Link
                href="/application#telecharger"
                onClick={() => setOpen(false)}
                className="mt-6 flex min-h-14 items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-green font-bold text-white"
              >
                Télécharger l&apos;application <ArrowRight className="size-4" aria-hidden />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
