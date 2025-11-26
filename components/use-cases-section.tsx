"use client"

import { useState } from "react"
import { ChevronRight, ArrowRight, Building2, Rocket, Briefcase, Users } from "lucide-react"

const USE_CASES = [
  {
    id: "enterprises",
    title: "Pour les entreprises",
    icon: Building2, // 🔥 Lucide icon
    description:
      "Des solutions puissantes et sécurisées pour gérer vos flux financiers, optimiser vos opérations et accompagner la croissance de votre organisation.",
    image: "/assets/images/illustrations/page-accueil/professional-team-office-enterprise.png",
    highlight: "Sécurité de niveau professionnel"
  },
  {
    id: "startups",
    title: "Pour les startups",
    icon: Rocket, // 🔥 Lucide icon
    description:
      "Des outils flexibles et rapides à mettre en place, idéals pour les équipes qui avancent vite et ont besoin de solutions simples, efficaces et évolutives.",
    image: "/assets/images/illustrations/page-accueil/startup-team-office-collaboration.png",
    highlight: "Mise en route rapide"
  },
  {
    id: "small-business",
    title: "Pour les petites entreprises",
    icon: Briefcase, // 🔥 Lucide icon
    description:
      "Des services accessibles et faciles à utiliser pour gérer votre activité, suivre vos flux et développer votre business sans complexité.",
    image: "/assets/images/illustrations/page-accueil/small-business-entrepreneur-tablet.png",
    highlight: "Simple et intuitif"
  },
]

export function UseCasesSection() {
  const [selectedId, setSelectedId] = useState("enterprises")

  return (
    <section className="w-full bg-background py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-6">
          <Users className="w-5 h-5 text-foreground" />
          <span className="text-sm font-semibold tracking-wider text-foreground/80 ">
            CAS D’USAGE
          </span>
        </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-base text-foreground mb-6 leading-tight">
            Pensé pour tous les types d’activités
          </h2>
        </div>

        {/* Image Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {USE_CASES.map((useCase) => {
            const Icon = useCase.icon
            return (
              <button
                key={useCase.id}
                onClick={() => setSelectedId(useCase.id)}
                className={`relative overflow-hidden rounded-3xl h-96 transition-all duration-300 cursor-pointer group ${
                  selectedId === useCase.id 
                    ? "ring-3 ring-foreground/50 md:col-span-2 md:row-span-2 h-full" 
                    : "opacity-70 hover:opacity-90"
                }`}
              >
                <img
                  src={useCase.image || "/placeholder.svg"}
                  alt={useCase.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-background/80 via-background/30 to-transparent" />

                {/* Content Overlay */}
                <div
                  className={`absolute inset-0 flex flex-col justify-end p-8 transition-all duration-300 ${
                    selectedId === useCase.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Icon className="w-10 h-10 text-foreground" /> {/* 🔥 Remplacement emoji → icône */}
                      <h3 className="text-2xl md:text-3xl font-base text-foreground">{useCase.title}</h3>
                    </div>
                    <div className="inline-block px-3 py-1 bg-foreground/20 rounded-full w-fit">
                      <span className="text-xs font-semibold text-foreground">{useCase.highlight}</span>
                    </div>
                    <p className="text-foreground/90 text-base leading-relaxed max-w-md">{useCase.description}</p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-foreground hover:gap-3 transition-all duration-200 font-semibold group pt-2"
                    >
                      LIRE PLUS <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <button className="group relative inline-flex items-center gap-3 bg-foreground text-background px-10 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-foreground/20">
            <span className="relative z-10 flex items-center gap-3">
              OUVRIR UN COMPTE
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
