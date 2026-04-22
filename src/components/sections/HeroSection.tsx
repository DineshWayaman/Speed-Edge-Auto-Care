import { Phone, ChevronDown, Star, Wrench, Car } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Background image ── */}
      <img
        src="/images/hero/hero-bg.jpg"
        alt="Speed Edge Auto Care workshop"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          transform: "scale(1.05)",
          zIndex: 0,
        }}
      />

      {/* ── Multi-layer dark overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-[#0f0800]/60 to-black/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-base/80 via-transparent to-transparent" />

      {/* ── Dot grid pattern ── */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40" />

      {/* ── Gold radial glow (bottom-left accent) ── */}
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 0% 100%, rgba(232,160,0,0.12) 0%, transparent 70%)",
        }}
      />

      {/* ── Vertical accent line ── */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" />

      {/* ── Main content ── */}
      <div className="container-base relative z-10 pt-28 lg:pt-[140px] pb-20">
        <div className="max-w-3xl">

          {/* Label */}
          <div className="section-label mb-6 opacity-0 animate-[fade-up_0.6s_0.1s_ease-out_forwards]">
            Trusted Auto Care · Colombo, Sri Lanka
          </div>

          {/* Headline */}
          <h1
            className="text-hero font-display text-white mb-2 opacity-0 animate-[fade-up_0.6s_0.2s_ease-out_forwards]"
            style={{ textShadow: "0 4px 40px rgba(0,0,0,0.8)" }}
          >
            WHERE
          </h1>
          <h1
            className="text-hero font-display text-gold-gradient mb-6 opacity-0 animate-[fade-up_0.6s_0.3s_ease-out_forwards]"
          >
            PRECISION
          </h1>
          <h1
            className="text-hero font-display text-white mb-10 opacity-0 animate-[fade-up_0.6s_0.35s_ease-out_forwards]"
            style={{ textShadow: "0 4px 40px rgba(0,0,0,0.8)" }}
          >
            MEETS SPEED
          </h1>

          {/* Sub-headline */}
          <p className="text-lg lg:text-xl text-secondary leading-relaxed max-w-xl mb-10 opacity-0 animate-[fade-up_0.6s_0.45s_ease-out_forwards]">
            Expert servicing, repairs, and maintenance for all vehicle makes
            and models. Your vehicle deserves the best — and that&apos;s exactly
            what we deliver.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14 opacity-0 animate-[fade-up_0.6s_0.55s_ease-out_forwards]">
            <a href="#contact" className="btn-primary text-center">
              Book a Service
            </a>
            <a href={`tel:${BUSINESS.phone}`} className="btn-secondary text-center">
              <Phone className="w-4 h-4" />
              {BUSINESS.phone}
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 opacity-0 animate-[fade-up_0.6s_0.65s_ease-out_forwards]">
            {[
              { icon: <Wrench className="w-4 h-4 text-gold" />, label: "Certified Technicians" },
              { icon: <Car className="w-4 h-4 text-gold" />, label: "All Vehicle Brands" },
              { icon: <Star className="w-4 h-4 text-gold fill-gold" />, label: "500+ Happy Customers" },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-secondary">
                {icon}
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating stat badge */}
        <div
          className="hidden xl:flex absolute right-0 bottom-20 flex-col items-center gap-1 bg-card/80 backdrop-blur-xl border border-white/8 px-8 py-6 rounded-sm"
          style={{ borderLeft: "3px solid var(--gold)" }}
        >
          <div className="font-display text-5xl text-white leading-none">10<span className="text-gold">+</span></div>
          <div className="text-xs text-secondary uppercase tracking-widest font-condensed">Years of</div>
          <div className="text-xs text-secondary uppercase tracking-widest font-condensed">Excellence</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[10px] text-muted uppercase tracking-widest font-condensed">Scroll</span>
        <ChevronDown className="w-5 h-5 text-gold" />
      </div>
    </section>
  );
}
