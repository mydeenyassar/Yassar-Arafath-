"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const loanTypes = [
  "Site Purchase Loan",
  "House Purchase Loan",
  "House Mortgage Loan",
  "Site Mortgage Loan",
  "House Construction Loan",
  "Composite Loan",
  "Loan Takeover",
  "Business Loan",
]

export function CallbackSection() {
  const { ref: headerRef, isInView: headerInView } = useInView()
  const { ref: boxRef, isInView: boxInView } = useInView()

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [loanType, setLoanType] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim()) {
      alert("Please enter your name and phone number.")
      return
    }

    const msg = encodeURIComponent(
      `Hello! I would like a free callback.\nName: ${name}\nPhone: ${phone}\nLoan Type: ${loanType || "Not specified"}`
    )
    window.open(`https://wa.me/919489680412?text=${msg}`, "_blank")
    setSubmitted(true)
    setName("")
    setPhone("")
    setLoanType("")
  }

  return (
    <section id="callback" className="py-20 px-5 bg-gradient-to-br from-[#0A1A10] via-navy to-[#0A1A10]">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className={cn("text-center transition-all duration-700", headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Free Service</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">Get a Free Callback</h2>
        </div>

        <div
          ref={boxRef}
          className={cn(
            "max-w-xl mx-auto mt-12 bg-card border border-gold/25 rounded-2xl p-8 md:p-11 text-center transition-all duration-700",
            boxInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <p className="text-base text-foreground/60 mb-8 leading-relaxed">
            Leave your number and loan interest below. Our expert will call you back within 30 minutes during business hours — completely free of charge.
          </p>

          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3.5 rounded-lg border border-gold/25 bg-foreground/[0.06] text-foreground text-base placeholder:text-foreground/30 focus:border-gold focus:outline-none transition-colors"
            />
            <input
              type="tel"
              placeholder="Your Mobile Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3.5 rounded-lg border border-gold/25 bg-foreground/[0.06] text-foreground text-base placeholder:text-foreground/30 focus:border-gold focus:outline-none transition-colors"
            />
            <select
              value={loanType}
              onChange={(e) => setLoanType(e.target.value)}
              className="w-full px-4 py-3.5 rounded-lg border border-gold/25 bg-[rgba(13,14,26,0.9)] text-foreground/75 text-base focus:border-gold focus:outline-none transition-colors cursor-pointer"
            >
              <option value="" disabled>
                Select Loan Type
              </option>
              {loanTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <button
              onClick={handleSubmit}
              className="w-full py-4 rounded-md text-sm font-bold uppercase tracking-wider bg-gradient-to-br from-gold to-gold-light text-background shadow-[0_4px_24px_rgba(200,150,12,0.35)] hover:shadow-[0_8px_32px_rgba(200,150,12,0.55)] hover:-translate-y-0.5 transition-all"
            >
              Request Free Callback
            </button>
          </div>

          {submitted && (
            <div className="text-[#25D366] font-bold mt-4 text-base">
              Thank you! We will call you back shortly.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
