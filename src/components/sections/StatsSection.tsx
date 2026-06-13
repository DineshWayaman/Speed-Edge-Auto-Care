import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/constants";

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[#DC2626]">
      {/* Subtle pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      <div className="container-base relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/20">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-10 sm:py-12 px-6 text-center group"
            >
              <div
                className="font-display leading-none text-white flex items-end gap-0.5 font-extrabold"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
              >
                <AnimatedCounter value={stat.value} />
                <span className="text-white/80 pb-1">{stat.suffix}</span>
              </div>
              <div className="text-white/70 text-xs font-semibold uppercase tracking-widest mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
