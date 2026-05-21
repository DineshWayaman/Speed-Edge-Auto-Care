"use client";

import Link from "next/link";

export default function CheckoutError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <p className="text-[#888899] mb-4">Something went wrong during checkout.</p>
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={reset}
          className="text-sm bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-5 py-2.5 rounded-lg transition-colors"
        >
          Try again
        </button>
        <Link href="/cart" className="text-sm text-[#888899] hover:text-[#F2F2F2] transition-colors">
          Back to cart
        </Link>
      </div>
    </div>
  );
}
