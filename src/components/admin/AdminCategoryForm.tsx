"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { z } from "zod";
import type { Category } from "@prisma/client";

const categoryFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
  parentId: z.string().optional().nullable(),
});

type CategoryFormInput = z.infer<typeof categoryFormSchema>;

interface AdminCategoryFormProps {
  category?: Category;
  parentCategories: { id: string; name: string }[];
}

export function AdminCategoryForm({ category, parentCategories }: AdminCategoryFormProps) {
  const router = useRouter();
  const isEdit = !!category;
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<CategoryFormInput>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: category
      ? {
          name: category.name,
          slug: category.slug,
          description: category.description ?? undefined,
          imageUrl: category.imageUrl ?? "",
          isActive: category.isActive,
          sortOrder: category.sortOrder,
          parentId: category.parentId ?? undefined,
        }
      : { isActive: true, sortOrder: 0 },
  });

  const onSubmit = async (data: CategoryFormInput) => {
    setIsLoading(true);
    try {
      const payload = {
        ...data,
        imageUrl: data.imageUrl || undefined,
        parentId: data.parentId || null,
      };
      const url = isEdit ? `/api/categories/${category.id}` : "/api/categories";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || "Failed to save category");
        return;
      }
      toast.success(isEdit ? "Category updated" : "Category created");
      router.push("/admin/categories");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const ic = "w-full rounded-lg px-3 py-2 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none focus:ring-1 focus:ring-[#E8A000] focus:border-[#E8A000]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Category Info</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2 space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Name *</label>
            <input {...register("name")} className={ic} placeholder="Engine Oils" />
            {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Slug (auto-generated if empty)</label>
            <input {...register("slug")} className={ic} placeholder="engine-oils" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Parent Category</label>
            <select {...register("parentId")} className={ic}>
              <option value="">None (top-level)</option>
              {parentCategories
                .filter((p) => p.id !== category?.id)
                .map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Sort Order</label>
            <input {...register("sortOrder", { valueAsNumber: true })} type="number" className={ic} />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Image URL</label>
            <input {...register("imageUrl")} className={ic} placeholder="https://..." />
            {errors.imageUrl && <p className="text-xs text-red-400">{errors.imageUrl.message}</p>}
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-[#F2F2F2]">Description</label>
          <textarea {...register("description")} rows={3} className={ic} placeholder="Optional description..." />
        </div>
        <label className="flex items-center gap-2 text-sm text-[#888899] cursor-pointer">
          <input {...register("isActive")} type="checkbox" className="accent-[#E8A000]" />
          Active (visible in storefront)
        </label>
      </section>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-6 py-2.5 rounded-lg transition-colors disabled:opacity-60"
        >
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          {isEdit ? "Save Changes" : "Create Category"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm text-[#888899] hover:text-[#F2F2F2] transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
