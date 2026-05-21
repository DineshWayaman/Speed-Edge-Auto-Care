import type { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag, Users, DollarSign, AlertTriangle, Plus } from "lucide-react";
import { getDashboardStats } from "@/lib/server/services/admin.service";
import { StatsCard } from "@/components/admin/StatsCard";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import { formatLKR } from "@/lib/utils/currency";

export const metadata: Metadata = { title: "Dashboard" };

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-[#F2F2F2]">Dashboard</h1>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/products/new"
            className="flex items-center gap-1.5 text-sm bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={14} /> Add Product
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Revenue"
          value={formatLKR(stats.totalRevenueCents)}
          icon={DollarSign}
          accent
        />
        <StatsCard title="Today&apos;s Orders" value={stats.todayOrders} icon={ShoppingBag} />
        <StatsCard title="Pending Orders" value={stats.pendingOrders} icon={ShoppingBag} />
        <StatsCard title="New Customers (30d)" value={stats.newCustomers} icon={Users} />
      </div>

      {/* Low Stock Alert */}
      {stats.lowStockCount > 0 && (
        <div className="flex items-center gap-3 p-4 rounded-xl border border-yellow-400/20 bg-yellow-400/5">
          <AlertTriangle size={18} className="text-yellow-400 shrink-0" />
          <p className="text-sm text-yellow-400">
            {stats.lowStockCount} product{stats.lowStockCount > 1 ? "s are" : " is"} running low on stock.{" "}
            <Link href="/admin/products?filter=low-stock" className="underline">
              Review now
            </Link>
          </p>
        </div>
      )}

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl text-[#F2F2F2]">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-[#E8A000] hover:underline">
            View all
          </Link>
        </div>
        <div className="rounded-xl border border-[#1C1C21] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
                <th className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Order</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Customer</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Items</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Status</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1C21]">
              {stats.recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#111114] transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/admin/orders/${order.orderNumber}`} className="text-[#E8A000] hover:underline font-mono text-xs">
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-[#F2F2F2]">{order.user.name}</p>
                    <p className="text-xs text-[#888899]">{order.user.email}</p>
                  </td>
                  <td className="px-4 py-3 text-[#888899]">
                    {order.items.reduce((s, i) => s + i.quantity, 0)} items
                  </td>
                  <td className="px-4 py-3">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3 text-right text-[#888899] text-xs">
                    {new Date(order.createdAt).toLocaleDateString("en-LK")}
                  </td>
                </tr>
              ))}
              {stats.recentOrders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#888899]">No orders yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
