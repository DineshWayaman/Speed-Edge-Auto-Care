import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/server/db";
import { AdminCategoryForm } from "@/components/admin/AdminCategoryForm";

export const metadata: Metadata = { title: "Edit Category" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditCategoryPage({ params }: Props) {
  const { id } = await params;

  const [category, parentCategories] = await Promise.all([
    db.category.findUnique({ where: { id } }),
    db.category.findMany({
      where: { parentId: null },
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  if (!category) notFound();

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-[#F2F2F2]">Edit Category</h1>
      <AdminCategoryForm category={category} parentCategories={parentCategories} />
    </div>
  );
}
