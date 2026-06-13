import type { Metadata } from "next";
import { db } from "@/lib/server/db";
import { listProducts } from "@/lib/server/services/product.service";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { FilterSidebar } from "@/components/shop/FilterSidebar";

export const metadata: Metadata = {
  title: "Shop — Auto Care Products",
  description:
    "Browse engine oils, spare parts, filters, and auto accessories at Speed Edge Auto Care. Genuine OEM products with islandwide delivery.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop Auto Care Products — Speed Edge Auto Care",
    description: "Engine oils, spare parts, filters and accessories. Genuine OEM products.",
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
      where: { isActive: true, parentId: null },
      orderBy: { sortOrder: "asc" },
      include: {
        children: {
          where: { isActive: true },
          orderBy: { sortOrder: "asc" },
          include: {
            children: {
              where: { isActive: true },
              orderBy: { sortOrder: "asc" },
            },
          },
        },
      },
    }),
  ]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Shop</h1>
          {params.search && (
            <p className="text-gray-500 mt-1 text-sm">
              {total} result{total !== 1 ? "s" : ""} for &ldquo;{params.search}&rdquo;
            </p>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-56 shrink-0">
            <FilterSidebar categories={categories} activeCategory={params.category} />
          </aside>

          <div className="flex-1">
            <ProductGrid products={products} total={total} pages={pages} currentPage={page} />
          </div>
        </div>
      </div>
    </div>
  );
}
