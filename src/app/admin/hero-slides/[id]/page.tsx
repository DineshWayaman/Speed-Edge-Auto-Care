import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { db } from "@/lib/server/db";
import { AdminHeroSlideForm } from "@/components/admin/AdminHeroSlideForm";

export const metadata: Metadata = { title: "Edit Hero Slide" };

export default async function EditHeroSlidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const slide = await db.heroSlide.findUnique({ where: { id } });
  if (!slide) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/hero-slides" className="inline-flex items-center gap-1.5 text-xs text-[#888899] hover:text-[#F2F2F2] mb-3 transition-colors">
          <ChevronLeft size={12} /> Hero Slides
        </Link>
        <h1 className="font-display text-3xl text-[#F2F2F2]">Edit Slide</h1>
      </div>
      <AdminHeroSlideForm slide={slide} />
    </div>
  );
}
