import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/server/db";

export const metadata: Metadata = { title: "Customers" };

interface Props {
  searchParams: Promise<{ page?: string; search?: string }>;
}

export default async function AdminCustomersPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const limit = 25;

  const where = {
    role: "CUSTOMER" as const,
    ...(params.search && {
      OR: [
        { name: { contains: params.search, mode: "insensitive" as const } },
        { email: { contains: params.search, mode: "insensitive" as const } },
      ],
    }),
  };

  const [customers, total] = await Promise.all([
    db.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        whatsapp: true,
        isActive: true,
        createdAt: true,
        _count: { select: { orders: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    db.user.count({ where }),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-[#F2F2F2]">Customers ({total})</h1>

      <div className="rounded-xl border border-[#1C1C21] overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
              {["Name","Email","WhatsApp","Orders","Joined","Status"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C21]">
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-[#111114] transition-colors">
                <td className="px-4 py-3">
                  <Link href={`/admin/customers/${c.id}`} className="text-[#F2F2F2] hover:text-[#DC2626]">{c.name}</Link>
                </td>
                <td className="px-4 py-3 text-[#888899] text-xs">{c.email}</td>
                <td className="px-4 py-3 text-[#888899] text-xs">{c.whatsapp}</td>
                <td className="px-4 py-3 text-[#888899]">{c._count.orders}</td>
                <td className="px-4 py-3 text-[#888899] text-xs">{new Date(c.createdAt).toLocaleDateString("en-LK")}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${c.isActive ? "bg-green-400/10 text-green-400" : "bg-red-400/10 text-red-400"}`}>
                    {c.isActive ? "Active" : "Disabled"}
                  </span>
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-[#888899]">No customers yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
