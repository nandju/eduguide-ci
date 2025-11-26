"use client"
import { ArrowUpRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen bg-background pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-120px)]">
          {/* Left - Laptop Mockup */}
          <div className="flex items-center justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-md">
              {/* Laptop mockup container */}
              <div className="bg-gradient-to-b from-foreground/5 to-foreground/10 rounded-2xl p-3 shadow-2xl transform perspective">
                {/* <div className="bg-card rounded-lg border border-border overflow-hidden"> */}
                  <div className="bg-card  overflow-hidden">
                  {/* Screen content placeholder */}
                  <img
                    src="/assets/images/illustrations/page-accueil/animation.png"
                    alt="Banking dashboard interface"
                    className="w-full h-auto object-cover opacity-80 scale-90 origin-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="flex flex-col justify-center gap-8 order-1 lg:order-2">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-base text-foreground leading-tight text-balance">
                La finance facile, pour tout le monde.
              </h1>
              {/* <p className="text-lg text-foreground/60 max-w-xl">
                Experience seamless banking with cutting-edge technology and unparalleled security.
              </p> */}
            </div>

            {/* CTA Button */}
            <div>
              <button className="btn-hover-effect group flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:shadow-lg hover:shadow-foreground/20 w-fit">
                OUVRIR UN COMPTE
                <ArrowUpRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
