"use client"

import { useState } from "react"

export function MoreAboutUsSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <>
      <section className="relative w-full bg-background py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded-full border-2 border-foreground flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-foreground" />
              </div>
              <span className="text-sm font-semibold text-foreground tracking-wide">EN SAVOIR PLUS</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-base text-foreground leading-tight text-balance mb-8">
              Découvrez notre mission et l’histoire derrière Venus Finance
            </h2>

            {/* CTA Button */}
            <button className="group relative px-8 py-3 bg-secondary text-secondary-foreground rounded-full font-semibold transition-all duration-300 hover:bg-secondary/90 flex items-center gap-3 w-fit">
              OUVRIR UN COMPTE
              <div className="w-8 h-8 rounded-full bg-secondary-foreground flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg
                  className="w-5 h-5 text-secondary group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </button>
          </div>

          {/* Video Section */}
          <div className="flex justify-center">
            {/* Phone Mockup Image with Watch Video Button Overlay */}
            <div className="relative w-full max-w-sm md:max-w-7xl flex items-center justify-center ">
              <img
                src="/assets/images/illustrations/page-accueil/banking-app-mobile-phone-mockup-with-dark-theme.png"
                alt="Banking app on mobile device"
                className="w-full h-auto rounded-2xl"
              />

            <button
            onClick={() => setIsVideoOpen(true)}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                      group px-6 py-3 bg-secondary text-secondary-foreground rounded-full
                      font-semibold transition-all duration-300 hover:bg-secondary/90
                      flex items-center gap-3 z-10"
          >
            <div className="w-6 h-6 rounded-full bg-secondary-foreground flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-3 h-3 text-secondary fill-current" viewBox="0 0 24 24">
                <polygon points="5 3 19 12 5 21" />
              </svg>
            </div>
            REGARDER LA VIDÉO
          </button>

            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden animate-in scale-95 fade-in duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* YouTube Embed */}
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Company Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  )
}
