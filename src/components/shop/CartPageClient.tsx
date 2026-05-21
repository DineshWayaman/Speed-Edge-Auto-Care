"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatLKR } from "@/lib/utils/currency";
import { PriceDisplay } from "./PriceDisplay";

export function CartPageClient() {
  const { items, removeItem, updateQty, totalCents } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4"
        style={{ background: "var(--bg-base)" }}>
        <ShoppingBag size={48} className="text-[#55555F]" />
        <h1 className="font-display text-3xl text-[#F2F2F2]">Your cart is empty</h1>
        <p className="text-[#888899]">Add some products to get started</p>
        <Link
          href="/shop"
          className="mt-2 bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          Browse shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-4xl text-[#F2F2F2] mb-8">Your Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex gap-4 rounded-xl border border-[#1C1C21] bg-[#111114] p-4"
              >
                <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-[#1C1C21] shrink-0">
                  {item.image ? (
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 bg-[#2A2A30]" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#F2F2F2] line-clamp-2">{item.name}</p>
                  <PriceDisplay priceInCents={item.priceInCents} size="sm" />

                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border border-[#2A2A30] rounded-lg overflow-hidden text-sm">
                      <button
                        onClick={() => updateQty(item.productId, item.quantity - 1)}
                        className="px-2.5 py-1 text-[#F2F2F2] hover:bg-[#1C1C21]"
                      >
                        −
                      </button>
                      <span className="px-3 py-1 text-[#F2F2F2] min-w-[2.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.productId, item.quantity + 1)}
                        className="px-2.5 py-1 text-[#F2F2F2] hover:bg-[#1C1C21]"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.productId)}
                      className="text-[#888899] hover:text-red-400 transition-colors"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold text-[#E8A000]">
                    {formatLKR(item.priceInCents * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
              <h2 className="font-display text-xl text-[#F2F2F2]">Order Summary</h2>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#888899]">
                  <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span className="text-[#F2F2F2]">{formatLKR(totalCents())}</span>
                </div>
                <div className="flex justify-between text-[#888899]">
                  <span>Shipping</span>
                  <span className="text-green-400">Free</span>
                </div>
              </div>

              <div className="border-t border-[#1C1C21] pt-3 flex justify-between font-semibold">
                <span className="text-[#F2F2F2]">Total</span>
                <span className="text-[#E8A000]">{formatLKR(totalCents())}</span>
              </div>

              <Link
                href="/checkout"
                className="block w-full text-center bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold py-2.5 rounded-lg transition-colors"
              >
                Proceed to checkout
              </Link>

              <Link href="/shop" className="block text-center text-sm text-[#888899] hover:text-[#E8A000] transition-colors">
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
