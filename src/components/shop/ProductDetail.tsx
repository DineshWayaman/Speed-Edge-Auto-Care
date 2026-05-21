"use client";

import Image from "next/image";
import { useState } from "react";
import { ShoppingCart, Package, Star } from "lucide-react";
import { toast } from "sonner";
import { PriceDisplay } from "./PriceDisplay";
import { useCartStore } from "@/store/cartStore";

type ProductWithDetails = {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDesc?: string | null;
  priceInCents: number;
  compareAtCents?: number | null;
  stock: number;
  trackInventory: boolean;
  isNew: boolean;
  isFeatured: boolean;
  sku: string;
  weight?: number | null;
  images: { id: string; url: string; alt?: string | null; sortOrder: number }[];
  category: { name: string; slug: string };
  tags: { tag: { name: string; slug: string } }[];
  reviews: {
    id: string;
    rating: number;
    title?: string | null;
    body?: string | null;
    createdAt: Date;
    user: { name: string; avatarUrl?: string | null };
  }[];
};

export function ProductDetail({ product }: { product: ProductWithDetails }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const outOfStock = product.trackInventory && product.stock === 0;
  const maxQty = product.trackInventory ? product.stock : 99;

  const avgRating =
    product.reviews.length
      ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
      : null;

  const handleAddToCart = () => {
    if (outOfStock) return;
    addItem({
      productId: product.id,
      name: product.name,
      priceInCents: product.priceInCents,
      image: product.images[0]?.url,
      quantity,
    });
    toast.success(`${quantity}× ${product.name} added to cart`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" style={{ background: "var(--bg-base)" }}>
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-3">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-[#111114] border border-[#1C1C21]">
            {product.images[selectedImage] ? (
              <Image
                src={product.images[selectedImage].url}
                alt={product.images[selectedImage].alt || product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-[#55555F]">
                No image
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 flex-wrap">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    i === selectedImage ? "border-[#E8A000]" : "border-[#1C1C21] hover:border-[#2A2A30]"
                  }`}
                >
                  <Image src={img.url} alt={img.alt || ""} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-5">
          <div>
            <p className="text-sm text-[#888899] mb-1">{product.category.name}</p>
            <h1 className="font-display text-3xl text-[#F2F2F2] leading-tight">{product.name}</h1>
            {product.isNew && (
              <span className="inline-block mt-2 text-xs font-semibold bg-[#E8A000] text-black px-2 py-0.5 rounded">
                NEW
              </span>
            )}
          </div>

          {avgRating && (
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={14}
                  className={s <= Math.round(avgRating) ? "text-[#E8A000] fill-[#E8A000]" : "text-[#55555F]"}
                />
              ))}
              <span className="text-sm text-[#888899] ml-1">({product.reviews.length})</span>
            </div>
          )}

          <PriceDisplay
            priceInCents={product.priceInCents}
            compareAtCents={product.compareAtCents}
            size="lg"
          />

          {product.shortDesc && (
            <p className="text-[#888899] text-sm leading-relaxed">{product.shortDesc}</p>
          )}

          <div className="flex items-center gap-2 text-sm">
            <Package size={14} className="text-[#888899]" />
            {outOfStock ? (
              <span className="text-red-400">Out of stock</span>
            ) : product.trackInventory ? (
              <span className="text-[#888899]">{product.stock} in stock</span>
            ) : (
              <span className="text-green-400">In stock</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center border border-[#2A2A30] rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-[#F2F2F2] hover:bg-[#1C1C21] transition-colors"
                disabled={quantity <= 1}
              >
                −
              </button>
              <span className="px-4 py-2 text-[#F2F2F2] text-sm font-medium min-w-[3rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                className="px-3 py-2 text-[#F2F2F2] hover:bg-[#1C1C21] transition-colors"
                disabled={quantity >= maxQty}
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={outOfStock}
              className="flex-1 flex items-center justify-center gap-2 bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold py-2.5 px-6 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={16} />
              Add to cart
            </button>
          </div>

          <div className="border-t border-[#1C1C21] pt-4 space-y-2 text-sm text-[#888899]">
            <p>SKU: <span className="text-[#F2F2F2]">{product.sku}</span></p>
            {product.weight && <p>Weight: <span className="text-[#F2F2F2]">{product.weight} kg</span></p>}
            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-1">
                {product.tags.map(({ tag }) => (
                  <span key={tag.slug} className="text-xs bg-[#1C1C21] text-[#888899] px-2 py-0.5 rounded">
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-12 border-t border-[#1C1C21] pt-10">
        <h2 className="font-display text-2xl text-[#F2F2F2] mb-4">Description</h2>
        <div
          className="prose prose-invert max-w-none text-[#888899] leading-relaxed"
          dangerouslySetInnerHTML={{ __html: product.description }}
        />
      </div>

      {/* Reviews */}
      {product.reviews.length > 0 && (
        <div className="mt-12 border-t border-[#1C1C21] pt-10">
          <h2 className="font-display text-2xl text-[#F2F2F2] mb-6">
            Reviews ({product.reviews.length})
          </h2>
          <div className="space-y-4">
            {product.reviews.map((review) => (
              <div key={review.id} className="rounded-xl p-4 bg-[#111114] border border-[#1C1C21]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={12}
                        className={s <= review.rating ? "text-[#E8A000] fill-[#E8A000]" : "text-[#55555F]"}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-[#F2F2F2]">{review.user.name}</span>
                </div>
                {review.title && <p className="text-sm font-medium text-[#F2F2F2] mb-1">{review.title}</p>}
                {review.body && <p className="text-sm text-[#888899]">{review.body}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
