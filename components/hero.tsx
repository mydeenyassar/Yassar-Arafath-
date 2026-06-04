import Link from "next/link"

export function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-background via-navy to-[#0A1A10] flex flex-col items-center justify-center text-center px-5 pt-24 pb-16 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,rgba(200,150,12,0.12)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_80%,rgba(0,92,43,0.12)_0%,transparent_50%)]" />
      </div>

      {/* Badge */}
      <div className="animate-fade-up inline-block bg-gold/15 border border-gold/40 text-gold-light text-[0.72rem] uppercase tracking-[0.25em] px-5 py-1.5 rounded-full mb-7">
        Trusted Financial Partner Since Day One
      </div>

      {/* Title */}
      <h1 className="animate-fade-up-delay-1 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-gold-light drop-shadow-[0_0_60px_rgba(200,150,12,0.4)] max-w-4xl">
        Hindusthan
        <span className="block text-foreground text-[0.55em] tracking-wider font-bold mt-1.5">
          Financial Solutions
        </span>
      </h1>

      {/* Tagline */}
      <p className="animate-fade-up-delay-2 mt-5 text-base md:text-lg text-foreground/65 font-light tracking-wide">
        All loans arranged through 30+ leading banks &amp; housing finances
      </p>

      {/* Divider */}
      <div className="animate-fade-up-delay-3 w-20 h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent my-7" />

      {/* CTA Buttons */}
      <div className="animate-fade-up-delay-4 flex gap-4 flex-wrap justify-center">
        <Link
          href="tel:9489680412"
          className="px-8 py-3.5 rounded-md text-sm font-bold uppercase tracking-wider bg-gradient-to-br from-gold to-gold-light text-background shadow-[0_4px_24px_rgba(200,150,12,0.35)] hover:shadow-[0_8px_32px_rgba(200,150,12,0.55)] hover:-translate-y-0.5 transition-all"
        >
          Call Now
        </Link>
        <Link
          href="#callback"
          className="px-8 py-3.5 rounded-md text-sm font-bold uppercase tracking-wider bg-transparent text-gold-light border-[1.5px] border-gold/50 hover:bg-gold/10 hover:border-gold transition-all"
        >
          Get Free Callback
        </Link>
      </div>
    </section>
  )
}
