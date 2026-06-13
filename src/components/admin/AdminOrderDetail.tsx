"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { OrderStatusBadge } from "./OrderStatusBadge";
import { formatLKR } from "@/lib/utils/currency";
import type { Order, OrderItem, OrderStatusHistory, Address, User } from "@prisma/client";

type OrderWithDetails = Order & {
  user: Pick<User, "name" | "email" | "whatsapp">;
  items: (OrderItem & { product: { slug: string } })[];
  shippingAddress: Address | null;
  statusHistory: OrderStatusHistory[];
};

const STATUS_OPTIONS = [
  "PENDING","PAYMENT_PENDING","PAID","PROCESSING","SHIPPED","DELIVERED","CANCELLED","REFUNDED",
] as const;

export function AdminOrderDetail({ order, adminId }: { order: OrderWithDetails; adminId: string }) {
  const router = useRouter();
  const [status, setStatus] = useState(order.status as string);
  const [note, setNote] = useState("");
  const [tracking, setTracking] = useState(order.trackingNumber ?? "");
  const [isUpdating, setIsUpdating] = useState(false);

  void adminId;

  const handleStatusUpdate = async () => {
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/admin/orders/${order.orderNumber}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, note: note || undefined, trackingNumber: tracking || undefined }),
      });
      if (!res.ok) { toast.error("Failed to update status"); return; }
      toast.success("Order status updated");
      setNote("");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <Link href="/admin/orders" className="text-sm text-[#888899] hover:text-[#DC2626]">← Orders</Link>
          <h1 className="font-display text-3xl text-[#F2F2F2] mt-1">{order.orderNumber}</h1>
          <p className="text-[#888899] text-sm">{new Date(order.createdAt).toLocaleString("en-LK")}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Order Items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5">
            <h2 className="font-display text-xl text-[#F2F2F2] mb-4">Items</h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-[#1C1C21] shrink-0">
                    {item.productImage && <Image src={item.productImage} alt={item.productName} fill className="object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/admin/products/${item.productId}`} className="text-sm text-[#F2F2F2] hover:text-[#DC2626] line-clamp-1">{item.productName}</Link>
                    <p className="text-xs text-[#888899]">SKU: {item.productSku} · ×{item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-[#DC2626] shrink-0">{formatLKR(item.totalCents)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-[#1C1C21] mt-4 pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#888899]"><span>Subtotal</span><span>{formatLKR(order.subtotalCents)}</span></div>
              <div className="flex justify-between text-[#888899]"><span>Shipping</span><span>{formatLKR(order.shippingCents)}</span></div>
              {order.discountCents > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>-{formatLKR(order.discountCents)}</span></div>}
              <div className="flex justify-between font-semibold text-base pt-1 border-t border-[#1C1C21]">
                <span className="text-[#F2F2F2]">Total</span><span className="text-[#DC2626]">{formatLKR(order.totalCents)}</span>
              </div>
            </div>
          </div>

          {/* Status Update */}
          <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5">
            <h2 className="font-display text-xl text-[#F2F2F2] mb-4">Update Status</h2>
            <div className="space-y-3">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] outline-none focus:ring-1 focus:ring-[#DC2626]"
              >
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input
                value={tracking}
                onChange={(e) => setTracking(e.target.value)}
                placeholder="Tracking number (optional)"
                className="w-full rounded-lg px-3 py-2 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none focus:ring-1 focus:ring-[#DC2626]"
              />
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a note (optional)"
                rows={2}
                className="w-full rounded-lg px-3 py-2 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none focus:ring-1 focus:ring-[#DC2626]"
              />
              <button
                onClick={handleStatusUpdate}
                disabled={isUpdating || status === order.status}
                className="flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-60"
              >
                {isUpdating && <Loader2 size={14} className="animate-spin" />}
                Update Status
              </button>
            </div>
          </div>

          {/* Status History */}
          <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5">
            <h2 className="font-display text-xl text-[#F2F2F2] mb-4">History</h2>
            <div className="space-y-3">
              {order.statusHistory.slice().reverse().map((h) => (
                <div key={h.id} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#DC2626] mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm text-[#F2F2F2]">{h.status}</p>
                    {h.note && <p className="text-xs text-[#888899]">{h.note}</p>}
                    <p className="text-xs text-[#55555F]">{new Date(h.createdAt).toLocaleString("en-LK")}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-4">
            <h2 className="font-display text-lg text-[#F2F2F2] mb-3">Customer</h2>
            <p className="text-sm text-[#F2F2F2]">{order.user.name}</p>
            <p className="text-sm text-[#888899]">{order.user.email}</p>
            <p className="text-sm text-[#888899]">{order.user.whatsapp}</p>
          </div>

          {order.shippingAddress && (
            <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-4">
              <h2 className="font-display text-lg text-[#F2F2F2] mb-3">Shipping</h2>
              <p className="text-sm text-[#888899]">{order.shippingAddress.recipientName}</p>
              <p className="text-sm text-[#888899]">{order.shippingAddress.line1}</p>
              {order.shippingAddress.line2 && <p className="text-sm text-[#888899]">{order.shippingAddress.line2}</p>}
              <p className="text-sm text-[#888899]">{order.shippingAddress.city}, {order.shippingAddress.district}</p>
            </div>
          )}

          <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-4">
            <h2 className="font-display text-lg text-[#F2F2F2] mb-3">Payment</h2>
            <p className="text-sm text-[#888899] capitalize">{order.paymentMethod?.replace("_", " ")}</p>
            <p className="text-sm">
              <span className="text-[#888899]">Status: </span>
              <span className={order.paymentStatus === "paid" ? "text-green-400" : "text-yellow-400"}>
                {order.paymentStatus}
              </span>
            </p>
          </div>

          {order.customerNote && (
            <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-4">
              <h2 className="font-display text-lg text-[#F2F2F2] mb-2">Customer Note</h2>
              <p className="text-sm text-[#888899]">{order.customerNote}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
