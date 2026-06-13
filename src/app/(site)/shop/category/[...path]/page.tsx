import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Grid2X2, Tag } from "lucide-react";
import { db } from "@/lib/server/db";
import { listProducts } from "@/lib/server/services/product.service";
import { ProductGrid } from "@/components/shop/ProductGrid";

interface Props {
  params: Promise<{ path: string[] }>;
  searchParams: Promise<{ page?: string }>;
}

// Resolve a slug → category name/id (for breadcrumb labels)
async function resolveSlugs(slugs: string[]) {
  const cats = await db.category.findMany({
    where: { slug: { in: slugs }, isActive: true },
    select: { slug: true, name: true },
  });
  const map = Object.fromEntries(cats.map((c) => [c.slug, c.name]));
  return slugs.map((s) => ({ slug: s, name: map[s] ?? s }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const slug = path[path.length - 1];
  const cat = await db.category.findUnique({ where: { slug }, select: { name: true, description: true } });
  if (!cat) return { title: "Category not found" };
  return {
    title: `${cat.name} — Speed Edge Auto Care`,
    description: cat.description ?? `Browse ${cat.name} products at Speed Edge Auto Care.`,
    alternates: { canonical: `/shop/category/${path.join("/")}` },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { path } = await params;
  const sp = await searchParams;
  const page = Number(sp.page) || 1;
  const slug = path[path.length - 1];

  // Load category with children for subcategory tiles
  const category = await db.category.findUnique({
    where: { slug, isActive: true },
    include: {
      children: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        include: {
          children: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
        },
      },
    },
  });
  if (!category) notFound();

  // Products (includes descendants)
  const { products, total, pages } = await listProducts({ categorySlug: slug, page, limit: 24 });

  // Breadcrumb segments
  const crumbs = await resolveSlugs(path);

  const hasChildren = category.children.length > 0;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Breadcrumbs */}
        <nav className="flex items-center flex-wrap gap-1.5 text-sm mb-6" aria-label="Breadcrumb">
          <Link href="/" className="text-gray-400 hover:text-[#DC2626] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
          <Link href="/shop" className="text-gray-400 hover:text-[#DC2626] transition-colors">Shop</Link>
          {crumbs.map((crumb, i) => (
            <span key={crumb.slug} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
              {i === crumbs.length - 1 ? (
                <span className="text-gray-700 font-semibold">{crumb.name}</span>
              ) : (
                <Link
                  href={`/shop/category/${path.slice(0, i + 1).join("/")}`}
                  className="text-gray-400 hover:text-[#DC2626] transition-colors"
                >
                  {crumb.name}
                </Link>
              )}
            </span>
          ))}
        </nav>

        {/* Category header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-1 h-8 bg-[#DC2626] rounded-full block flex-shrink-0" />
            <h1 className="text-3xl font-extrabold text-gray-900">{category.name}</h1>
          </div>
          {category.description && (
            <p className="text-gray-500 text-sm ml-4 max-w-2xl">{category.description}</p>
          )}
          <p className="text-xs text-gray-400 ml-4 mt-1">{total} product{total !== 1 ? "s" : ""}</p>
        </div>

        {/* Subcategory tiles — show when not at leaf */}
        {hasChildren && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Grid2X2 className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Browse by subcategory
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {category.children.map((child) => {
                const childPath = [...path, child.slug].join("/");
                return (
                  <Link
                    key={child.slug}
                    href={`/shop/category/${childPath}`}
                    className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 bg-white hover:border-red-200 hover:shadow-md hover:bg-red-50/30 transition-all duration-200 text-center"
                  >
                    <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center group-hover:bg-[#DC2626]/10 transition-colors">
                      <Tag className="w-4.5 h-4.5 text-[#DC2626]" />
                    </div>
                    <span className="text-xs font-semibold text-gray-700 group-hover:text-[#DC2626] transition-colors leading-snug">
                      {child.name}
                    </span>
                    {child.children.length > 0 && (
                      <span className="text-[10px] text-gray-400">{child.children.length} types</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Product grid */}
        {total > 0 && (
          <div>
            {hasChildren && (
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1 h-5 bg-[#DC2626]/30 rounded-full block" />
                <span className="text-sm font-semibold text-gray-600">All products in {category.name}</span>
              </div>
            )}
            <ProductGrid products={products} total={total} pages={pages} currentPage={page} />
          </div>
        )}

        {total === 0 && !hasChildren && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-4">
              <Tag className="w-7 h-7 text-gray-300" />
            </div>
            <p className="text-gray-500 font-medium mb-1">No products yet in {category.name}</p>
            <p className="text-gray-400 text-sm mb-4">Check back soon or browse other categories.</p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:underline"
            >
              Browse all products <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
