import Image from "next/image";
import Link from "next/link";
import { Package, Truck, CheckCircle, Clock, XCircle } from "lucide-react";
import { formatLKR } from "@/lib/utils/currency";
import type { Order, OrderItem, OrderStatusHistory, Address } from "@prisma/client";

type OrderWithDetails = Order & {
  items: (OrderItem & { product: { slug: string } })[];
  shippingAddress: Address | null;
  statusHistory: OrderStatusHistory[];
};

const STATUS_STEPS = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED"] as const;

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Order Placed",
  PAYMENT_PENDING: "Awaiting Payment",
  PAID: "Payment Confirmed",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  PENDING: <Clock size={16} />,
  PROCESSING: <Package size={16} />,
  SHIPPED: <Truck size={16} />,
  DELIVERED: <CheckCircle size={16} />,
  CANCELLED: <XCircle size={16} />,
  REFUNDED: <XCircle size={16} />,
};

export function OrderTracking({ order }: { order: OrderWithDetails }) {
  const currentStepIdx = STATUS_STEPS.indexOf(order.status as (typeof STATUS_STEPS)[number]);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6">
          <Link href="/account/orders" className="text-sm text-[#888899] hover:text-[#E8A000] transition-colors">
            ← My Orders
          </Link>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl text-[#F2F2F2]">Order {order.orderNumber}</h1>
            <p className="text-[#888899] text-sm mt-1">
              Placed on {new Date(order.createdAt).toLocaleDateString("en-LK", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${
            order.status === "DELIVERED" ? "bg-green-400/10 text-green-400" :
            order.status === "CANCELLED" || order.status === "REFUNDED" ? "bg-red-400/10 text-red-400" :
            "bg-[#E8A000]/10 text-[#E8A000]"
          }`}>
            {STATUS_ICONS[order.status]}
            {STATUS_LABELS[order.status] || order.status}
          </span>
        </div>

        {/* Progress tracker */}
        {!["CANCELLED", "REFUNDED"].includes(order.status) && (
          <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 mb-6">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 right-0 top-4 h-0.5 bg-[#2A2A30] mx-8" />
              <div
                className="absolute left-0 top-4 h-0.5 bg-[#E8A000] mx-8 transition-all"
                style={{ width: currentStepIdx >= 0 ? `${(currentStepIdx / (STATUS_STEPS.length - 1)) * 100}%` : "0%" }}
              />
              {STATUS_STEPS.map((step, i) => (
                <div key={step} className="relative flex flex-col items-center gap-2 z-10">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                    i <= currentStepIdx ? "bg-[#E8A000] text-black" : "bg-[#2A2A30] text-[#55555F]"
                  }`}>
                    {i < currentStepIdx ? "✓" : i + 1}
                  </div>
                  <span className="text-xs text-[#888899] whitespace-nowrap">{STATUS_LABELS[step]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {order.trackingNumber && (
          <div className="rounded-xl border border-[#E8A000]/20 bg-[#E8A000]/5 p-4 mb-6 flex items-center gap-3">
            <Truck size={20} className="text-[#E8A000]" />
            <div>
              <p className="text-sm font-medium text-[#F2F2F2]">Tracking Number</p>
              <p className="text-sm text-[#E8A000] font-mono">{order.trackingNumber}</p>
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-6 mb-6">
          {/* Items */}
          <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5">
            <h2 className="font-display text-lg text-[#F2F2F2] mb-4">Items</h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-[#1C1C21] shrink-0">
                    {item.productImage && (
                      <Image src={item.productImage} alt={item.productName} fill className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#F2F2F2] line-clamp-1">{item.productName}</p>
                    <p className="text-xs text-[#888899]">×{item.quantity} · {formatLKR(item.unitCents)} each</p>
                  </div>
                  <p className="text-sm font-semibold text-[#E8A000] shrink-0">{formatLKR(item.totalCents)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-[#1C1C21] mt-4 pt-3 flex justify-between font-semibold">
              <span className="text-[#F2F2F2]">Total</span>
              <span className="text-[#E8A000]">{formatLKR(order.totalCents)}</span>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-4">
            {order.shippingAddress && (
              <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-4">
                <h2 className="font-display text-lg text-[#F2F2F2] mb-2">Shipping To</h2>
                <p className="text-sm text-[#888899]">{order.shippingAddress.recipientName}</p>
                <p className="text-sm text-[#888899]">{order.shippingAddress.line1}</p>
                {order.shippingAddress.line2 && <p className="text-sm text-[#888899]">{order.shippingAddress.line2}</p>}
                <p className="text-sm text-[#888899]">{order.shippingAddress.city}, {order.shippingAddress.district}</p>
              </div>
            )}
            <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-4">
              <h2 className="font-display text-lg text-[#F2F2F2] mb-2">Payment</h2>
              <p className="text-sm text-[#888899] capitalize">{order.paymentMethod?.replace("_", " ")}</p>
              <p className="text-sm text-[#888899]">Status: <span className={order.paymentStatus === "paid" ? "text-green-400" : "text-[#E8A000]"}>{order.paymentStatus}</span></p>
            </div>
          </div>
        </div>

        {/* Status History */}
        <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5">
          <h2 className="font-display text-lg text-[#F2F2F2] mb-4">Order History</h2>
          <div className="space-y-3">
            {order.statusHistory.slice().reverse().map((h) => (
              <div key={h.id} className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[#E8A000] mt-1.5 shrink-0" />
                <div>
                  <p className="text-sm text-[#F2F2F2]">{STATUS_LABELS[h.status] || h.status}</p>
                  {h.note && <p className="text-xs text-[#888899]">{h.note}</p>}
                  <p className="text-xs text-[#55555F] mt-0.5">{new Date(h.createdAt).toLocaleString("en-LK")}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
