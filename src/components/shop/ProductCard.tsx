"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, ImageOff } from "lucide-react";
import { PriceDisplay } from "./PriceDisplay";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";
import { useState } from "react";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    shortDesc?: string | null;
    priceInCents: number;
    compareAtCents?: number | null;
    stock: number;
    trackInventory: boolean;
    isNew: boolean;
    images: { url: string; alt?: string | null }[];
    category: { name: string; slug: string };
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const image = product.images[0];
  const outOfStock = product.trackInventory && product.stock === 0;
  const [imgError, setImgError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (outOfStock) return;
    addItem({ productId: product.id, name: product.name, priceInCents: product.priceInCents, image: image?.url });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="rounded-xl overflow-hidden border border-gray-100 bg-white transition-all hover:border-red-200 hover:shadow-md">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          {image && !imgError ? (
            <Image
              src={image.url}
              alt={image.alt || product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gray-50">
              <ImageOff className="w-8 h-8 text-gray-200" />
              <span className="text-xs text-gray-300">No image</span>
            </div>
          )}
          {product.isNew && (
            <span className="absolute top-2 left-2 text-[10px] font-bold bg-green-500 text-white px-2 py-0.5 rounded">
              NEW
            </span>
          )}
          {outOfStock && (
            <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Out of stock
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3">
          <p className="text-[10px] text-gray-400 mb-1 uppercase tracking-wide font-semibold">{product.category.name}</p>
          <h3 className="text-sm font-semibold text-gray-800 group-hover:text-[#DC2626] transition-colors line-clamp-2 mb-2 leading-snug">
            {product.name}
          </h3>
          <div className="flex items-center justify-between gap-2">
            <PriceDisplay
              priceInCents={product.priceInCents}
              compareAtCents={product.compareAtCents}
              size="sm"
            />
            <button
              onClick={handleAddToCart}
              disabled={outOfStock}
              className="p-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingCart size={14} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
