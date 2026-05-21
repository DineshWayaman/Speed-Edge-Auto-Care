import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";
import { formatLKR } from "@/lib/utils/currency";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import type { OrderStatus } from "@prisma/client";

export const metadata: Metadata = { title: "My Orders" };

interface Props {
  searchParams: Promise<{ page?: string }>;
}

export default async function AccountOrdersPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const session = await auth();
  const page = Math.max(1, Number(pageParam) || 1);
  const limit = 10;

  const [orders, total] = await Promise.all([
    db.order.findMany({
      where: { userId: session!.user.id },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        orderNumber: true,
        status: true,
        totalCents: true,
        paymentMethod: true,
        createdAt: true,
        items: { select: { quantity: true, productName: true } },
      },
    }),
    db.order.count({ where: { userId: session!.user.id } }),
  ]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl text-[#F2F2F2]">Order History</h2>

      {orders.length === 0 ? (
        <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-10 text-center">
          <p className="text-[#888899] mb-4">You haven&apos;t placed any orders yet.</p>
          <Link href="/shop" className="text-sm bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-5 py-2.5 rounded-lg transition-colors">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o.orderNumber} className="rounded-xl border border-[#1C1C21] bg-[#111114] p-4">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <Link href={`/orders/${o.orderNumber}`} className="font-mono text-[#E8A000] hover:underline font-medium">
                    {o.orderNumber}
                  </Link>
                  <p className="text-xs text-[#888899] mt-0.5">
                    {new Date(o.createdAt).toLocaleDateString("en-LK", { year: "numeric", month: "long", day: "numeric" })}
                    {" · "}
                    {o.paymentMethod?.replace("_", " ") ?? "—"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <OrderStatusBadge status={o.status as OrderStatus} />
                  <span className="text-[#F2F2F2] font-semibold">{formatLKR(o.totalCents)}</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[#2A2A30]">
                <p className="text-xs text-[#888899]">
                  {o.items.map((i) => `${i.productName} ×${i.quantity}`).join(", ")}
                </p>
              </div>
              <div className="mt-3 flex justify-end">
                <Link
                  href={`/orders/${o.orderNumber}`}
                  className="text-xs text-[#E8A000] hover:underline"
                >
                  View details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-[#888899]">
            Page {page} of {totalPages} · {total} orders
          </p>
          <div className="flex gap-2">
            {page > 1 && (
              <Link
                href={`/account/orders?page=${page - 1}`}
                className="text-xs px-3 py-1.5 rounded-lg border border-[#2A2A30] text-[#888899] hover:text-[#F2F2F2] transition-colors"
              >
                Previous
              </Link>
            )}
            {page < totalPages && (
              <Link
                href={`/account/orders?page=${page + 1}`}
                className="text-xs px-3 py-1.5 rounded-lg border border-[#2A2A30] text-[#888899] hover:text-[#F2F2F2] transition-colors"
              >
                Next
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
