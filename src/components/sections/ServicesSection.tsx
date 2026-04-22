import ScrollReveal from "@/components/ui/ScrollReveal";
import ServiceCard from "@/components/ui/ServiceCard";
import { SERVICES } from "@/lib/constants";
import { ChevronRight } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="services" className="section-py bg-surface relative overflow-hidden">
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-100" />

      {/* Gold glow top-right */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 100% 0%, rgba(232,160,0,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container-base relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-16">
            <div className="section-label">What We Offer</div>
            <h2 className="text-display font-display text-white mb-4">
              OUR <span className="text-gold-gradient">SERVICES</span>
            </h2>
            <p className="text-secondary leading-relaxed">
              Comprehensive automotive care under one roof — from routine maintenance
              to complex repairs, we handle it all with precision and expertise.
            </p>
          </div>
        </ScrollReveal>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06]">
          {SERVICES.map((service, i) => (
            <ScrollReveal key={service.id} delay={(i % 4) * 0.07}>
              <ServiceCard {...service} index={i + 1} />
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.3}>
          <div className="mt-12 text-center">
            <p className="text-secondary text-sm mb-5">
              Not sure what your vehicle needs? Book a free diagnostic check.
            </p>
            <a href="#contact" className="btn-primary inline-flex">
              Schedule a Service
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
