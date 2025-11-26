import { Star, Users, CreditCard, PiggyBank, TrendingUp, Briefcase } from "lucide-react"

export function FeaturesSection() {
  const features = [
  {
    id: 1,
    title: "Tontines Individuelles",
    description:
      "Rejoignez une tontine selon votre montant et recevez votre tour pour lancer ou renforcer votre activité.",
    icon: Users,
    span: "col-span-1 md:col-span-2",
  },
  {
    id: 2,
    title: "Tontines de Groupe",
    description:
      "Créez votre propre groupe, ajoutez vos membres et gérez votre tontine facilement avec Venus Finance.",
    icon: CreditCard,
    span: "col-span-1 md:col-span-1",
  },
  {
    id: 3,
    title: "Épargne Projet",
    description:
      "Mettez de côté chaque semaine ou chaque mois pour atteindre vos objectifs personnels ou professionnels.",
    icon: PiggyBank,
    span: "col-span-1",
  },
  {
    id: 4,
    title: "Points de Fidélité",
    description:
      "Gagnez des points à chaque participation et débloquez des avantages exclusifs sur la plateforme.",
    icon: TrendingUp,
    span: "col-span-1",
  },
  {
    id: 5,
    title: "Financement d’Activités (AGR)",
    description:
      "Accédez à un soutien pour lancer un petit commerce grâce à nos solutions d’accompagnement.",
    icon: Briefcase,
    span: "col-span-1",
  },
]


  return (
    <section className="bg-background py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-12">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-6">
              <Star className="w-5 h-5 text-foreground fill-foreground" />
              <span className="text-sm font-semibold tracking-wide text-foreground">
                FONCTIONNALITÉS
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-base text-foreground leading-tight">
              Découvrez nos services
              <br />
              pour booster votre avenir financier
            </h2>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="btn-hover-effect relative px-8 py-3 bg-foreground text-background rounded-full font-semibold text-sm flex items-center gap-3 hover:bg-foreground/90 transition-all duration-300 group">
              OUVRIR UN COMPTE
              <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300">
                <svg className="w-4 h-4 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-max">
          {features.map((feature) => {
            const IconComponent = feature.icon
            return (
              <div
                key={feature.id}
                className={`${feature.span} bg-foreground/5 border border-foreground/10 rounded-2xl p-8 transition-all duration-300 hover:border-foreground/40 hover:bg-foreground/8 group cursor-pointer`}
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed mb-12">
                  {feature.description}
                </p>

                {/* Icon */}
                <IconComponent className="w-8 h-8 text-foreground/40 group-hover:text-foreground/60 transition-colors duration-300" />
              </div>
            )
          })}
        </div>

        {/* Mobile CTA */}
        <div className="md:hidden mt-8">
          <button className="btn-hover-effect w-full px-8 py-3 bg-foreground text-background rounded-full font-semibold text-sm flex items-center justify-center gap-3 hover:bg-foreground/90 transition-all duration-300 group">
            OUVRIR UN COMPTE
            <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300">
              <svg className="w-4 h-4 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}
