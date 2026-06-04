"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const loans = [
  { icon: "🏗️", title: "Site Purchase Loans", description: "Finance the purchase of your dream plot with flexible repayment options through top banks." },
  { icon: "🏠", title: "House Purchase Loans", description: "Comprehensive home purchase financing with competitive interest rates and easy processing." },
  { icon: "🔑", title: "House Mortgage Loans", description: "Unlock the equity in your home to meet financial needs with our mortgage solutions." },
  { icon: "📋", title: "Site Mortgage Loans", description: "Leverage your property assets for quick liquidity with minimal documentation." },
  { icon: "🏗️", title: "House Constructions", description: "Stage-wise disbursement loans for new construction projects with expert guidance." },
  { icon: "🔗", title: "Composite Loans", description: "Combined site purchase and construction financing in a single, streamlined loan product." },
  { icon: "🔄", title: "Loan Takeover", description: "Transfer your existing loans from other banks and housing finances to get better rates." },
  { icon: "💼", title: "Business Loans", description: "Fuel your business growth with tailored financing solutions for all business types." },
]

function LoanCard({ icon, title, description, delay }: { icon: string; title: string; description: string; delay: number }) {
  const { ref, isInView } = useInView()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "bg-card border border-border rounded-xl p-6 relative overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] group",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      {/* Top border animation */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold to-gold-light scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
      
      <div className="w-12 h-12 bg-gold/12 rounded-lg flex items-center justify-center text-2xl mb-4">
        {icon}
      </div>
      <h3 className="font-serif text-lg text-gold-light mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

export function LoansSection() {
  const { ref: headerRef, isInView: headerInView } = useInView()

  return (
    <section id="loans" className="py-20 px-5 bg-gradient-to-b from-background to-[#080C18]">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className={cn("transition-all duration-700", headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">What We Offer</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">Housing Loan Services</h2>
          <p className="text-muted-foreground text-base font-light max-w-xl leading-relaxed">
            We provide a wide range of loan solutions tailored to your needs, arranged through trusted banks and housing finance companies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {loans.map((loan, i) => (
            <LoanCard key={loan.title} {...loan} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  )
}
