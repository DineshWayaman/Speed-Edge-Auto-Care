import { CheckCircle2, Zap, Shield, Clock3, BadgeCheck, Headphones } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const reasons = [
  {
    icon: BadgeCheck,
    title: "OEM & Premium Parts Only",
    desc: "We never compromise on part quality. All replacements use genuine OEM or premium-grade components.",
  },
  {
    icon: Zap,
    title: "Advanced Diagnostic Tools",
    desc: "Factory-level scan tools and diagnostic equipment for accurate, fast fault identification.",
  },
  {
    icon: Shield,
    title: "Transparent Pricing",
    desc: "Detailed service quotes before work begins. No hidden costs, no surprises — ever.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    desc: "We commit to a completion time and we stick to it. Your schedule matters to us.",
  },
  {
    icon: CheckCircle2,
    title: "Service Warranty",
    desc: "All our repair and service work comes with a warranty. Your peace of mind is guaranteed.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    desc: "Have questions after your service? Our team is always just a call or WhatsApp away.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="section-py bg-base relative overflow-hidden">
      {/* Subtle gold glow left */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 0% 50%, rgba(232,160,0,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="container-base relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Image ── */}
          <ScrollReveal>
            <div className="relative">
              <div
                className="rounded-sm overflow-hidden"
                style={{ position: "relative", width: "100%", height: "520px" }}
              >
                <img
                  src="/images/about/team.jpg"
                  alt="Speed Edge Auto Care team"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    display: "block",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base/70 to-transparent" />
              </div>

              {/* Floating badge */}
              <div
                className="absolute -right-4 bottom-12 bg-surface/90 backdrop-blur-md border border-white/8 px-6 py-5 rounded-sm shadow-card-lg"
                style={{ borderLeft: "3px solid var(--gold)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="text-3xl">⭐</div>
                  <div>
                    <div className="font-display text-2xl text-white leading-none">98%</div>
                    <div className="text-[10px] text-secondary uppercase tracking-widest font-condensed mt-0.5">
                      Satisfaction Rate
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b-2 border-l-2 border-gold/35 rounded-bl-sm" />
            </div>
          </ScrollReveal>

          {/* ── Right: Reasons ── */}
          <div>
            <ScrollReveal>
              <div className="section-label">Why Choose Us</div>
              <h2 className="text-display font-display text-white mb-4">
                THE <span className="text-gold-gradient">SPEED EDGE</span><br />
                DIFFERENCE
              </h2>
              <p className="text-secondary leading-relaxed mb-10">
                We&apos;re not just another workshop. Every process, every part, and
                every interaction is designed to exceed your expectations.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-4">
              {reasons.map(({ icon: Icon, title, desc }, i) => (
                <ScrollReveal key={title} delay={i * 0.08}>
                  <div className="group flex gap-4 p-4 rounded-sm border border-transparent hover:border-white/8 hover:bg-surface/50 transition-all duration-300">
                    <div
                      className="flex-shrink-0 w-8 h-8 rounded-sm flex items-center justify-center mt-0.5 transition-all duration-300 group-hover:bg-[rgba(232,160,0,0.15)]"
                      style={{ background: "rgba(232,160,0,0.08)", border: "1px solid rgba(232,160,0,0.15)" }}
                    >
                      <Icon className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm mb-1">{title}</div>
                      <div className="text-xs text-secondary leading-relaxed">{desc}</div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
