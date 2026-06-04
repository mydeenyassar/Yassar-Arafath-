"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const reasons = [
  { num: "32+", title: "Bank Partners", description: "Access to over 32 top banks and NBFCs for the best rate on your loan." },
  { num: "⚡", title: "Fast Processing", description: "Quick approvals with minimal paperwork and expert assistance at every step." },
  { num: "🤝", title: "Personal Guidance", description: "Direct support from M. Yassar Arafath, M.Sc. (Agri) — your financial advisor." },
  { num: "✅", title: "100% Free", description: "Free consultation and no hidden charges. We earn only when you get your loan." },
]

function WhyCard({ num, title, description, delay }: typeof reasons[0] & { delay: number }) {
  const { ref, isInView } = useInView()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "text-center p-9 bg-foreground/[0.03] rounded-2xl border border-foreground/[0.07] transition-all duration-500 hover:bg-gold/[0.07]",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      <div className="font-serif text-5xl font-black text-gold leading-none mb-2.5">{num}</div>
      <h4 className="text-base font-bold mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

export function WhyUsSection() {
  const { ref: headerRef, isInView: headerInView } = useInView()

  return (
    <section id="why" className="py-20 px-5 bg-gradient-to-br from-[#080C18] via-navy to-[#080C18]">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className={cn("transition-all duration-700", headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Why Choose Us</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">Our Commitment to You</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {reasons.map((reason, i) => (
            <WhyCard key={reason.title} {...reason} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
