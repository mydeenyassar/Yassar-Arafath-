"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    tag: "House Purchase Loan",
    quote: "I had been rejected by two banks before approaching Yassar sir. He found us the perfect loan from LIC Housing Finance within 10 days. Our dream home became reality!",
    initials: "RK",
    name: "Rajesh Kumar",
    location: "Pollachi",
  },
  {
    tag: "Loan Takeover",
    quote: "My old loan EMI was very high. Hindusthan Financial Solutions transferred it to SBI and saved me ₹4,200 every month. Excellent service and very honest advice!",
    initials: "SM",
    name: "Sangeetha M.",
    location: "Udumalpet",
  },
  {
    tag: "Site Purchase Loan",
    quote: "Very transparent process. Yassar sir explained every step clearly. Got approval in one week and the documentation was completely handled by them. Highly recommend!",
    initials: "MV",
    name: "Murugan V.",
    location: "Pollachi",
  },
  {
    tag: "Business Loan",
    quote: "Got a business loan to expand my shop through Bajaj Finance. The team at HFS made the process very smooth. Best financial consultants in Pollachi!",
    initials: "AK",
    name: "Arjun K.",
    location: "Pollachi",
  },
  {
    tag: "House Construction Loan",
    quote: "Stage-by-stage disbursements were handled perfectly. No delays at all. Our construction finished on time because of the smooth funding. Thank you so much!",
    initials: "PT",
    name: "Priya T.",
    location: "Udumalpet",
  },
  {
    tag: "House Mortgage Loan",
    quote: "When I needed urgent funds for my daughter's education, Yassar sir got me a mortgage loan within days. Honest, fast, and professional. I trust them completely.",
    initials: "KS",
    name: "Kannan S.",
    location: "Pollachi",
  },
]

function TestimonialCard({ tag, quote, initials, name, location, delay }: typeof testimonials[0] & { delay: number }) {
  const { ref, isInView } = useInView()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "bg-card border border-foreground/8 rounded-2xl p-7 transition-all duration-500 hover:border-gold/35 hover:-translate-y-1",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      <div className="text-gold-light text-base mb-3.5 tracking-wider">★★★★★</div>
      <span className="inline-block bg-gold/12 border border-gold/25 text-gold text-[0.65rem] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full mb-3.5">
        {tag}
      </span>
      <blockquote className="text-sm text-foreground/70 leading-relaxed italic mb-5">
        &quot;{quote}&quot;
      </blockquote>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center font-black text-sm text-background shrink-0">
          {initials}
        </div>
        <div>
          <div className="font-bold text-sm">{name}</div>
          <div className="text-xs text-foreground/40">{location}</div>
        </div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  const { ref: headerRef, isInView: headerInView } = useInView()

  return (
    <section id="reviews" className="py-20 px-5 bg-gradient-to-b from-[#080C18] to-background">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className={cn("transition-all duration-700", headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Happy Customers</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground text-base font-light max-w-xl leading-relaxed">
            Real stories from real customers who trusted Hindusthan Financial Solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={testimonial.name} {...testimonial} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  )
}
