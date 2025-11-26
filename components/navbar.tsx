"use client"

import Link from "next/link"
import { ChevronDown, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navbar() {

  return (
    <nav className="fixed w-full top-0 z-50 bg-background border-b border-border/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          
      <div className="flex items-center">
        <div className="h-10 md:h-16 w-16 flex items-center justify-center">
          <Image
            src="/assets/images/logo_1.png"
            alt="ELAGRO ACADEMY logo"
            width={160}
            height={48}
            className="object-contain"
          />
        </div>
      </div>

          {/* Navigation Centre */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#" className="nav-link text-sm font-medium">
              ACCUEIL
            </Link>

            <Link href="#" className="nav-link text-sm font-medium">
              À PROPOS
            </Link>

            {/* Menu déroulant */}
            <div className="relative group">
              <button className="nav-link text-sm font-medium flex items-center gap-1 cursor-pointer">
                PLUS
                <ChevronDown
                  size={16}
                  className="group-hover:rotate-180 transition-transform duration-300"
                />
              </button>

              <div className="absolute left-0 mt-0 w-48 bg-card rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2">
                <Link
                  href="#"
                  className="block px-4 py-2 text-sm hover:bg-foreground/10 text-foreground"
                >
                  Tableau de bord
                </Link>
                <Link
                  href="#"
                  className="block px-4 py-2 text-sm hover:bg-foreground/10 text-foreground"
                >
                  Comptes
                </Link>
                <Link
                  href="#"
                  className="block px-4 py-2 text-sm hover:bg-foreground/10 text-foreground"
                >
                  Paramètres
                </Link>
              </div>
            </div>

            <Link
              href="#"
              className="nav-link text-sm font-medium flex items-center gap-1"
            >
              AIDE
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button className="btn-hover-effect group flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-foreground/20">
              OUVRIR UN COMPTE
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
