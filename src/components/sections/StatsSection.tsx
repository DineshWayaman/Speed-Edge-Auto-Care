import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/constants";

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-base py-0">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(6,6,8,0.97) 0%, rgba(24,14,0,0.92) 50%, rgba(6,6,8,0.97) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      </div>

      {/* Gold top/bottom lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="container-base relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/[0.06]">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-16 px-6 text-center gap-2 group"
            >
              <div className="font-display leading-none text-white flex items-end gap-1"
                style={{ fontSize: "clamp(3.5rem, 6vw, 5.5rem)" }}
              >
                <AnimatedCounter value={stat.value} />
                <span className="text-gold pb-1">{stat.suffix}</span>
              </div>
              <div className="font-condensed text-[11px] uppercase tracking-[0.2em] text-secondary mt-1">
                {stat.label}
              </div>
              {/* Animated underline */}
              <div className="w-0 h-[2px] bg-gradient-gold group-hover:w-8 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
