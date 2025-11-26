import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { PartnersSection } from "@/components/partners-section"
import { FeaturesSection } from "@/components/features-section"
import { WhyUsSection } from "@/components/why-us-section"
import { MoreAboutUsSection } from "@/components/more-about-us-section"
import { GetStartedSection } from "@/components/get-started-section"
import { UseCasesSection } from "@/components/use-cases-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-background">
      <Navbar />
      <HeroSection />
      <PartnersSection />
      <FeaturesSection />
      <WhyUsSection />
      <MoreAboutUsSection />
      <GetStartedSection />
      <UseCasesSection />
      <TestimonialsSection />
      <BlogSection />
      <Footer />
    </main>
  )
}
