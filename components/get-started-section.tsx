import { ChevronRight } from "lucide-react"

export function GetStartedSection() {
  return (
    <section className="relative w-full bg-background py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Dashboard Mockup */}
          <div className="flex items-center justify-center">
            <img
              src="/assets/images/illustrations/page-accueil/banking-app-dashboard-mockup-tablet.png"
              alt="Banking dashboard overview"
              className="w-full max-w-md h-auto rounded-2xl"
            />
          </div>

          {/* Right side - Content */}
          <div className="flex flex-col gap-8">
            {/* Header */}
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm font-semibold text-foreground tracking-wide">COMMENCER</span>
            </div>

            {/* Main Title */}
            <h2 className="text-5xl md:text-6xl font-base text-foreground leading-tight text-balance">
              Ouvrez votre compte aujourd’hui et découvrez la nouvelle façon de gérer votre argent
            </h2>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="group relative px-8 py-3 bg-secondary text-secondary-foreground rounded-full font-semibold transition-all duration-300 hover:bg-secondary/90 flex items-center gap-3 w-fit">
                OUVRIR UN COMPTE
                <div className="w-8 h-8 rounded-full bg-secondary-foreground flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ChevronRight className="w-5 h-5 text-secondary group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
