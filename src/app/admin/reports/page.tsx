import type { Metadata } from "next";
import { getSalesReport, getTopProducts } from "@/lib/server/services/admin.service";
import { formatLKR } from "@/lib/utils/currency";
import { SalesChart } from "@/components/admin/SalesChart";
import { db } from "@/lib/server/db";

export const metadata: Metadata = { title: "Reports" };

export default async function AdminReportsPage() {
  const [salesData, topProducts, inventoryStats] = await Promise.all([
    getSalesReport(30),
    getTopProducts(10),
    db.product.findMany({
      where: { status: "ACTIVE", trackInventory: true },
      select: { name: true, sku: true, stock: true, lowStockAlert: true },
      orderBy: { stock: "asc" },
      take: 15,
    }),
  ]);

  const totalRevenue = salesData.reduce((sum, d) => sum + d.totalCents, 0);
  const totalTopRevenue = topProducts.reduce((sum, p) => sum + (p._sum.totalCents ?? 0), 0);

  const salesChartData = salesData.map((d) => ({
    date: new Date(d.date).toLocaleDateString("en-LK", { month: "short", day: "numeric" }),
    revenue: d.totalCents / 100,
  }));

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-[#F2F2F2]">Reports</h1>

      {/* Sales Overview */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-[#F2F2F2]">Sales (Last 30 Days)</h2>
          <p className="text-sm text-[#888899]">
            Total: <span className="text-[#DC2626] font-semibold">{formatLKR(totalRevenue)}</span>
          </p>
        </div>
        {salesChartData.length > 0 ? (
          <SalesChart data={salesChartData} />
        ) : (
          <div className="h-48 flex items-center justify-center text-[#888899] text-sm">
            No paid orders in the last 30 days
          </div>
        )}
      </section>

      {/* Top Products */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1C1C21]">
          <h2 className="font-display text-xl text-[#F2F2F2]">Top Products by Revenue</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
                {["Product", "Units Sold", "Revenue", "% of Total"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1C21]">
              {topProducts.map((p) => {
                const revCents = p._sum.totalCents ?? 0;
                const pct = totalTopRevenue > 0 ? ((revCents / totalTopRevenue) * 100).toFixed(1) : "0";
                return (
                  <tr key={p.productId} className="hover:bg-[#0E0E10] transition-colors">
                    <td className="px-4 py-3 text-[#F2F2F2]">{p.productName}</td>
                    <td className="px-4 py-3 text-[#888899]">{p._sum.quantity ?? 0}</td>
                    <td className="px-4 py-3 text-[#F2F2F2]">{formatLKR(revCents)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 max-w-[80px] bg-[#2A2A30] rounded-full h-1.5">
                          <div
                            className="h-1.5 rounded-full bg-[#DC2626]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-[#888899]">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {topProducts.length === 0 && (
                <tr><td colSpan={4} className="px-4 py-8 text-center text-[#888899]">No order data yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Inventory Status */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1C1C21]">
          <h2 className="font-display text-xl text-[#F2F2F2]">Inventory Status</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
                {["Product", "SKU", "Stock", "Low Stock At", "Status"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1C21]">
              {inventoryStats.map((p) => {
                const isLow = p.stock <= p.lowStockAlert;
                const isOut = p.stock === 0;
                return (
                  <tr key={p.sku} className="hover:bg-[#0E0E10] transition-colors">
                    <td className="px-4 py-3 text-[#F2F2F2]">{p.name}</td>
                    <td className="px-4 py-3 text-[#888899] font-mono text-xs">{p.sku}</td>
                    <td className="px-4 py-3 text-[#F2F2F2] font-semibold">{p.stock}</td>
                    <td className="px-4 py-3 text-[#888899]">{p.lowStockAlert}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        isOut
                          ? "bg-red-400/10 text-red-400"
                          : isLow
                          ? "bg-yellow-400/10 text-yellow-400"
                          : "bg-green-400/10 text-green-400"
                      }`}>
                        {isOut ? "Out of Stock" : isLow ? "Low Stock" : "OK"}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {inventoryStats.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-[#888899]">No products tracked</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
