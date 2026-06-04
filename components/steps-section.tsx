"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const steps = [
  { num: 1, icon: "💬", title: "Free Consultation", description: "Call or WhatsApp us. We understand your needs and suggest the best loan options with zero obligation." },
  { num: 2, icon: "🏦", title: "Choose Best Offer", description: "We compare rates across 30+ banks and NBFCs and present you the most competitive offer available." },
  { num: 3, icon: "📁", title: "Submit Documents", description: "Minimal paperwork. We assist you in organising and submitting all required documents hassle-free." },
  { num: 4, icon: "🎉", title: "Loan Disbursement", description: "Loan amount is credited to your account. We follow up until the money is in your hands!" },
]

function StepCard({ num, icon, title, description, delay }: { num: number; icon: string; title: string; description: string; delay: number }) {
  const { ref, isInView } = useInView()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "text-center px-5 pb-8 relative transition-all duration-500",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      <div className="w-16 h-16 rounded-full mx-auto mb-5 bg-gradient-to-br from-gold to-gold-light flex items-center justify-center font-serif text-2xl font-black text-background relative z-10 shadow-[0_0_0_6px_rgba(200,150,12,0.15),0_0_0_12px_rgba(200,150,12,0.07)]">
        {num}
      </div>
      <span className="text-2xl block mb-3.5">{icon}</span>
      <h3 className="font-serif text-lg text-gold-light mb-2.5">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

export function StepsSection() {
  const { ref: headerRef, isInView: headerInView } = useInView()

  return (
    <section id="steps" className="py-20 px-5 bg-gradient-to-b from-[#080C18] to-background">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className={cn("transition-all duration-700", headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">How It Works</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">Get Your Loan in 4 Easy Steps</h2>
          <p className="text-muted-foreground text-base font-light max-w-xl leading-relaxed">
            Simple, transparent, and fast. We guide you every step of the way.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-[52px] left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-30" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {steps.map((step, i) => (
              <StepCard key={step.num} {...step} delay={i * 100} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
