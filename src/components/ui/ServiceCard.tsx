import type { ServiceItem } from "@/types";
import { ChevronRight } from "lucide-react";

interface ServiceCardProps extends ServiceItem {
  index?: number;
}

export default function ServiceCard({
  icon,
  title,
  description,
  index = 1,
}: ServiceCardProps) {
  const num = String(index).padStart(2, "0");

  return (
    <div className="relative group bg-card border-0 p-8 overflow-hidden transition-all duration-300 hover:bg-card-hover cursor-default">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/5 group-hover:bg-gradient-gold transition-all duration-400" />

      {/* Decorative number */}
      <div className="service-number">{num}</div>

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-sm flex items-center justify-center mb-5 text-2xl transition-all duration-300"
        style={{
          background: "rgba(232,160,0,0.08)",
          border: "1px solid rgba(232,160,0,0.15)",
        }}
      >
        {icon}
      </div>

      {/* Number badge (small) */}
      <div className="font-condensed text-[10px] tracking-widest text-muted uppercase mb-2">
        {num}
      </div>

      {/* Title */}
      <h3 className="font-display text-xl text-white mb-3 tracking-tight group-hover:text-gold transition-colors duration-300">
        {title.toUpperCase()}
      </h3>

      {/* Description */}
      <p className="text-secondary text-sm leading-relaxed mb-5">
        {description}
      </p>

      {/* CTA */}
      <a
        href="#contact"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-gold transition-colors duration-200 uppercase tracking-wider font-condensed"
      >
        Book Now
        <ChevronRight className="w-3.5 h-3.5" />
      </a>

      {/* Bottom gold border on hover */}
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-gold group-hover:w-full transition-all duration-500" />
    </div>
  );
}
