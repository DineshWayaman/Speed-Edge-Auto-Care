"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { Loader2, Upload, Trash2 } from "lucide-react";
import { productSchema, type ProductInput } from "@/lib/validations/product";
import type { Product, ProductImage } from "@prisma/client";

interface Category {
  id: string;
  name: string;
}

interface AdminProductFormProps {
  product?: Product & { images: ProductImage[] };
  categories: Category[];
}

export function AdminProductForm({ product, categories }: AdminProductFormProps) {
  const router = useRouter();
  const isEdit = !!product;
  const [isLoading, setIsLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [images, setImages] = useState<{ url: string; publicId: string; alt?: string }[]>(
    product?.images.map((i) => ({ url: i.url, publicId: i.publicId, alt: i.alt ?? undefined })) ?? []
  );

  const { register, handleSubmit, formState: { errors } } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: product
      ? {
          name: product.name,
          slug: product.slug,
          description: product.description,
          shortDesc: product.shortDesc ?? undefined,
          sku: product.sku,
          status: product.status,
          priceInCents: product.priceInCents,
          compareAtCents: product.compareAtCents ?? undefined,
          costInCents: product.costInCents ?? undefined,
          stock: product.stock,
          lowStockAlert: product.lowStockAlert,
          trackInventory: product.trackInventory,
          isFeatured: product.isFeatured,
          isNew: product.isNew,
          weight: product.weight ?? undefined,
          categoryId: product.categoryId,
          metaTitle: product.metaTitle ?? undefined,
          metaDesc: product.metaDesc ?? undefined,
          tags: [],
        }
      : { status: "DRAFT", stock: 0, lowStockAlert: 5, trackInventory: true, isFeatured: false, isNew: false, tags: [] },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) { toast.error("Upload failed"); return; }
      setImages((prev) => [...prev, { url: data.url, publicId: data.publicId }]);
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const onSubmit = async (data: ProductInput) => {
    setIsLoading(true);
    try {
      const payload = { ...data, images };
      const url = isEdit ? `/api/products/${product.id}` : "/api/products";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) { toast.error("Failed to save product"); return; }
      toast.success(isEdit ? "Product updated" : "Product created");
      router.push("/admin/products");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const ic = "w-full rounded-lg px-3 py-2 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none focus:ring-1 focus:ring-[#E8A000] focus:border-[#E8A000]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">
      {/* Basic Info */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Basic Info</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2 space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Product Name *</label>
            <input {...register("name")} className={ic} placeholder="Product name" />
            {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">SKU *</label>
            <input {...register("sku")} className={ic} placeholder="SEA-001" />
            {errors.sku && <p className="text-xs text-red-400">{errors.sku.message}</p>}
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Category *</label>
            <select {...register("categoryId")} className={ic}>
              <option value="">Select category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {errors.categoryId && <p className="text-xs text-red-400">{errors.categoryId.message}</p>}
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Status</label>
            <select {...register("status")} className={ic}>
              <option value="DRAFT">Draft</option>
              <option value="ACTIVE">Active</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Slug (auto-generated if empty)</label>
            <input {...register("slug")} className={ic} placeholder="auto-generated" />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-[#F2F2F2]">Short Description</label>
          <input {...register("shortDesc")} className={ic} placeholder="One-line summary (max 200 chars)" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-[#F2F2F2]">Full Description *</label>
          <textarea {...register("description")} rows={5} className={ic} placeholder="Full product description..." />
          {errors.description && <p className="text-xs text-red-400">{errors.description.message}</p>}
        </div>
      </section>

      {/* Pricing */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Pricing (LKR cents)</h2>
        <p className="text-xs text-[#888899]">Enter values in cents: Rs. 2500 = 250000</p>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Price (cents) *</label>
            <input {...register("priceInCents", { valueAsNumber: true })} type="number" className={ic} placeholder="250000" />
            {errors.priceInCents && <p className="text-xs text-red-400">{errors.priceInCents.message}</p>}
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Compare at (cents)</label>
            <input {...register("compareAtCents", { valueAsNumber: true })} type="number" className={ic} placeholder="300000" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Cost (cents, internal)</label>
            <input {...register("costInCents", { valueAsNumber: true })} type="number" className={ic} placeholder="150000" />
          </div>
        </div>
      </section>

      {/* Inventory */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Inventory</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Stock</label>
            <input {...register("stock", { valueAsNumber: true })} type="number" className={ic} />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Low stock alert</label>
            <input {...register("lowStockAlert", { valueAsNumber: true })} type="number" className={ic} />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Weight (kg)</label>
            <input {...register("weight", { valueAsNumber: true })} type="number" step="0.1" className={ic} />
          </div>
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-[#888899] cursor-pointer">
            <input {...register("trackInventory")} type="checkbox" className="accent-[#E8A000]" />
            Track inventory
          </label>
          <label className="flex items-center gap-2 text-sm text-[#888899] cursor-pointer">
            <input {...register("isFeatured")} type="checkbox" className="accent-[#E8A000]" />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm text-[#888899] cursor-pointer">
            <input {...register("isNew")} type="checkbox" className="accent-[#E8A000]" />
            New arrival
          </label>
        </div>
      </section>

      {/* Images */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Images</h2>
        <div className="flex flex-wrap gap-3">
          {images.map((img, i) => (
            <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden bg-[#1C1C21] group">
              <Image src={img.url} alt={img.alt ?? ""} fill className="object-cover" />
              <button
                type="button"
                onClick={async () => {
                  const img = images[i];
                  setImages((prev) => prev.filter((_, j) => j !== i));
                  await fetch("/api/admin/upload", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ publicId: img.publicId }),
                  });
                }}
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
              >
                <Trash2 size={16} className="text-red-400" />
              </button>
            </div>
          ))}
          <label className={`w-20 h-20 rounded-lg border-2 border-dashed border-[#2A2A30] flex items-center justify-center cursor-pointer hover:border-[#E8A000] transition-colors ${uploadingImage ? "opacity-50 cursor-not-allowed" : ""}`}>
            {uploadingImage ? <Loader2 size={20} className="text-[#888899] animate-spin" /> : <Upload size={20} className="text-[#888899]" />}
            <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploadingImage} className="hidden" />
          </label>
        </div>
      </section>

      {/* SEO */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">SEO (optional)</h2>
        <div className="space-y-1">
          <label className="text-xs font-medium text-[#F2F2F2]">Meta title (max 60 chars)</label>
          <input {...register("metaTitle")} className={ic} placeholder="SEO page title" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-[#F2F2F2]">Meta description (max 160 chars)</label>
          <textarea {...register("metaDesc")} rows={2} className={ic} placeholder="SEO meta description" />
        </div>
      </section>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-6 py-2.5 rounded-lg transition-colors disabled:opacity-60"
        >
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          {isEdit ? "Save Changes" : "Create Product"}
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
