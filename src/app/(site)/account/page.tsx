import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";
import { formatLKR } from "@/lib/utils/currency";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import type { OrderStatus } from "@prisma/client";

export const metadata: Metadata = { title: "My Account" };

export default async function AccountOverviewPage() {
  const session = await auth();

  const [orders, addressCount] = await Promise.all([
    db.order.findMany({
      where: { userId: session!.user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        orderNumber: true,
        status: true,
        totalCents: true,
        createdAt: true,
        items: { select: { quantity: true } },
      },
    }),
    db.address.count({ where: { userId: session!.user.id } }),
  ]);

  const totalSpent = orders.reduce((sum, o) => sum + o.totalCents, 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { label: "Orders", value: orders.length > 4 ? `${orders.length}+` : orders.length.toString() },
          { label: "Total Spent", value: formatLKR(totalSpent) },
          { label: "Saved Addresses", value: addressCount.toString() },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-gray-100 bg-white p-4">
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className="text-xl font-semibold text-gray-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <section className="rounded-xl border border-gray-100 bg-white overflow-hidden">
        <div className="px-4 py-3.5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-display text-lg text-gray-900">Recent Orders</h2>
          <Link href="/account/orders" className="text-xs text-[#DC2626] hover:underline">View all</Link>
        </div>
        {orders.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <p className="text-gray-500 text-sm mb-3">You have no orders yet.</p>
            <Link href="/shop" className="text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-4 py-2 rounded-lg transition-colors">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {orders.map((o) => (
              <div key={o.orderNumber} className="px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <Link href={`/orders/${o.orderNumber}`} className="text-sm font-mono text-[#DC2626] hover:underline">
                    {o.orderNumber}
                  </Link>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {o.items.reduce((s, i) => s + i.quantity, 0)} items · {new Date(o.createdAt).toLocaleDateString("en-LK")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <OrderStatusBadge status={o.status as OrderStatus} />
                  <span className="text-sm text-gray-900 font-medium">{formatLKR(o.totalCents)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quick links */}
      <div className="grid sm:grid-cols-2 gap-3">
        {[
          { href: "/account/profile", label: "Edit Profile", desc: "Update your name, phone & WhatsApp" },
          { href: "/account/addresses", label: "Manage Addresses", desc: "Add or edit delivery addresses" },
          { href: "/account/security", label: "Change Password", desc: "Keep your account secure" },
          { href: "/shop", label: "Browse Shop", desc: "Explore our auto care products" },
        ].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-xl border border-gray-100 bg-white hover:border-red-200 hover:bg-red-50/50 p-4 transition-colors group"
          >
            <p className="text-sm font-medium text-gray-900 group-hover:text-[#DC2626] transition-colors">{l.label}</p>
            <p className="text-xs text-gray-500 mt-0.5">{l.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
