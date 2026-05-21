import type { Metadata } from "next";
import { db } from "@/lib/server/db";
import { AdminProductForm } from "@/components/admin/AdminProductForm";

export const metadata: Metadata = { title: "New Product" };

export default async function NewProductPage() {
  const categories = await db.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    select: { id: true, name: true },
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-[#F2F2F2]">New Product</h1>
      <AdminProductForm categories={categories} />
    </div>
  );
}
