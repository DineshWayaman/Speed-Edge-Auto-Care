"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingCart, Star } from "lucide-react";
import { SAMPLE_PRODUCTS } from "@/lib/constants";

const CATEGORIES = [
  { label: "Lubricants",    slug: "lubricants" },
  { label: "Oil Filters",   slug: "oil-filters" },
  { label: "Spare Parts",   slug: "spare-parts" },
  { label: "Accessories",   slug: "accessories" },
  { label: "Cabin Filters", slug: "cabin-filters" },
];

function fmt(cents: number) {
  return `LKR ${(cents / 100).toLocaleString("en-LK", { minimumFractionDigits: 2 })}`;
}

export default function PopularInCategorySection() {
  const [activeTab, setActiveTab] = useState(0);

  const activeSlug = CATEGORIES[activeTab].slug;
  const products = SAMPLE_PRODUCTS
    .filter((p) => p.categorySlug === activeSlug)
    .slice(0, 5);

  return (
    <section className="bg-[#F5F5F5] py-10 md:py-14">
      <div className="container-base">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-1 h-8 bg-[#DC2626] rounded-full block" />
          <h2 className="text-2xl font-extrabold text-gray-900 leading-none">Popular in Category</h2>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 mb-7 scrollbar-none border-b border-gray-200">
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat.slug}
              onClick={() => setActiveTab(i)}
              className={`flex-shrink-0 px-5 py-2.5 text-sm font-bold transition-all duration-200 border-b-2 -mb-px ${
                activeTab === i
                  ? "text-[#DC2626] border-[#DC2626]"
                  : "text-gray-500 border-transparent hover:text-gray-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products row */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {products.map((product) => {
              const discount = product.compareAtCents
                ? Math.round((1 - product.priceInCents / product.compareAtCents) * 100)
                : null;

              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-red-200 hover:shadow-[0_6px_24px_rgba(0,0,0,0.09)] transition-all duration-300 flex flex-col"
                >
                  {/* Image */}
                  <div
                    className="relative overflow-hidden flex items-center justify-center"
                    style={{ background: product.bgColor, aspectRatio: "1/1" }}
                  >
                    <span className="text-6xl select-none leading-none">{product.emoji}</span>
                    {discount && (
                      <span className="absolute top-2 left-2 bg-[#DC2626] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        -{discount}%
                      </span>
                    )}
                    {product.isNew && !discount && (
                      <span className="absolute top-2 left-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        NEW
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-3.5 flex flex-col flex-1">
                    <Link href="/shop" className="text-sm font-semibold text-gray-800 group-hover:text-[#DC2626] transition-colors line-clamp-2 leading-snug flex-1 mb-2">
                      {product.name}
                    </Link>

                    {/* Specs */}
                    {product.spec1 && (
                      <p className="text-[10px] text-gray-400 mb-2">{product.spec1} · {product.spec2}</p>
                    )}

                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-2.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-2.5 h-2.5 ${i < product.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} />
                      ))}
                      <span className="text-[9px] text-gray-400 ml-0.5">({product.reviewCount})</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-1.5 mb-3">
                      <span className="text-[#DC2626] font-bold text-sm">{fmt(product.priceInCents)}</span>
                      {product.compareAtCents && (
                        <span className="text-gray-400 text-[10px] line-through">{fmt(product.compareAtCents)}</span>
                      )}
                    </div>

                    <button className="flex items-center justify-center gap-1.5 w-full py-2 bg-gray-900 hover:bg-[#DC2626] text-white text-[11px] font-bold uppercase tracking-wide rounded-lg transition-colors">
                      <ShoppingCart className="w-3 h-3" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-400 text-sm">No products in this category yet.</p>
            <Link href="/shop" className="text-[#DC2626] text-sm font-semibold mt-2 inline-flex items-center gap-1 hover:underline">
              Visit Shop <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
