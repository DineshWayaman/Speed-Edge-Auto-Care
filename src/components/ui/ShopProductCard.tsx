"use client";

import Link from "next/link";
import { ShoppingCart, Star, Eye } from "lucide-react";
import { type SampleProduct } from "@/lib/constants";

function fmt(cents: number) {
  return `LKR ${(cents / 100).toLocaleString("en-LK", { minimumFractionDigits: 2 })}`;
}

export default function ShopProductCard({ product }: { product: SampleProduct }) {
  const discount = product.compareAtCents
    ? Math.round((1 - product.priceInCents / product.compareAtCents) * 100)
    : null;

  return (
    <div className="group relative bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-red-200 hover:shadow-[0_8px_32px_rgba(0,0,0,0.10)] transition-all duration-300 flex flex-col">

      {/* ── Product image area ── */}
      <div
        className="relative overflow-hidden"
        style={{ background: product.bgColor, aspectRatio: "1/1" }}
      >
        {/* Emoji/icon product visual */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl sm:text-7xl select-none leading-none">{product.emoji}</span>
        </div>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {discount && (
            <span className="bg-[#DC2626] text-white text-[10px] font-bold px-2 py-0.5 rounded leading-tight">
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#16a34a] text-white text-[10px] font-bold px-2 py-0.5 rounded leading-tight">
              NEW
            </span>
          )}
        </div>

        {/* Quick-view overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 flex items-center justify-center">
          <button
            className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 flex items-center gap-1.5 bg-white text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-md border border-gray-100 hover:border-red-200 hover:text-[#DC2626]"
            aria-label="Quick view"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>
      </div>

      {/* ── Product info ── */}
      <div className="flex flex-col flex-1 p-3.5 pb-4">
        {/* Category */}
        <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-1">
          {product.category}
        </p>

        {/* Name */}
        <Link
          href="/shop"
          className="text-sm font-semibold text-gray-800 group-hover:text-[#DC2626] transition-colors leading-snug mb-2 line-clamp-2 flex-1"
        >
          {product.name}
        </Link>

        {/* Specs */}
        {(product.spec1 || product.spec2) && (
          <div className="flex gap-1.5 flex-wrap mb-2.5">
            {product.spec1 && (
              <span className="text-[10px] text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full leading-tight">
                {product.spec1}
              </span>
            )}
            {product.spec2 && (
              <span className="text-[10px] text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full leading-tight">
                {product.spec2}
              </span>
            )}
          </div>
        )}

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${i < product.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`}
              />
            ))}
          </div>
          <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-[#DC2626] font-bold text-base leading-none">
            {fmt(product.priceInCents)}
          </span>
          {product.compareAtCents && (
            <span className="text-gray-400 text-xs line-through leading-none">
              {fmt(product.compareAtCents)}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <button
          className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-gray-900 hover:bg-[#DC2626] text-white text-xs font-bold uppercase tracking-wide rounded-lg transition-colors duration-200"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
