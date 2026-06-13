import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  accent?: boolean;
}

export function StatsCard({ title, value, icon: Icon, trend, accent }: StatsCardProps) {
  return (
    <div className={`rounded-xl border p-5 ${
      accent
        ? "border-[#DC2626]/20 bg-[#DC2626]/5"
        : "border-[#1C1C21] bg-[#111114]"
    }`}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-[#888899]">{title}</p>
        <div className={`p-2 rounded-lg ${accent ? "bg-[#DC2626]/10" : "bg-[#1C1C21]"}`}>
          <Icon size={16} className={accent ? "text-[#DC2626]" : "text-[#888899]"} />
        </div>
      </div>
      <p className={`text-2xl font-bold ${accent ? "text-[#DC2626]" : "text-[#F2F2F2]"}`}>
        {value}
      </p>
      {trend && (
        <p className={`text-xs mt-1 ${trend.value >= 0 ? "text-green-400" : "text-red-400"}`}>
          {trend.value >= 0 ? "+" : ""}{trend.value}% {trend.label}
        </p>
      )}
    </div>
  );
}
