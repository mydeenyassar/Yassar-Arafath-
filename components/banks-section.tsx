"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const banks = [
  "SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Bank of Baroda", "Punjab National Bank",
  "Canara Bank", "Union Bank", "Indian Bank", "Indian Overseas Bank", "Bank of India",
  "Central Bank", "Kotak Mahindra Bank", "YES Bank", "IDFC First Bank", "Federal Bank",
  "Karur Vysya Bank", "City Union Bank", "Tamilnad Mercantile Bank", "South Indian Bank",
  "HDFC Ltd", "LIC Housing Finance", "PNB Housing Finance", "Bajaj Housing Finance",
  "Sundaram Home Finance", "Repco Home Finance", "GIC Housing Finance", "Aadhar Housing Finance",
  "IIFL Home Finance", "Muthoot Finance", "Shriram Housing", "Hero Housing Finance",
]

export function BanksSection() {
  const { ref: headerRef, isInView: headerInView } = useInView()
  const { ref: countRef, isInView: countInView } = useInView()

  return (
    <section id="banks" className="py-20 px-5 bg-gradient-to-br from-[#080C18] via-navy to-[#080C18]">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className={cn("transition-all duration-700", headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Our Network</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">30+ Partner Banks &amp; NBFCs</h2>
          <p className="text-muted-foreground text-base font-light max-w-xl leading-relaxed">
            We work with India&apos;s most trusted financial institutions to bring you the best rates and fastest approvals.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden mt-12">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#080C18] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#080C18] to-transparent z-10 pointer-events-none" />
        
        <div className="flex gap-4 w-max animate-marquee">
          {[...banks, ...banks].map((bank, i) => (
            <div
              key={`${bank}-${i}`}
              className="bg-foreground/5 border border-gold/20 rounded-lg px-5 py-3 whitespace-nowrap text-sm font-bold text-foreground/75 tracking-wide hover:bg-gold/12 hover:text-gold-light transition-colors cursor-default"
            >
              {bank}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div ref={countRef} className={cn("text-center mt-8 transition-all duration-700", countInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <strong className="block text-gold-light text-3xl font-serif mb-1">32+</strong>
          <span className="text-sm text-muted-foreground">Partner Banks &amp; NBFCs across India</span>
        </div>
      </div>
    </section>
  )
}
