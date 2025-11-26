export function PartnersSection() {
  const partners = [
    { name: "Company", icon: "■" },
    { name: "Agency", icon: "⬤" },
    { name: "Venture", icon: "▲" },
    { name: "Institute", icon: "◆" },
    { name: "Enterprise", icon: "✚" },
    { name: "Organization", icon: "◈" },
  ]

  return (
    <section className="w-full bg-background py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <h2 className="text-center text-lg md:text-xl text-foreground/60">Utilisé par les meilleures entreprises du monde</h2>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Gradient overlays for seamless scrolling effect */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex animate-scroll gap-16 md:gap-24">
          {/* Original partners set */}
          {partners.map((partner, idx) => (
            <div key={`original-${idx}`} className="flex items-center gap-3 whitespace-nowrap min-w-fit">
              <span className="text-2xl text-foreground font-light">{partner.icon}</span>
              <span className="text-foreground font-medium text-lg">{partner.name}</span>
            </div>
          ))}

          {/* Duplicate partners set for seamless loop */}
          {partners.map((partner, idx) => (
            <div key={`duplicate-${idx}`} className="flex items-center gap-3 whitespace-nowrap min-w-fit">
              <span className="text-2xl text-foreground font-light">{partner.icon}</span>
              <span className="text-foreground font-medium text-lg">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
