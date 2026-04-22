import { Shield, Clock, Users, Award, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const highlights = [
  {
    icon: Shield,
    title: "Certified & Insured",
    desc: "All our technicians are manufacturer-certified and our work is fully insured.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    desc: "Most services completed same-day. We respect your time as much as your vehicle.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    desc: "Over 10 years of combined expertise across all major vehicle makes and models.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    desc: "We use only genuine OEM and premium parts backed by service warranty.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-py bg-light relative overflow-hidden">
      {/* Decorative large number */}
      <div
        className="absolute -left-4 top-1/2 -translate-y-1/2 font-display text-[20rem] leading-none text-[#E8A000]/[0.04] select-none pointer-events-none hidden xl:block"
        aria-hidden
      >
        01
      </div>

      <div className="container-base relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left: Image ── */}
          <ScrollReveal>
            <div className="relative">
              {/* Main image */}
              <div
                className="rounded-sm overflow-hidden"
                style={{ position: "relative", width: "100%", height: "420px" }}
              >
                <img
                  src="/images/about/workshop.jpg"
                  alt="Speed Edge Auto Care workshop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                  }}
                />
                {/* Inner overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Experience badge */}
              <div
                className="absolute -bottom-6 -right-6 bg-base text-white px-8 py-6 rounded-sm shadow-card-lg"
                style={{ borderTop: "3px solid var(--gold)" }}
              >
                <div className="font-display text-5xl leading-none text-gold-gradient">10+</div>
                <div className="text-xs text-secondary uppercase tracking-widest font-condensed mt-1">
                  Years of<br />Excellence
                </div>
              </div>

              {/* Gold accent border */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold/40 rounded-tl-sm" />
            </div>
          </ScrollReveal>

          {/* ── Right: Content ── */}
          <div>
            <ScrollReveal>
              <div className="section-label">About Us</div>
              <h2 className="text-display font-display mb-6 leading-tight" style={{ color: "var(--text-dark)" }}>
                SRI LANKA&apos;S TRUSTED<br />
                <span className="text-gold">AUTO CARE</span> EXPERTS
              </h2>
              <p className="leading-relaxed mb-4" style={{ color: "var(--text-dark-sec)" }}>
                Speed Edge Auto Care is a premium multi-brand automotive service centre
                based in Colombo, Sri Lanka. We combine state-of-the-art diagnostic
                equipment with deep mechanical expertise to deliver results that last.
              </p>
              <p className="leading-relaxed mb-8" style={{ color: "var(--text-dark-muted)" }}>
                Whether it&apos;s a routine service or a complex repair, our team treats
                every vehicle with the same attention to detail — because your safety
                and satisfaction are our ultimate measures of success.
              </p>
            </ScrollReveal>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {highlights.map(({ icon: Icon, title, desc }, i) => (
                <ScrollReveal key={title} delay={i * 0.1}>
                  <div className="flex gap-3">
                    <div
                      className="flex-shrink-0 w-9 h-9 rounded-sm flex items-center justify-center mt-0.5"
                      style={{ background: "rgba(232,160,0,0.12)", border: "1px solid rgba(232,160,0,0.2)" }}
                    >
                      <Icon className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm mb-0.5" style={{ color: "var(--text-dark)" }}>{title}</div>
                      <div className="text-xs leading-relaxed" style={{ color: "var(--text-dark-muted)" }}>{desc}</div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.4}>
              <a href="#contact" className="btn-primary inline-flex">
                Get in Touch
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
