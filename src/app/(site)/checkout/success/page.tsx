import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false },
};

interface Props {
  searchParams: Promise<{ order?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const { order } = await searchParams;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{ background: "var(--bg-base)" }}>
      <CheckCircle size={56} className="text-green-400 mb-4" />
      <h1 className="font-display text-4xl text-[#F2F2F2] mb-2">Order Confirmed!</h1>
      {order && (
        <p className="text-[#888899] mb-1">
          Order number: <span className="text-[#E8A000] font-semibold">{order}</span>
        </p>
      )}
      <p className="text-[#888899] mb-8 max-w-md">
        Thank you for your order. We&apos;ll send a confirmation to your WhatsApp number once we
        process it.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {order && (
          <Link
            href={`/orders/${order}`}
            className="bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-6 py-2.5 rounded-lg transition-colors"
          >
            Track order
          </Link>
        )}
        <Link
          href="/shop"
          className="border border-[#2A2A30] text-[#F2F2F2] hover:border-[#E8A000] px-6 py-2.5 rounded-lg transition-colors"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
