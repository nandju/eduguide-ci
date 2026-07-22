"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, useInView, AnimatePresence, animate } from "framer-motion"
import useEmblaCarousel from "embla-carousel-react"
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  Check,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ClipboardList,
  Compass,
  Download,
  Facebook,
  Heart,
  Instagram,
  Lightbulb,
  Linkedin,
  Mail,
  Map,
  Menu,
  MessageSquare,
  Phone,
  RefreshCw,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  Twitter,
  User,
  X,
  Zap,
} from "lucide-react"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
} as const

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
} as const

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-50px" })
  const [value, setValue] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!inView || hasAnimated.current) return
    hasAnimated.current = true
    const controls = animate(0, target, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v: number) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, target])

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-edu-blue">
      +{value} <span className="text-2xl md:text-3xl font-medium">{suffix}</span>
    </span>
  )
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
}: {
  eyebrow?: string
  title: string
  subtitle: string
  centered?: boolean
  light?: boolean
}) {
  return (
    <motion.div
      variants={fadeUp}
      className={`max-w-3xl ${centered ? "mx-auto text-center" : ""} mb-12 md:mb-16`}
    >
      {eyebrow && (
        <span className="inline-block rounded-full bg-edu-orange/10 px-4 py-1.5 text-sm font-semibold text-edu-orange mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold ${light ? "text-white" : "text-edu-night"} mb-4`}>
        {title}
      </h2>
      <p className={`text-base md:text-lg ${light ? "text-white/80" : "text-edu-slate/80"}`}>{subtitle}</p>
    </motion.div>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const links = [
    { label: "Accueil", href: "#accueil" },
    { label: "Fonctionnalités", href: "#fonctionnalites" },
    { label: "Comment ça fonctionne", href: "#comment" },
    { label: "Pourquoi EduGuide CI", href: "#pourquoi" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-edu-night/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4" aria-label="Navigation principale">
        <a href="#accueil" className="flex items-center gap-2">
          <img src="/assets/images/logo.svg" alt="" className="h-9 w-auto" />
          <span className="text-lg font-semibold text-white">EduGuide CI</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/90 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#telecharger"
            className="rounded-full bg-edu-orange px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-edu-orange/20 hover:bg-edu-orange/90 transition-colors"
          >
            Télécharger
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur hover:bg-white/20 transition-colors"
          >
            En savoir plus
          </a>
        </div>

        <button
          className="lg:hidden rounded-lg p-2 text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-edu-night/98 backdrop-blur-md"
          >
            <ul className="flex flex-col gap-4 px-6 py-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-base font-medium text-white/90 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4 flex flex-col gap-3">
                <a
                  href="#telecharger"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full bg-edu-orange px-5 py-3 text-center text-sm font-semibold text-white"
                >
                  Télécharger
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-white/30 px-5 py-3 text-center text-sm font-semibold text-white"
                >
                  En savoir plus
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen overflow-hidden bg-edu-night">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/images/illustrations/page-accueil/image-accueil.jpg"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      >
        <source src="/assets/videos/movie.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-edu-night via-edu-night/90 to-edu-night/70" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-28 pb-20 lg:flex-row lg:gap-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="flex-1 text-center lg:text-left"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-edu-orange/15 px-4 py-1.5 text-sm font-semibold text-edu-orange mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-edu-orange opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-edu-orange" />
            </span>
            Votre avenir commence par le bon choix.
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl xl:text-7xl"
          >
            Choisissez votre établissement en toute confiance.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg text-white/80 md:text-xl max-w-2xl mx-auto lg:mx-0"
          >
            EduGuide CI est la plateforme qui accompagne les élèves, étudiants, parents et professionnels dans la
            recherche des meilleures écoles, universités et formations en Côte d'Ivoire.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a
              href="#telecharger"
              className="inline-flex items-center gap-2 rounded-full bg-edu-orange px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-edu-orange/20 hover:bg-edu-orange/90 transition-all hover:scale-105"
            >
              <Download className="h-5 w-5" />
              Télécharger sur Android
            </a>
            <a
              href="#fonctionnalites"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur hover:bg-white/20 transition-all"
            >
              Découvrir la plateforme
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            {["Gratuit", "Informations fiables", "Orientation simplifiée"].map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur"
              >
                <Check className="h-4 w-4 text-edu-green" />
                {badge}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mt-14 lg:mt-0 flex-1 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-[420px] w-[260px] sm:h-[520px] sm:w-[300px] md:h-[580px] md:w-[340px]"
          >
            <Image
              src="/assets/images/illustrations/page-accueil/hero.png"
              alt="Application EduGuide CI sur smartphone"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 400px"
              className="object-contain drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function WhyEduGuide() {
  const cards = [
    { icon: Clock, title: "Trouver rapidement", text: "Localisez les établissements près de chez vous en quelques secondes." },
    { icon: Scale, title: "Comparer", text: "Analysez les points forts de chaque école pour mieux décider." },
    { icon: BookOpen, title: "Filieres", text: "Découvrez des parcours adaptés à vos ambitions." },
    { icon: MessageSquare, title: "Avis", text: "Consultez les retours d'expérience d'étudiants." },
    { icon: ClipboardList, title: "Suivi", text: "Suivez l'évolution de vos inscriptions en temps réel." },
    { icon: Lightbulb, title: "Recommandations", text: "Recevez des suggestions personnalisées selon votre profil." },
  ]

  return (
    <section id="pourquoi" className="py-20 md:py-28 bg-edu-cream">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pourquoi EduGuide CI"
          title="Des solutions pensées pour vous"
          subtitle="Nous simplifions l'orientation scolaire et académique pour que chaque choix soit un bon choix."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group rounded-3xl bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-edu-blue/10 text-edu-blue group-hover:bg-edu-blue group-hover:text-white transition-colors">
                <card.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-edu-night">{card.title}</h3>
              <p className="text-edu-slate/80">{card.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Features() {
  const features = [
    { icon: Search, title: "Recherche intelligente", text: "Filtres par ville, filière, type d'établissement et bien plus." },
    { icon: BarChart3, title: "Comparaison d'établissements", text: "Comparez côte à côte les écoles et universités." },
    { icon: Compass, title: "Orientation personnalisée", text: "Tests et recommandations basés sur votre profil." },
    { icon: Map, title: "Carte interactive", text: "Explorez les établissements directement sur la carte." },
    { icon: MessageSquare, title: "Avis des étudiants", text: "Lisez les avis authentiques pour mieux vous informer." },
    { icon: Bell, title: "Notifications importantes", text: "Alertes dates, admissions et événements." },
    { icon: ShieldCheck, title: "Informations fiables", text: "Données vérifiées et mises à jour régulièrement." },
    { icon: Heart, title: "Favoris", text: "Sauvegardez vos établissements préférés." },
  ]

  return (
    <section id="fonctionnalites" className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Fonctionnalités"
          title="Tout pour bien choisir"
          subtitle="Une suite d'outils modernes pour explorer, comparer et décider sereinement."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-edu-cream bg-edu-cream/50 p-6 transition-all hover:border-edu-orange/30 hover:bg-white hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-edu-orange/10 text-edu-orange">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-edu-night">{f.title}</h3>
              <p className="text-sm text-edu-slate/80">{f.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { icon: Download, title: "Téléchargez l'application", text: "Disponible gratuitement sur Android et iOS." },
    { icon: User, title: "Créez votre profil", text: "Renseignez vos aspirations et votre parcours." },
    { icon: Search, title: "Explorez les établissements", text: "Recherchez par ville, filière et type." },
    { icon: BarChart3, title: "Comparez", text: "Pesez le pour et le contre en toute clarté." },
    { icon: CheckCircle, title: "Choisissez votre avenir", text: "Prenez la meilleure décision pour votre futur." },
  ]

  return (
    <section id="comment" className="py-20 md:py-28 bg-edu-cream">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Comment ça fonctionne"
          title="Cinq étapes simples"
          subtitle="De la première recherche à l'inscription, EduGuide CI vous guide pas à pas."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="relative"
        >
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-edu-blue/20 md:left-1/2 md:-translate-x-px" />

          <div className="space-y-12">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0
              return (
                <motion.div
                  key={step.title}
                  variants={fadeUp}
                  className={`relative flex flex-col md:flex-row ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-8`}
                >
                  <div className="hidden md:block flex-1" />
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-edu-cream bg-edu-blue text-white shadow-lg">
                    <span className="text-lg font-bold">{i + 1}</span>
                  </div>
                  <div className={`flex-1 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className={`inline-flex items-center gap-3 ${isEven ? "md:flex-row-reverse" : ""}`}>
                      <step.icon className="h-6 w-6 text-edu-orange" />
                      <h3 className="text-xl font-semibold text-edu-night">{step.title}</h3>
                    </div>
                    <p className="mt-2 text-edu-slate/80">{step.text}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Screenshots() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" })
  const [selected, setSelected] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const images = [
    "/assets/images/illustrations/page-accueil/interface_1.jpeg",
    "/assets/images/illustrations/page-accueil/interface_2.jpeg",
    "/assets/images/illustrations/page-accueil/interface_3.jpeg",
    "/assets/images/illustrations/page-accueil/interface_4.jpeg",
    "/assets/images/illustrations/page-accueil/interface_5.jpeg",
    "/assets/images/illustrations/page-accueil/interface_6.jpeg",
  ]

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelected(emblaApi.selectedScrollSnap())
    setCanPrev(emblaApi.canScrollPrev())
    setCanNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("reInit", onSelect)
    }
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Captures d'écran"
          title="Une interface pensée pour vous"
          subtitle="Découvrez l'expérience fluide et intuitive d'EduGuide CI."
        />

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {images.map((src, i) => (
                <div
                  key={i}
                  className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_45%] lg:flex-[0_0_30%]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-edu-cream shadow-md">
                    <Image
                      src={src}
                      alt={`Capture d'écran de l'application EduGuide CI ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 30vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={scrollPrev}
              disabled={!canPrev}
              className="rounded-full border border-edu-slate/20 p-3 text-edu-slate hover:bg-edu-cream disabled:opacity-40 transition-colors"
              aria-label="Image précédente"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`h-2.5 rounded-full transition-all ${selected === i ? "w-8 bg-edu-orange" : "w-2.5 bg-edu-slate/20"}`}
                  aria-label={`Aller à l'image ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={scrollNext}
              disabled={!canNext}
              className="rounded-full border border-edu-slate/20 p-3 text-edu-slate hover:bg-edu-cream disabled:opacity-40 transition-colors"
              aria-label="Image suivante"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const stats = [
    { target: 1000, suffix: "établissements" },
    { target: 300, suffix: "filières" },
    { target: 100, suffix: "villes" },
    { target: 5000, suffix: "futurs étudiants" },
  ]

  return (
    <section className="py-16 md:py-24 bg-edu-night">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div key={s.suffix} variants={fadeUp} className="rounded-3xl bg-white/5 p-8 backdrop-blur">
              <div className="mb-3 text-white">
                <Counter target={s.target} suffix={s.suffix} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function WhyDownload() {
  const reasons = [
    { icon: Download, title: "Téléchargement gratuit", text: "Profitez de toutes les fonctionnalités sans dépenser un centime." },
    { icon: Zap, title: "Navigation rapide", text: "Retrouvez l'information essentielle en un clin d'œil." },
    { icon: Smartphone, title: "Interface intuitive", text: "Une application pensée pour être simple et agréable." },
    { icon: RefreshCw, title: "Informations mises à jour", text: "Des données constamment enrichies et vérifiées." },
    { icon: Compass, title: "Orientation simplifiée", text: "Des recommandations claires adaptées à chaque profil." },
    { icon: BarChart3, title: "Comparaison intelligente", text: "Comparez les établissements en toute objectivité." },
  ]

  return (
    <section id="telecharger" className="py-20 md:py-28 bg-edu-cream">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pourquoi télécharger"
          title="L'application qu'il vous faut"
          subtitle="EduGuide CI dans votre poche, c'est l'orientation scolaire simplifiée au quotidien."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-gradient-to-br from-white to-edu-cream p-7 shadow-sm transition-all hover:shadow-xl"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-edu-green/10 text-edu-green">
                <r.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-edu-night">{r.title}</h3>
              <p className="text-edu-slate/80">{r.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`Note ${rating} sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? "fill-edu-yellow text-edu-yellow" : "text-edu-slate/20"}`}
        />
      ))}
    </div>
  )
}

function Testimonials() {
  const testimonials = [
    {
      name: "Koffi A.",
      role: "Bachelier",
      text: "J'ai enfin trouvé la formation qui correspond à mon projet professionnel. L'application est très claire.",
      rating: 5,
      image: "/assets/images/illustrations/page-accueil/men1.jpg",
    },
    {
      name: "Aminata D.",
      role: "Parent",
      text: "EduGuide CI m'a aidée à orienter ma fille sereinement grâce à des informations fiables et actualisées.",
      rating: 5,
      image: "/assets/images/illustrations/page-accueil/women.jpg",
    },
    {
      name: "Jean-Marc K.",
      role: "Étudiant",
      text: "La comparaison des universités et les avis des élèves sont des outils que j'utilise tous les jours.",
      rating: 4,
      image: null,
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Témoignages"
          title="Ils nous font confiance"
          subtitle="Des utilisateurs satisfaits partagent leur expérience avec EduGuide CI."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid gap-6 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-edu-cream p-7 transition-all hover:shadow-lg"
            >
              <StarRating rating={t.rating} />
              <p className="mt-4 text-edu-slate">{t.text}</p>
              <div className="mt-6 flex items-center gap-3">
                {t.image ? (
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={t.image}
                      alt={`Portrait de ${t.name}`}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-edu-violet text-white font-semibold">
                    {t.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-edu-night">{t.name}</p>
                  <p className="text-sm text-edu-slate/70">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function FAQ() {
  const questions = [
    {
      q: "Comment télécharger ?",
      a: "Rendez-vous sur le Google Play Store ou l'App Store et recherchez « EduGuide CI ». Vous pouvez également utiliser les boutons de téléchargement présents sur cette page.",
    },
    {
      q: "L'application est-elle gratuite ?",
      a: "Oui, l'application est entièrement gratuite pour les élèves, étudiants, parents et professionnels.",
    },
    {
      q: "Les informations sont-elles fiables ?",
      a: "Toutes les fiches établissements sont vérifiées et mises à jour régulièrement par notre équipe.",
    },
    {
      q: "Comment rechercher une école ?",
      a: "Utilisez la barre de recherche et les filtres par ville, filière ou type d'établissement pour affiner votre recherche.",
    },
    {
      q: "Puis-je comparer plusieurs établissements ?",
      a: "Oui, notre outil de comparaison vous permet d'analyser jusqu'à trois établissements côte à côte.",
    },
  ]

  return (
    <section id="faq" className="py-20 md:py-28 bg-edu-cream">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions fréquentes"
          subtitle="Trouvez rapidement des réponses à vos questions."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="space-y-4"
        >
          {questions.map((item, i) => (
            <motion.details
              key={i}
              variants={fadeUp}
              className="group rounded-2xl bg-white p-1 shadow-sm open:shadow-md transition-shadow"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between p-5 text-left font-semibold text-edu-night">
                {item.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-edu-slate transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-5 text-edu-slate/80 leading-relaxed">{item.a}</div>
            </motion.details>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="relative overflow-hidden bg-edu-orange py-20 md:py-28">
      <div className="absolute inset-0 opacity-10">
        <Image
          src="/assets/images/backgrounds/groupe-d-etude-du-peuple-africain.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Votre avenir commence aujourd'hui.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Rejoignez des milliers d'utilisateurs et trouvez l'établissement qui fera la différence dans votre parcours.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#telecharger"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-edu-orange shadow-xl hover:bg-white/90 transition-all hover:scale-105"
            >
              <Download className="h-5 w-5" />
              Télécharger maintenant
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white px-8 py-4 text-base font-bold text-white hover:bg-white/10 transition-all"
            >
              Nous contacter
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" className="bg-edu-night text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#accueil" className="flex items-center gap-2">
              <img src="/assets/images/logo.svg" alt="" className="h-10 w-auto" />
              <span className="text-xl font-bold">EduGuide CI</span>
            </a>
            <p className="mt-4 text-sm text-white/70">
              La plateforme de référence pour l'orientation scolaire et académique en Côte d'Ivoire.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Liens rapides</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {[
                { label: "Accueil", href: "#accueil" },
                { label: "Fonctionnalités", href: "#fonctionnalites" },
                { label: "Comment ça fonctionne", href: "#comment" },
                { label: "FAQ", href: "#faq" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Informations</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {["Mentions légales", "Politique de confidentialité", "Conditions d'utilisation"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                contact@eduguide.ci
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +225 XX XX XX XX
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
                { icon: Instagram, label: "Instagram" },
                { icon: Linkedin, label: "LinkedIn" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="rounded-full bg-white/10 p-2 hover:bg-edu-orange transition-colors"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          © {new Date().getFullYear()} EduGuide CI. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}

export default function EduGuideLanding() {
  return (
    <main className="bg-edu-cream">
      <Navbar />
      <Hero />
      <WhyEduGuide />
      <Features />
      <HowItWorks />
      <Screenshots />
      <Stats />
      <WhyDownload />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
