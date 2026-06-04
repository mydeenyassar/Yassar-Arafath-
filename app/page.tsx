"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { ContactBar } from "@/components/contact-bar"
import { LoansSection } from "@/components/loans-section"
import { BanksSection } from "@/components/banks-section"
import { StepsSection } from "@/components/steps-section"
import { EMICalculator } from "@/components/emi-calculator"
import { TestimonialsSection } from "@/components/testimonials-section"
import { WhyUsSection } from "@/components/why-us-section"
import { CallbackSection } from "@/components/callback-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <ContactBar />
      <LoansSection />
      <BanksSection />
      <StepsSection />
      <EMICalculator />
      <TestimonialsSection />
      <WhyUsSection />
      <CallbackSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
