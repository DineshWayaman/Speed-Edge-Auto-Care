import type { TestimonialItem } from "@/types";
import { CheckCircle2 } from "lucide-react";

export default function TestimonialCard({ name, vehicle, rating, quote }: TestimonialItem) {
  return (
    <div className="bg-white rounded-sm p-6 shadow-sm border border-border-light flex flex-col h-full relative overflow-hidden group hover:shadow-md transition-shadow duration-300">
      {/* Large quote mark */}
      <div
        className="absolute top-4 right-5 font-display text-7xl leading-none text-[#E8A000]/[0.08] select-none pointer-events-none group-hover:text-[#E8A000]/[0.14] transition-colors duration-300"
        aria-hidden
      >
        &ldquo;
      </div>

      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-gold text-base leading-none">★</span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-sm leading-relaxed mb-5 flex-1 relative z-10" style={{ color: "var(--text-dark-sec)" }}>
        &ldquo;{quote}&rdquo;
      </p>

      {/* Bottom bar */}
      <div className="border-t pt-4 flex items-center justify-between" style={{ borderColor: "var(--border-light)" }}>
        <div>
          <div className="font-bold text-sm" style={{ color: "var(--text-dark)" }}>{name}</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--text-dark-muted)" }}>{vehicle}</div>
        </div>
        <div className="flex items-center gap-1 text-xs text-green font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Verified
        </div>
      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-gold to-gold-light group-hover:w-full transition-all duration-500" />
    </div>
  );
}
