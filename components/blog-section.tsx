"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, PenTool } from "lucide-react"

const articles = [
  {
    id: 1,
    title: "Venus Finance arrive sur iPadOS, profitez-en maintenant !",
    description:
      "Découvrez la nouvelle version de Venus Finance pour iPad : plus rapide, plus fluide, et pensée pour une gestion financière agréable.",
    category: "Mises à jour",
    date: "19 Nov 2024",
    image: "/assets/images/illustrations/page-accueil/blog-article-ipad.png",
  },
  {
    id: 2,
    title: "Nouvelles fonctionnalités pour améliorer votre expérience",
    description:
      "Nous avons ajouté plusieurs outils pour faciliter vos tontines, paiements et rechargements. Tout va encore plus vite !",
    category: "Fonctionnalités",
    date: "15 Nov 2024",
    image: "/assets/images/illustrations/page-accueil/blog-article-features.png",
  },
  {
    id: 3,
    title: "Sécurité renforcée : votre argent et vos données encore mieux protégés",
    description:
      "Venus Finance intègre de nouveaux systèmes de sécurité pour garantir la protection totale de vos transactions.",
    category: "Sécurité",
    date: "10 Nov 2024",
    image: "/assets/images/illustrations/page-accueil/blog-article-security.png",
  },
]


export function BlogSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? articles.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === articles.length - 1 ? 0 : prev + 1))
  }

  const currentArticle = articles[currentIndex]

  return (
    <section className="relative w-full bg-background py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 flex items-center justify-center gap-2">
          <PenTool className="h-5 w-5" />
          <span className="text-sm font-semibold tracking-wider text-foreground">BLOG</span>
        </div>

        {/* Title */}
        <h2 className="mb-16 text-center text-5xl font-base text-foreground md:text-6xl">Actualités & Articles</h2>

        {/* Content */}
        <div className="mb-12 grid gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left: Featured Article Card */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-sm">
              {/* Card with accent border */}
              <div className="relative overflow-hidden rounded-3xl border border-foreground/20 bg-card/50 p-6 backdrop-blur-sm">
                {/* Decorative left border accent */}
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-foreground/60 to-transparent"></div>

                {/* Phone mockup image area */}
                <div className="mb-6 aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-foreground/10 to-background">
                  <img
                    src={currentArticle.image || "/placeholder.svg"}
                    alt={currentArticle.title}
                    className="h-full w-full object-cover transition-transform duration-500"
                  />
                </div>

                {/* Article branding */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground/10">
                    <span className="text-xs font-bold">VF</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Venus Finance</p>
                    <p className="text-xs text-foreground/60">L’avenir de la finance digitale</p>
                  </div>
                </div>

                {/* Download button */}
                <button className="w-full rounded-full bg-foreground/10 py-2 px-4 text-xs font-semibold text-foreground transition-all hover:bg-foreground/20">
                  Télécharger maintenant
                </button>
              </div>
            </div>
          </div>

          {/* Right: Article Content */}
          <div className="flex flex-col justify-center">
            {/* Category and date */}
            <div className="mb-6 flex items-center gap-3">
              <span className="font-semibold text-foreground">{currentArticle.category}</span>
              <span className="text-sm text-foreground/60">{currentArticle.date}</span>
            </div>

            {/* Title */}
            <h3 className="mb-6 text-4xl font-bold leading-tight text-foreground md:text-5xl">
              {currentArticle.title}
            </h3>

            {/* Description */}
            <p className="mb-8 text-lg text-foreground/70 leading-relaxed">{currentArticle.description}</p>

            {/* Navigation arrows */}
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrevious}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/30 transition-all hover:border-foreground hover:bg-foreground/10"
                aria-label="Previous article"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/30 transition-all hover:border-foreground hover:bg-foreground/10"
                aria-label="Next article"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Browse All Articles Button */}
        <div className="flex justify-center">
          <button className="rounded-full border border-foreground/30 px-8 py-3 font-semibold text-foreground transition-all hover:border-foreground hover:bg-foreground/10">
            TOUS LES ARTICLES
          </button>
        </div>
      </div>
    </section>
  )
}
