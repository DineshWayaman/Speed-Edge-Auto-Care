import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { AdminHeroSlideForm } from "@/components/admin/AdminHeroSlideForm";

export const metadata: Metadata = { title: "New Hero Slide" };

export default function NewHeroSlidePage() {
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/hero-slides" className="inline-flex items-center gap-1.5 text-xs text-[#888899] hover:text-[#F2F2F2] mb-3 transition-colors">
          <ChevronLeft size={12} /> Hero Slides
        </Link>
        <h1 className="font-display text-3xl text-[#F2F2F2]">New Slide</h1>
      </div>
      <AdminHeroSlideForm />
    </div>
  );
}
