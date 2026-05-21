import type { Metadata } from "next";
import { db } from "@/lib/server/db";
import { listProducts } from "@/lib/server/services/product.service";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { FilterSidebar } from "@/components/shop/FilterSidebar";

export const metadata: Metadata = {
  title: "Shop — Auto Care Products",
  description:
    "Browse our range of automobile products, accessories, and car care supplies at Speed Edge Auto Care.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop Auto Care Products — Speed Edge Auto Care",
    description: "Engine oils, accessories, car care supplies and more. Free shipping on orders over Rs. 5,000.",
    url: "/shop",
    type: "website",
  },
};

interface ShopPageProps {
  searchParams: Promise<{ category?: string; search?: string; page?: string }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const page = Number(params.page) || 1;

  const [{ products, total, pages }, categories] = await Promise.all([
    listProducts({
      categorySlug: params.category,
      search: params.search,
      page,
      limit: 24,
    }),
    db.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true, slug: true },
    }),
  ]);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="font-display text-4xl text-[#F2F2F2]">Shop</h1>
          {params.search && (
            <p className="text-[#888899] mt-1">
              {total} results for &ldquo;{params.search}&rdquo;
            </p>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-56 shrink-0">
            <FilterSidebar
              categories={categories}
              activeCategory={params.category}
            />
          </aside>

          <div className="flex-1">
            <ProductGrid products={products} total={total} pages={pages} currentPage={page} />
          </div>
        </div>
      </div>
    </div>
  );
}
