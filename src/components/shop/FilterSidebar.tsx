"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface FilterSidebarProps {
  categories: Category[];
  activeCategory?: string;
}

export function FilterSidebar({ categories, activeCategory }: FilterSidebarProps) {
  const searchParams = useSearchParams();

  const buildUrl = (slug?: string) => {
    const p = new URLSearchParams(searchParams.toString());
    p.delete("page");
    if (slug) p.set("category", slug);
    else p.delete("category");
    const q = p.toString();
    return `/shop${q ? `?${q}` : ""}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-[#888899] mb-3">
          Categories
        </h2>
        <ul className="space-y-1">
          <li>
            <Link
              href={buildUrl()}
              className={`block text-sm px-3 py-2 rounded-lg transition-colors ${
                !activeCategory
                  ? "bg-[#E8A000]/10 text-[#E8A000] font-medium"
                  : "text-[#888899] hover:text-[#F2F2F2] hover:bg-[#1C1C21]"
              }`}
            >
              All products
            </Link>
          </li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                href={buildUrl(cat.slug)}
                className={`block text-sm px-3 py-2 rounded-lg transition-colors ${
                  activeCategory === cat.slug
                    ? "bg-[#E8A000]/10 text-[#E8A000] font-medium"
                    : "text-[#888899] hover:text-[#F2F2F2] hover:bg-[#1C1C21]"
                }`}
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
