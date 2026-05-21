"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatLKR } from "@/lib/utils/currency";

export function CartDrawer() {
  const { items, removeItem, updateQty, totalCents, drawerOpen: open, closeDrawer: onClose } = useCartStore();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-40"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm z-50 flex flex-col"
            style={{ background: "#111114", borderLeft: "1px solid #1C1C21" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#1C1C21]">
              <h2 className="font-display text-xl text-[#F2F2F2]">
                Cart ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <button
                onClick={onClose}
                className="text-[#888899] hover:text-[#F2F2F2] transition-colors"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
                  <ShoppingBag size={40} className="text-[#55555F]" />
                  <p className="text-[#888899]">Your cart is empty</p>
                  <Link
                    href="/shop"
                    onClick={onClose}
                    className="text-sm text-[#E8A000] hover:underline"
                  >
                    Browse products
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.productId} className="flex gap-3">
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-[#1C1C21] shrink-0">
                      {item.image && (
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#F2F2F2] line-clamp-1">{item.name}</p>
                      <p className="text-xs text-[#E8A000] mt-0.5">{formatLKR(item.priceInCents)}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center border border-[#2A2A30] rounded text-xs">
                          <button onClick={() => updateQty(item.productId, item.quantity - 1)} className="px-2 py-0.5 text-[#F2F2F2] hover:bg-[#1C1C21]">−</button>
                          <span className="px-2 text-[#F2F2F2]">{item.quantity}</span>
                          <button onClick={() => updateQty(item.productId, item.quantity + 1)} className="px-2 py-0.5 text-[#F2F2F2] hover:bg-[#1C1C21]">+</button>
                        </div>
                        <button onClick={() => removeItem(item.productId)} className="text-[#888899] hover:text-red-400 transition-colors">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-[#E8A000] shrink-0">
                      {formatLKR(item.priceInCents * item.quantity)}
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-5 py-4 border-t border-[#1C1C21] space-y-3">
                <div className="flex justify-between font-semibold">
                  <span className="text-[#F2F2F2]">Total</span>
                  <span className="text-[#E8A000]">{formatLKR(totalCents())}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="block w-full text-center bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold py-2.5 rounded-lg transition-colors"
                >
                  Checkout
                </Link>
                <Link
                  href="/cart"
                  onClick={onClose}
                  className="block text-center text-sm text-[#888899] hover:text-[#E8A000] transition-colors"
                >
                  View full cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
