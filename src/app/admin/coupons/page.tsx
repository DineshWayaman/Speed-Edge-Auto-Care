import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { db } from "@/lib/server/db";
import { formatLKR } from "@/lib/utils/currency";

export const metadata: Metadata = { title: "Coupons" };

export default async function AdminCouponsPage() {
  const coupons = await db.coupon.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-[#F2F2F2]">Coupons</h1>
        <Link
          href="/admin/coupons/new"
          className="flex items-center gap-1.5 text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={14} /> Add Coupon
        </Link>
      </div>

      <div className="rounded-xl border border-[#1C1C21] overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
              {["Code","Type","Value","Used","Expires","Status"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C21]">
            {coupons.map((c) => (
              <tr key={c.id} className="hover:bg-[#111114] transition-colors">
                <td className="px-4 py-3 text-[#DC2626] font-mono font-semibold">{c.code}</td>
                <td className="px-4 py-3 text-[#888899] capitalize">{c.type}</td>
                <td className="px-4 py-3 text-[#F2F2F2]">{c.type === "percent" ? `${c.value}%` : formatLKR(c.value)}</td>
                <td className="px-4 py-3 text-[#888899]">{c.usageCount}{c.maxUsage ? `/${c.maxUsage}` : ""}</td>
                <td className="px-4 py-3 text-[#888899] text-xs">{c.expiresAt ? new Date(c.expiresAt).toLocaleDateString("en-LK") : "Never"}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${c.isActive ? "bg-green-400/10 text-green-400" : "bg-red-400/10 text-red-400"}`}>
                    {c.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))}
            {coupons.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-[#888899]">No coupons yet. <Link href="/admin/coupons/new" className="text-[#DC2626] hover:underline">Add one</Link></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
