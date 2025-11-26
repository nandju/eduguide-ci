"use client"

import { useState } from "react"
import { User, CreditCard, TrendingUp, ChevronRight } from "lucide-react"

const steps = [
  {
    id: "create-account",
    title: "Créez votre compte",
    icon: User,
    description:
      "Inscrivez-vous en quelques secondes avec votre numéro de téléphone et accédez à toutes les fonctionnalités Venus Finance.",
    image: "/assets/images/illustrations/page-accueil/banking-app-create-account.png",
  },
  {
    id: "get-card",
    title: "Rejoignez une tontine",
    icon: CreditCard,
    description:
      "Choisissez le montant qui vous convient, rejoignez une série et commencez à cotiser facilement depuis votre compte Venus.",
    image: "/assets/images/illustrations/page-accueil/banking-app-get-card.png",
  },
  {
    id: "start-investing",
    title: "Recevez votre tour",
    icon: TrendingUp,
    description:
      "Recevez votre gain au bon moment et utilisez-le pour lancer votre commerce, développer votre activité ou atteindre vos objectifs.",
    image: "/assets/images/illustrations/page-accueil/banking-app-investing.png",
  },
]


export function WhyUsSection() {
  const [activeStep, setActiveStep] = useState("create-account")
  const currentStep = steps.find((step) => step.id === activeStep)!

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-2 mb-8">
          <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="1" />
            <circle cx="12" cy="5" r="1" />
            <circle cx="12" cy="19" r="1" />
            <path
              d="M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0M15 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0M3 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          <span className="text-foreground text-sm font-medium tracking-wider">POURQUOI NOUS?</span>
        </div>

        {/* Main Title */}
        <h2 className="text-5xl md:text-6xl font-base text-foreground mb-16">comment ça marche?</h2>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Phone Mockup */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-sm md:max-w-xl">
              {/* Rounded rectangle border with phone-like appearance */}
              <div className="relative bg-gradient-to-br from-gray-800 to-black rounded-[40px] p-4 border border-gray-700 shadow-2xl">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-8 bg-black rounded-b-3xl z-10"></div>

                {/* Screen content */}
                <div className="bg-black rounded-[36px] overflow-hidden min-h-96">
                  <img
                    src={currentStep.image || "/placeholder.svg"}
                    alt={currentStep.title}
                    className="w-full h-full object-cover transition-opacity duration-500 ease-in-out"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Steps */}
          <div className="space-y-4">
            {steps.map((step) => {
              const Icon = step.icon
              const isActive = activeStep === step.id

              return (
                <div key={step.id}>
                  {/* Clickable Step Button */}
                  <button
                    onClick={() => setActiveStep(step.id)}
                    className={`w-full text-left p-6 rounded-2xl transition-all duration-300 border-2 ${
                      isActive
                        ? "border-foreground/40 bg-foreground/5 backdrop-blur-sm"
                        : "border-transparent hover:border-foreground/20 bg-transparent"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <Icon className="w-6 h-6 text-foreground mt-1 flex-shrink-0" />
                        <h3 className="text-2xl font-bold text-foreground">{step.title}</h3>
                      </div>
                      <ChevronRight
                        className={`w-6 h-6 text-foreground flex-shrink-0 transition-transform duration-300 ${
                          isActive ? "rotate-90" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {/* Expandable Content */}
                  {isActive && (
                    <div className="mt-4 pl-10 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-gray-400 leading-relaxed">{step.description}</p>
                      <a
                        href="#"
                        className="inline-flex items-center gap-2 text-white font-medium hover:gap-3 transition-all duration-200 group"
                      >
                        LIRE PLUS
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
