"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

function formatINR(n: number) {
  return "₹" + Math.round(n).toLocaleString("en-IN")
}

export function EMICalculator() {
  const { ref: headerRef, isInView: headerInView } = useInView()
  const { ref: boxRef, isInView: boxInView } = useInView()

  const [loanAmount, setLoanAmount] = useState(2000000)
  const [interestRate, setInterestRate] = useState(8.5)
  const [tenure, setTenure] = useState(20)

  const [emi, setEmi] = useState(0)
  const [totalPayable, setTotalPayable] = useState(0)
  const [totalInterest, setTotalInterest] = useState(0)

  useEffect(() => {
    const P = loanAmount
    const r = interestRate / 12 / 100
    const n = tenure * 12
    const emiCalc = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const total = emiCalc * n

    setEmi(emiCalc)
    setTotalPayable(total)
    setTotalInterest(total - P)
  }, [loanAmount, interestRate, tenure])

  return (
    <section id="emi" className="py-20 px-5 bg-gradient-to-br from-navy to-[#080C18]">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className={cn("text-center transition-all duration-700", headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Plan Your Finances</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">EMI Calculator</h2>
          <p className="text-muted-foreground text-base font-light max-w-xl mx-auto leading-relaxed">
            Estimate your monthly EMI instantly. Adjust the sliders to fit your budget.
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto mt-12">
        <div
          ref={boxRef}
          className={cn(
            "bg-card border border-gold/20 rounded-2xl p-8 md:p-10 transition-all duration-700",
            boxInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          {/* Loan Amount */}
          <div className="mb-7">
            <label className="flex justify-between text-sm text-foreground/65 mb-2.5 tracking-wide">
              Loan Amount
              <span className="text-gold-light font-bold text-base">{formatINR(loanAmount)}</span>
            </label>
            <input
              type="range"
              min={100000}
              max={10000000}
              step={50000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Interest Rate */}
          <div className="mb-7">
            <label className="flex justify-between text-sm text-foreground/65 mb-2.5 tracking-wide">
              Interest Rate (per annum)
              <span className="text-gold-light font-bold text-base">{interestRate}%</span>
            </label>
            <input
              type="range"
              min={6}
              max={18}
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Tenure */}
          <div className="mb-7">
            <label className="flex justify-between text-sm text-foreground/65 mb-2.5 tracking-wide">
              Loan Tenure
              <span className="text-gold-light font-bold text-base">{tenure} {tenure === 1 ? "Year" : "Years"}</span>
            </label>
            <input
              type="range"
              min={1}
              max={30}
              step={1}
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Result */}
          <div className="bg-gradient-to-br from-gold/12 to-gold/6 border border-gold/30 rounded-xl p-7 text-center mt-8">
            <div className="font-serif text-4xl md:text-5xl font-black text-gold-light leading-none">
              {formatINR(emi)}
            </div>
            <div className="text-xs text-foreground/45 uppercase tracking-[0.15em] mt-1.5">Monthly EMI</div>

            <div className="flex justify-center gap-10 mt-5 flex-wrap">
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">{formatINR(totalPayable)}</div>
                <div className="text-xs text-foreground/40 uppercase tracking-wider mt-1">Total Payable</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">{formatINR(totalInterest)}</div>
                <div className="text-xs text-foreground/40 uppercase tracking-wider mt-1">Total Interest</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">{formatINR(loanAmount)}</div>
                <div className="text-xs text-foreground/40 uppercase tracking-wider mt-1">Principal</div>
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <Link
              href="https://wa.me/919489680412?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20a%20home%20loan."
              target="_blank"
              className="inline-block px-8 py-3.5 rounded-md text-sm font-bold uppercase tracking-wider bg-gradient-to-br from-[#1a7a3c] to-[#25a355] text-white shadow-[0_4px_20px_rgba(37,163,85,0.35)] hover:shadow-[0_8px_30px_rgba(37,163,85,0.5)] hover:-translate-y-0.5 transition-all"
            >
              Discuss This Loan
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
