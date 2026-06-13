import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { db } from "@/lib/server/db";

export const metadata: Metadata = { title: "Categories" };

export default async function AdminCategoriesPage() {
  const categories = await db.category.findMany({
    where: { parentId: null },
    include: {
      children: true,
      _count: { select: { products: true } },
    },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-[#F2F2F2]">Categories</h1>
        <Link
          href="/admin/categories/new"
          className="flex items-center gap-1.5 text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={14} /> Add Category
        </Link>
      </div>

      <div className="rounded-xl border border-[#1C1C21] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
              {["Name","Slug","Products","Status","Actions"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C21]">
            {categories.map((cat) => (
              <tr key={cat.id} className="hover:bg-[#111114] transition-colors">
                <td className="px-4 py-3 text-[#F2F2F2] font-medium">{cat.name}</td>
                <td className="px-4 py-3 text-[#888899] font-mono text-xs">{cat.slug}</td>
                <td className="px-4 py-3 text-[#888899]">{cat._count.products}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${cat.isActive ? "bg-green-400/10 text-green-400" : "bg-red-400/10 text-red-400"}`}>
                    {cat.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/categories/${cat.id}`} className="text-xs text-[#DC2626] hover:underline">Edit</Link>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#888899]">No categories yet. <Link href="/admin/categories/new" className="text-[#DC2626] hover:underline">Add one</Link></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
