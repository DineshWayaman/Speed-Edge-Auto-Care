"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { Loader2, Upload, Trash2 } from "lucide-react";
import { z } from "zod";
import type { HeroSlide } from "@prisma/client";

const slideSchema = z.object({
  eyebrow: z.string(),
  headlineLine1: z.string().min(1, "Required"),
  headlineLine2: z.string(),
  headlineLine3: z.string(),
  highlightLine: z.number().int().min(0).max(2),
  subtitle: z.string(),
  primaryBtnText: z.string().min(1, "Required"),
  primaryBtnHref: z.string().min(1, "Required"),
  secondaryBtnText: z.string().optional(),
  secondaryBtnHref: z.string().optional(),
  imageAlt: z.string(),
  trust: z.string(),
  stat: z.string(),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
});

type SlideInput = z.infer<typeof slideSchema>;

interface AdminHeroSlideFormProps {
  slide?: HeroSlide;
}

export function AdminHeroSlideForm({ slide }: AdminHeroSlideFormProps) {
  const router = useRouter();
  const isEdit = !!slide;
  const [isLoading, setIsLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [image, setImage] = useState<{ url: string; publicId: string } | null>(
    slide?.imageUrl && slide?.imagePublicId
      ? { url: slide.imageUrl, publicId: slide.imagePublicId }
      : null
  );

  const { register, handleSubmit, formState: { errors } } = useForm<SlideInput>({
    resolver: zodResolver(slideSchema),
    defaultValues: slide
      ? {
          eyebrow: slide.eyebrow,
          headlineLine1: slide.headlineLine1,
          headlineLine2: slide.headlineLine2,
          headlineLine3: slide.headlineLine3,
          highlightLine: slide.highlightLine,
          subtitle: slide.subtitle,
          primaryBtnText: slide.primaryBtnText,
          primaryBtnHref: slide.primaryBtnHref,
          secondaryBtnText: slide.secondaryBtnText ?? undefined,
          secondaryBtnHref: slide.secondaryBtnHref ?? undefined,
          imageAlt: slide.imageAlt,
          trust: slide.trust,
          stat: slide.stat,
          sortOrder: slide.sortOrder,
          isActive: slide.isActive,
        }
      : {
          eyebrow: "",
          headlineLine1: "",
          headlineLine2: "",
          headlineLine3: "",
          highlightLine: 1,
          subtitle: "",
          primaryBtnText: "",
          primaryBtnHref: "",
          imageAlt: "",
          trust: "",
          stat: "",
          sortOrder: 0,
          isActive: true,
        },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload?folder=hero", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) { toast.error("Upload failed"); return; }
      setImage({ url: data.url, publicId: data.publicId });
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleImageRemove = async () => {
    if (!image) return;
    try {
      await fetch(`/api/admin/upload?folder=hero`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ publicId: image.publicId }),
      });
    } catch { /* silent */ }
    setImage(null);
  };

  const onSubmit = async (data: SlideInput) => {
    setIsLoading(true);
    try {
      const payload = {
        ...data,
        imageUrl: image?.url ?? null,
        imagePublicId: image?.publicId ?? null,
      };
      const url = isEdit ? `/api/admin/hero-slides/${slide.id}` : "/api/admin/hero-slides";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) { toast.error("Failed to save slide"); return; }
      toast.success(isEdit ? "Slide updated" : "Slide created");
      router.push("/admin/hero-slides");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const ic = "w-full rounded-lg px-3 py-2 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none focus:ring-1 focus:ring-[#DC2626] focus:border-[#DC2626]";
  const lbl = "text-xs font-medium text-[#F2F2F2]";
  const errCls = "text-xs text-red-400";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">

      {/* Headline */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Headline</h2>
        <p className="text-xs text-[#888899]">Split into up to 3 lines. Choose which line is highlighted in red.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className={lbl}>Line 1 *</label>
            <input {...register("headlineLine1")} className={ic} placeholder="e.g. Sri Lanka's #1" />
            {errors.headlineLine1 && <p className={errCls}>{errors.headlineLine1.message}</p>}
          </div>
          <div className="space-y-1">
            <label className={lbl}>Line 2</label>
            <input {...register("headlineLine2")} className={ic} placeholder="e.g. Auto Care" />
          </div>
          <div className="space-y-1">
            <label className={lbl}>Line 3</label>
            <input {...register("headlineLine3")} className={ic} placeholder="e.g. Platform" />
          </div>
          <div className="space-y-1">
            <label className={lbl}>Highlighted line</label>
            <select {...register("highlightLine", { valueAsNumber: true })} className={ic}>
              <option value={0}>Line 1</option>
              <option value={1}>Line 2</option>
              <option value={2}>Line 3</option>
            </select>
          </div>
        </div>
      </section>

      {/* Text content */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Text Content</h2>
        <div className="space-y-1">
          <label className={lbl}>Eyebrow badge</label>
          <input {...register("eyebrow")} className={ic} placeholder="e.g. Summer Sale — Up to 30% Off" />
        </div>
        <div className="space-y-1">
          <label className={lbl}>Subtitle</label>
          <textarea {...register("subtitle")} rows={3} className={ic} placeholder="Supporting description shown below the headline." />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className={lbl}>Trust signal</label>
            <input {...register("trust")} className={ic} placeholder="e.g. 500+ Happy Customers" />
          </div>
          <div className="space-y-1">
            <label className={lbl}>Stat</label>
            <input {...register("stat")} className={ic} placeholder="e.g. 10+ Years Experience" />
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Buttons</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className={lbl}>Primary button text *</label>
            <input {...register("primaryBtnText")} className={ic} placeholder="e.g. Shop Now" />
            {errors.primaryBtnText && <p className={errCls}>{errors.primaryBtnText.message}</p>}
          </div>
          <div className="space-y-1">
            <label className={lbl}>Primary button link *</label>
            <input {...register("primaryBtnHref")} className={ic} placeholder="e.g. /shop" />
            {errors.primaryBtnHref && <p className={errCls}>{errors.primaryBtnHref.message}</p>}
          </div>
          <div className="space-y-1">
            <label className={lbl}>Secondary button text</label>
            <input {...register("secondaryBtnText")} className={ic} placeholder="e.g. Book a Service" />
          </div>
          <div className="space-y-1">
            <label className={lbl}>Secondary button link</label>
            <input {...register("secondaryBtnHref")} className={ic} placeholder="e.g. #contact" />
          </div>
        </div>
      </section>

      {/* Image */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Slide Image</h2>
        <p className="text-xs text-[#888899]">Shown on the right side on desktop. Recommended: 600×600px, square crop.</p>

        {image ? (
          <div className="relative w-40 h-40 rounded-xl overflow-hidden border border-[#2A2A30] group">
            <Image src={image.url} alt="Slide preview" fill className="object-cover" />
            <button
              type="button"
              onClick={handleImageRemove}
              className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={20} className="text-red-400" />
            </button>
          </div>
        ) : (
          <label className="flex flex-col items-center gap-2 w-40 h-40 rounded-xl border-2 border-dashed border-[#2A2A30] hover:border-[#DC2626] cursor-pointer transition-colors justify-center text-[#888899] hover:text-[#DC2626]">
            {uploadingImage ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <>
                <Upload size={20} />
                <span className="text-xs">Upload image</span>
              </>
            )}
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploadingImage} />
          </label>
        )}

        <div className="space-y-1">
          <label className={lbl}>Image alt text</label>
          <input {...register("imageAlt")} className={ic} placeholder="Describe the image for screen readers" />
        </div>
      </section>

      {/* Settings */}
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Settings</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className={lbl}>Sort order (lower = first)</label>
            <input type="number" {...register("sortOrder", { valueAsNumber: true })} className={ic} />
          </div>
          <div className="flex items-center gap-3 pt-5">
            <input type="checkbox" id="isActive" {...register("isActive")} className="w-4 h-4 accent-[#DC2626]" />
            <label htmlFor="isActive" className={lbl}>Active (visible on homepage)</label>
          </div>
        </div>
      </section>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-colors disabled:opacity-60"
        >
          {isLoading && <Loader2 size={14} className="animate-spin" />}
          {isEdit ? "Save Changes" : "Create Slide"}
        </button>
        <a href="/admin/hero-slides" className="flex items-center text-sm text-[#888899] hover:text-[#F2F2F2] px-4 py-2.5 rounded-lg hover:bg-[#1C1C21] transition-colors">
          Cancel
        </a>
      </div>
    </form>
  );
}
