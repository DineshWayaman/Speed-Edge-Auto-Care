import { ArrowRight } from "lucide-react";

interface Props {
  icon: string;
  title: string;
  description: string;
  index: number;
}

const BG_COLORS = [
  "bg-red-50",
  "bg-orange-50",
  "bg-blue-50",
  "bg-green-50",
  "bg-purple-50",
  "bg-yellow-50",
  "bg-teal-50",
  "bg-pink-50",
];

export default function ServiceProductCard({ icon, title, description, index }: Props) {
  return (
    <div className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-red-200 hover:shadow-card-md transition-all duration-300 flex flex-col">
      {/* Icon area */}
      <div className={`${BG_COLORS[index % BG_COLORS.length]} px-6 pt-7 pb-5 flex items-center justify-center`}>
        <div className="text-5xl leading-none select-none">{icon}</div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#DC2626] transition-colors leading-snug">
          {title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 flex-1 mb-4">
          {description}
        </p>

        {/* Pricing row */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs text-gray-400 font-medium">Starting from</span>
          <span className="text-[#DC2626] font-bold text-sm">Contact for Price</span>
        </div>

        {/* Book Now CTA */}
        <a
          href="#contact"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-colors"
        >
          Book Now
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
