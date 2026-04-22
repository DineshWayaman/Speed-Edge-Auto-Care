import ScrollReveal from "@/components/ui/ScrollReveal";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-py bg-light relative overflow-hidden">
      {/* Decorative number */}
      <div
        className="absolute -right-8 bottom-0 font-display text-[18rem] leading-none text-[#E8A000]/[0.05] select-none pointer-events-none hidden xl:block"
        aria-hidden
      >
        ★
      </div>

      <div className="container-base relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-14">
            <div className="section-label justify-center">
              Testimonials
            </div>
            <h2 className="text-display font-display text-text-dark mb-4">
              WHAT OUR <span className="text-gold">CUSTOMERS</span> SAY
            </h2>
            <p className="text-text-dark-muted max-w-xl mx-auto">
              Don&apos;t take our word for it — here&apos;s what real customers say
              about their experience at Speed Edge Auto Care.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.1}>
              <TestimonialCard {...t} />
            </ScrollReveal>
          ))}
        </div>

        {/* Rating summary */}
        <ScrollReveal delay={0.4}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 text-text-dark-muted text-sm">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="text-gold text-lg">★</span>
              ))}
            </div>
            <span className="font-bold text-text-dark">5.0</span>
            <span>·</span>
            <span>Based on 100+ verified reviews</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
