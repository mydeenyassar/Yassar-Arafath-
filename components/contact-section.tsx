"use client"

import Link from "next/link"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

export function ContactSection() {
  const { ref: headerRef, isInView: headerInView } = useInView()
  const { ref: addressRef, isInView: addressInView } = useInView()
  const { ref: personRef, isInView: personInView } = useInView()
  const { ref: phonesRef, isInView: phonesInView } = useInView()

  return (
    <section id="contact" className="py-20 px-5 bg-gradient-to-b from-background to-[#080C18]">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className={cn("transition-all duration-700", headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Get In Touch</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">Contact &amp; Office Location</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-start">
          {/* Left Column - Address */}
          <div
            ref={addressRef}
            className={cn(
              "bg-card border border-gold/20 rounded-xl p-8 transition-all duration-700",
              addressInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <span className="text-[0.7rem] uppercase tracking-[0.2em] text-gold mb-3 block">Head Office</span>
            <h3 className="font-serif text-xl text-gold-light mb-1.5">Pollachi Branch</h3>
            <p className="text-sm text-foreground/65 leading-relaxed">
              13, Sree Sivakrishna Complex,<br />
              Dr. Ansari Street,<br />
              Pollachi.
            </p>
          </div>

          {/* Right Column - Person Card & Contact */}
          <div className="space-y-6">
            <div
              ref={personRef}
              className={cn(
                "bg-gradient-to-br from-navy/80 to-background/90 border border-gold/25 rounded-xl p-8 text-center transition-all duration-700",
                personInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center font-serif text-3xl font-black text-background mx-auto mb-4">
                MY
              </div>
              <h3 className="font-serif text-xl text-gold-light mb-1">M. Yassar Arafath</h3>
              <p className="text-sm text-foreground/50 mb-5">M.Sc. (Agriculture) — Financial Consultant</p>
              <p className="text-sm text-foreground/60 leading-relaxed italic">
                &quot;We are committed to helping you achieve your financial goals through trusted banking partnerships and personalised service.&quot;
              </p>
            </div>

            <div
              ref={phonesRef}
              className={cn(
                "bg-card border border-gold/20 rounded-xl p-8 transition-all duration-700",
                phonesInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
            >
              <span className="text-[0.7rem] uppercase tracking-[0.2em] text-gold mb-4 block">Contact Numbers</span>
              <ul className="flex flex-col gap-3.5">
                <li>
                  <Link
                    href="https://wa.me/919489680412"
                    target="_blank"
                    className="flex items-center gap-3 text-foreground font-bold text-lg tracking-wide hover:text-gold-light transition-colors"
                  >
                    <span className="text-xl">💬</span>
                    94896 80412
                    <span className="bg-gold/15 border border-gold/30 rounded-full text-[0.65rem] uppercase tracking-[0.15em] px-2.5 py-1 text-gold">
                      WhatsApp
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="tel:9489680412"
                    className="flex items-center gap-3 text-foreground font-bold text-lg tracking-wide hover:text-gold-light transition-colors"
                  >
                    <span className="text-xl">📞</span>
                    94896 80412
                    <span className="bg-gold/15 border border-gold/30 rounded-full text-[0.65rem] uppercase tracking-[0.15em] px-2.5 py-1 text-gold">
                      Call
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
