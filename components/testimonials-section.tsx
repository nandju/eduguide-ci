"use client"

import { ChevronRight, MessageCircleMore } from "lucide-react"

const testimonials = [
  {
    id: 1,
    quote: "Venus Finance m’a vraiment simplifié la vie. Je gère ma tontine et mes cotisations sans stress.",
    author: "Awa Koné",
    title: "Commerçante",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Awa",
  },
  {
    id: 2,
    quote: "Grâce à Venus Finance, j’ai lancé mon activité avec mon tour de tontine. Plateforme rapide et fiable.",
    author: "Jean-Marc Kouadio",
    title: "Entrepreneur",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=JeanMarc",
  },
  {
    id: 3,
    quote: "L’application est simple, sécurisée, et je reçois des notifications pour ne jamais oublier mes cotisations.",
    author: "Clarisse N’Guessan",
    title: "Assistante administrative",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Clarisse",
  },
  {
    id: 4,
    quote: "La meilleure plateforme de tontines digitales. Tout est transparent, automatisé et facile à suivre.",
    author: "Abdoulaye Traoré",
    title: "Chef de projet",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abdoulaye",
  },
  {
    id: 5,
    quote: "J’apprécie particulièrement la sécurité et la simplicité de Venus Finance. Je recommande à 100%.",
    author: "Mariam Diabaté",
    title: "Responsable boutique",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mariam",
  },
]


export function TestimonialsSection() {
  return (
    <section className="w-full py-16 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-6">
              <MessageCircleMore className="w-5 h-5 text-foreground" />
              <span className="text-sm font-base tracking-wider text-foreground">TÉMOIGNAGES</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-base text-foreground leading-tight text-balance">
              Ce que disent nos utilisateurs
            </h2>
          </div>

          {/* CTA Button */}
          <button className="px-8 py-3 bg-secondary text-secondary-foreground rounded-full font-bold whitespace-nowrap hover:shadow-lg transition-all duration-300 flex items-center gap-2 group">
            OPEN YOUR ACCOUNT
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* Testimonials Carousel - Continuous Scroll Right to Left */}
      <div className="relative w-full">
        {/* Left Gradient Overlay */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />

        {/* Right Gradient Overlay */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Scrolling Container */}
        <div className="overflow-hidden">
          <div className="flex gap-6 animate-scroll w-fit">
            {/* Render testimonials twice for seamless loop */}
            {[...testimonials, ...testimonials].map((testimonial, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-96 bg-foreground/5 border border-foreground/10 rounded-xl p-8 hover:border-foreground/20 transition-all duration-300"
              >
                {/* Quote */}
                <p className="text-foreground text-lg mb-8 leading-relaxed">&quot;{testimonial.quote}&quot;</p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="text-foreground font-semibold">{testimonial.author}</p>
                    <p className="text-foreground/60 text-sm">{testimonial.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
