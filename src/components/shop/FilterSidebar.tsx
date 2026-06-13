"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";

interface GrandChild {
  id: string;
  name: string;
  slug: string;
}

interface Child {
  id: string;
  name: string;
  slug: string;
  children: GrandChild[];
}

interface RootCategory {
  id: string;
  name: string;
  slug: string;
  children: Child[];
}

interface FilterSidebarProps {
  categories: RootCategory[];
  activeCategory?: string;
}

export function FilterSidebar({ categories, activeCategory }: FilterSidebarProps) {
  const pathname = usePathname();

  // Auto-expand categories that contain the active slug
  const defaultOpen = new Set<string>();
  for (const root of categories) {
    const inRoot = root.slug === activeCategory ||
      root.children.some(
        (c) => c.slug === activeCategory || c.children.some((g) => g.slug === activeCategory)
      );
    if (inRoot) {
      defaultOpen.add(root.slug);
      for (const child of root.children) {
        const inChild = child.slug === activeCategory || child.children.some((g) => g.slug === activeCategory);
        if (inChild) defaultOpen.add(child.slug);
      }
    }
  }

  const [open, setOpen] = useState<Set<string>>(defaultOpen);

  const toggle = (slug: string) => {
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(slug) ? next.delete(slug) : next.add(slug);
      return next;
    });
  };

  const catLink = (slug: string) => `/shop?category=${slug}`;

  const isActive = (slug: string) => activeCategory === slug;
  const isOnCategoryPage = pathname.startsWith("/shop/category");

  return (
    <div className="space-y-1">
      <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 px-1 mb-3">
        Categories
      </p>

      {/* All Products link */}
      <Link
        href="/shop"
        className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg transition-colors ${
          !activeCategory && !isOnCategoryPage
            ? "bg-red-50 text-[#DC2626] font-semibold"
            : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
        }`}
      >
        All Products
      </Link>

      {/* Hierarchical category tree */}
      {categories.map((root) => {
        const rootActive = isActive(root.slug);
        const rootOpen = open.has(root.slug);
        const hasChildren = root.children.length > 0;

        return (
          <div key={root.slug}>
            {/* Root level */}
            <div className="flex items-center">
              <Link
                href={catLink(root.slug)}
                className={`flex-1 flex items-center text-sm px-3 py-2 rounded-lg transition-colors ${
                  rootActive
                    ? "bg-red-50 text-[#DC2626] font-semibold"
                    : "text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium"
                }`}
              >
                {root.name}
              </Link>
              {hasChildren && (
                <button
                  onClick={() => toggle(root.slug)}
                  className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors rounded"
                  aria-label={rootOpen ? `Collapse ${root.name}` : `Expand ${root.name}`}
                >
                  {rootOpen ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>

            {/* Child level */}
            {hasChildren && rootOpen && (
              <div className="ml-3 border-l border-gray-100 pl-3 mt-0.5 space-y-0.5">
                {root.children.map((child) => {
                  const childActive = isActive(child.slug);
                  const childOpen = open.has(child.slug);
                  const hasGrandchildren = child.children.length > 0;

                  return (
                    <div key={child.slug}>
                      <div className="flex items-center">
                        <Link
                          href={catLink(child.slug)}
                          className={`flex-1 flex items-center text-sm px-2 py-1.5 rounded-lg transition-colors ${
                            childActive
                              ? "bg-red-50 text-[#DC2626] font-semibold"
                              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                          }`}
                        >
                          {child.name}
                        </Link>
                        {hasGrandchildren && (
                          <button
                            onClick={() => toggle(child.slug)}
                            className="p-1 text-gray-400 hover:text-gray-600 transition-colors rounded"
                            aria-label={childOpen ? `Collapse ${child.name}` : `Expand ${child.name}`}
                          >
                            {childOpen ? (
                              <ChevronDown className="w-3 h-3" />
                            ) : (
                              <ChevronRight className="w-3 h-3" />
                            )}
                          </button>
                        )}
                      </div>

                      {/* Grandchild level */}
                      {hasGrandchildren && childOpen && (
                        <div className="ml-3 border-l border-gray-100 pl-3 mt-0.5 space-y-0.5">
                          {child.children.map((gc) => (
                            <Link
                              key={gc.slug}
                              href={catLink(gc.slug)}
                              className={`block text-xs px-2 py-1.5 rounded-lg transition-colors ${
                                isActive(gc.slug)
                                  ? "bg-red-50 text-[#DC2626] font-semibold"
                                  : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                              }`}
                            >
                              {gc.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
