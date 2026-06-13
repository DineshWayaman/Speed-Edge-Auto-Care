import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/server/db";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import { formatLKR } from "@/lib/utils/currency";
import type { OrderStatus } from "@prisma/client";

export const metadata: Metadata = { title: "Orders" };

const STATUSES: OrderStatus[] = ["PENDING","PAYMENT_PENDING","PAID","PROCESSING","SHIPPED","DELIVERED","CANCELLED","REFUNDED"];

interface Props {
  searchParams: Promise<{ page?: string; status?: string }>;
}

export default async function AdminOrdersPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const limit = 25;
  const where = params.status ? { status: params.status as OrderStatus } : {};

  const [orders, total] = await Promise.all([
    db.order.findMany({
      where,
      include: {
        user: { select: { name: true, email: true, whatsapp: true } },
        items: { select: { quantity: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    db.order.count({ where }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-[#F2F2F2]">Orders ({total})</h1>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        <Link
          href="/admin/orders"
          className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${!params.status ? "border-[#DC2626] bg-[#DC2626]/10 text-[#DC2626]" : "border-[#2A2A30] text-[#888899] hover:border-[#3A3A40]"}`}
        >
          All
        </Link>
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/orders?status=${s}`}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${params.status === s ? "border-[#DC2626] bg-[#DC2626]/10 text-[#DC2626]" : "border-[#2A2A30] text-[#888899] hover:border-[#3A3A40]"}`}
          >
            {s}
          </Link>
        ))}
      </div>

      <div className="rounded-xl border border-[#1C1C21] overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
              {["Order","Customer","WhatsApp","Items","Total","Status","Date"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C21]">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-[#111114] transition-colors">
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${o.orderNumber}`} className="text-[#DC2626] hover:underline font-mono text-xs">
                    {o.orderNumber}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <p className="text-[#F2F2F2]">{o.user.name}</p>
                  <p className="text-xs text-[#888899]">{o.user.email}</p>
                </td>
                <td className="px-4 py-3 text-[#888899] text-xs">{o.user.whatsapp}</td>
                <td className="px-4 py-3 text-[#888899]">{o.items.reduce((s, i) => s + i.quantity, 0)}</td>
                <td className="px-4 py-3 text-[#DC2626] font-semibold">{formatLKR(o.totalCents)}</td>
                <td className="px-4 py-3"><OrderStatusBadge status={o.status} /></td>
                <td className="px-4 py-3 text-[#888899] text-xs">{new Date(o.createdAt).toLocaleDateString("en-LK")}</td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#888899]">No orders found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
