"use client"

import Link from "next/link"

const navLinks = [
  { href: "#loans", label: "Loans" },
  { href: "#banks", label: "Banks" },
  { href: "#steps", label: "Process" },
  { href: "#emi", label: "EMI" },
  { href: "#reviews", label: "Reviews" },
  { href: "#callback", label: "Free Call" },
  { href: "#contact", label: "Contact" },
]

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-gold/15 flex items-center justify-between px-5 py-3 md:px-8">
      <div className="font-serif text-base font-bold text-gold-light tracking-wide">
        HFS
      </div>
      <div className="hidden md:flex gap-6">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-xs uppercase tracking-widest text-foreground/60 hover:text-gold-light transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
