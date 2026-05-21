import type { OrderStatus } from "@prisma/client";

const STYLES: Record<OrderStatus, string> = {
  PENDING: "bg-yellow-400/10 text-yellow-400",
  PAYMENT_PENDING: "bg-orange-400/10 text-orange-400",
  PAID: "bg-blue-400/10 text-blue-400",
  PROCESSING: "bg-purple-400/10 text-purple-400",
  SHIPPED: "bg-indigo-400/10 text-indigo-400",
  DELIVERED: "bg-green-400/10 text-green-400",
  CANCELLED: "bg-red-400/10 text-red-400",
  REFUNDED: "bg-gray-400/10 text-gray-400",
};

const LABELS: Record<OrderStatus, string> = {
  PENDING: "Pending",
  PAYMENT_PENDING: "Awaiting Payment",
  PAID: "Paid",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${STYLES[status]}`}>
      {LABELS[status]}
    </span>
  );
}
