"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingCart, Star, ImageOff } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";

interface Product {
  id: string;
  name: string;
  slug: string;
  priceInCents: number;
  compareAtCents?: number | null;
  stock: number;
  trackInventory: boolean;
  isNew: boolean;
  images: { url: string; alt?: string | null }[];
  category: { name: string; slug: string };
}

interface CategoryTab {
  label: string;
  slug: string;
  products: Product[];
}

interface Props {
  initialData: CategoryTab[];
}

function fmt(cents: number) {
  return `LKR ${(cents / 100).toLocaleString("en-LK", { minimumFractionDigits: 2 })}`;
}

function ProductTile({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const image = product.images[0];
  const discount = product.compareAtCents
    ? Math.round((1 - product.priceInCents / product.compareAtCents) * 100)
    : null;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.trackInventory && product.stock === 0) return;
    addItem({ productId: product.id, name: product.name, priceInCents: product.priceInCents, image: image?.url });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-red-200 hover:shadow-[0_6px_24px_rgba(0,0,0,0.09)] transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50" style={{ aspectRatio: "1/1" }}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image.url}
            alt={image.alt || product.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
            <ImageOff className="w-8 h-8 text-gray-200" />
          </div>
        )}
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
        <span className="text-sm font-semibold text-gray-800 group-hover:text-[#DC2626] transition-colors line-clamp-2 leading-snug flex-1 mb-2">
          {product.name}
        </span>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-2.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
          ))}
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mb-3">
          <span className="text-[#DC2626] font-bold text-sm">{fmt(product.priceInCents)}</span>
          {product.compareAtCents && (
            <span className="text-gray-400 text-[10px] line-through">{fmt(product.compareAtCents)}</span>
          )}
        </div>

        <button
          onClick={handleAdd}
          disabled={product.trackInventory && product.stock === 0}
          className="flex items-center justify-center gap-1.5 w-full py-2 bg-gray-900 hover:bg-[#DC2626] text-white text-[11px] font-bold uppercase tracking-wide rounded-lg transition-colors disabled:opacity-40"
        >
          <ShoppingCart className="w-3 h-3" />
          Add to Cart
        </button>
      </div>
    </Link>
  );
}

export default function PopularInCategorySection({ initialData }: Props) {
  const [activeTab, setActiveTab] = useState(0);

  if (!initialData || initialData.length === 0) return null;

  const active = initialData[activeTab];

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
          {initialData.map((cat, i) => (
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
        {active.products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
            {active.products.map((product) => (
              <ProductTile key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-400 text-sm">No products in this category yet.</p>
            <Link href="/shop" className="text-[#DC2626] text-sm font-semibold mt-2 inline-flex items-center gap-1 hover:underline">
              Visit Shop <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* View category link */}
        <div className="text-right mt-5">
          <Link
            href={`/shop/category/${active.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-[#DC2626] hover:text-[#B91C1C] font-bold transition-colors group"
          >
            View all {active.label}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
