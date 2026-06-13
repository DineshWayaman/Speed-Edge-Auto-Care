import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { db } from "@/lib/server/db";
import { formatLKR } from "@/lib/utils/currency";

export const metadata: Metadata = { title: "Products" };

interface Props {
  searchParams: Promise<{ page?: string; search?: string; status?: string }>;
}

export default async function AdminProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const limit = 25;

  const where = {
    ...(params.search && {
      OR: [
        { name: { contains: params.search, mode: "insensitive" as const } },
        { sku: { contains: params.search, mode: "insensitive" as const } },
      ],
    }),
    ...(params.status && { status: params.status as never }),
  };

  const [products, total] = await Promise.all([
    db.product.findMany({
      where,
      include: { category: { select: { name: true } }, images: { take: 1, orderBy: { sortOrder: "asc" } } },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    db.product.count({ where }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-[#F2F2F2]">Products ({total})</h1>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-1.5 text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={14} /> Add Product
        </Link>
      </div>

      <div className="rounded-xl border border-[#1C1C21] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
              <th className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Product</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">SKU</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Category</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Price</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Stock</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Status</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C21]">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-[#111114] transition-colors">
                <td className="px-4 py-3">
                  <p className="text-[#F2F2F2] font-medium line-clamp-1">{p.name}</p>
                </td>
                <td className="px-4 py-3 text-[#888899] font-mono text-xs">{p.sku}</td>
                <td className="px-4 py-3 text-[#888899]">{p.category.name}</td>
                <td className="px-4 py-3 text-right text-[#DC2626]">{formatLKR(p.priceInCents)}</td>
                <td className="px-4 py-3 text-right">
                  <span className={p.stock <= p.lowStockAlert ? "text-yellow-400 font-semibold" : "text-[#888899]"}>
                    {p.stock}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    p.status === "ACTIVE" ? "bg-green-400/10 text-green-400" :
                    p.status === "ARCHIVED" ? "bg-red-400/10 text-red-400" :
                    "bg-yellow-400/10 text-yellow-400"
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/products/${p.id}`} className="text-xs text-[#DC2626] hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#888899]">
                  No products yet.{" "}
                  <Link href="/admin/products/new" className="text-[#DC2626] hover:underline">Add one</Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
