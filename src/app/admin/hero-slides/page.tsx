import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import { db } from "@/lib/server/db";

export const metadata: Metadata = { title: "Hero Slides" };

export default async function AdminHeroSlidesPage() {
  const slides = await db.heroSlide.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-[#F2F2F2]">Hero Slides</h1>
          <p className="text-sm text-[#888899] mt-1">Manage the homepage hero carousel content.</p>
        </div>
        <Link
          href="/admin/hero-slides/new"
          className="flex items-center gap-1.5 text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={14} /> Add Slide
        </Link>
      </div>

      <div className="rounded-xl border border-[#1C1C21] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
              {["Image", "Headline", "Eyebrow", "Order", "Status", "Actions"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C21]">
            {slides.map((slide) => (
              <tr key={slide.id} className="hover:bg-[#111114] transition-colors">
                <td className="px-4 py-3">
                  {slide.imageUrl ? (
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-[#2A2A30] flex-shrink-0">
                      <Image src={slide.imageUrl} alt={slide.imageAlt || slide.headlineLine1} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-lg bg-[#1C1C21] border border-[#2A2A30] flex items-center justify-center text-[#55555F] text-xs">
                      No img
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  <p className="text-[#F2F2F2] font-medium leading-tight">{slide.headlineLine1}</p>
                  {slide.headlineLine2 && <p className="text-[#888899] text-xs">{slide.headlineLine2}</p>}
                  {slide.headlineLine3 && <p className="text-[#888899] text-xs">{slide.headlineLine3}</p>}
                </td>
                <td className="px-4 py-3 text-[#888899] max-w-[200px] truncate">{slide.eyebrow || <span className="italic text-[#55555F]">—</span>}</td>
                <td className="px-4 py-3 text-[#888899] font-mono text-xs">{slide.sortOrder}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${slide.isActive ? "bg-green-400/10 text-green-400" : "bg-red-400/10 text-red-400"}`}>
                    {slide.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/hero-slides/${slide.id}`} className="text-xs text-[#DC2626] hover:underline">Edit</Link>
                </td>
              </tr>
            ))}
            {slides.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[#888899]">
                  No slides yet.{" "}
                  <Link href="/admin/hero-slides/new" className="text-[#DC2626] hover:underline">Add the first one</Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
