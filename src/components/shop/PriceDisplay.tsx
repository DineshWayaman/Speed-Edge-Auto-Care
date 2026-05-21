import { formatLKR } from "@/lib/utils/currency";

interface PriceDisplayProps {
  priceInCents: number;
  compareAtCents?: number | null;
  size?: "sm" | "md" | "lg";
}

export function PriceDisplay({ priceInCents, compareAtCents, size = "md" }: PriceDisplayProps) {
  const sizeMap = {
    sm: { price: "text-base", compare: "text-sm" },
    md: { price: "text-xl", compare: "text-sm" },
    lg: { price: "text-3xl", compare: "text-base" },
  };
  const s = sizeMap[size];
  const hasDiscount = compareAtCents && compareAtCents > priceInCents;

  return (
    <div className="flex items-baseline gap-2 flex-wrap">
      <span className={`${s.price} font-bold text-gold`}>{formatLKR(priceInCents)}</span>
      {hasDiscount && (
        <>
          <span className={`${s.compare} text-[#888899] line-through`}>
            {formatLKR(compareAtCents!)}
          </span>
          <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded">
            {Math.round(((compareAtCents! - priceInCents) / compareAtCents!) * 100)}% off
          </span>
        </>
      )}
    </div>
  );
}
