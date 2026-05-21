import type { Metadata } from "next";
import { db } from "@/lib/server/db";
import { AdminCategoryForm } from "@/components/admin/AdminCategoryForm";

export const metadata: Metadata = { title: "New Category" };

export default async function NewCategoryPage() {
  const parentCategories = await db.category.findMany({
    where: { parentId: null },
    orderBy: { sortOrder: "asc" },
    select: { id: true, name: true },
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-[#F2F2F2]">New Category</h1>
      <AdminCategoryForm parentCategories={parentCategories} />
    </div>
  );
}
