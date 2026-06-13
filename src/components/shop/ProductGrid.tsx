import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "./ProductCard";

interface Product {
  id: string;
  name: string;
  slug: string;
  shortDesc?: string | null;
  priceInCents: number;
  compareAtCents?: number | null;
  stock: number;
  trackInventory: boolean;
  isNew: boolean;
  images: { url: string; alt?: string | null }[];
  category: { name: string; slug: string };
}

interface ProductGridProps {
  products: Product[];
  total: number;
  pages: number;
  currentPage: number;
}

export function ProductGrid({ products, total, pages, currentPage }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-gray-500 mb-2">No products found</p>
        <Link href="/shop" className="text-[#DC2626] hover:underline text-sm">
          Clear filters
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-gray-400 mb-4">{total} product{total !== 1 ? "s" : ""}</p>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {pages > 1 && (
        <nav className="flex items-center justify-center gap-2 mt-10" aria-label="Pagination">
          {currentPage > 1 && (
            <PaginationLink page={currentPage - 1}>
              <ChevronLeft size={16} />
            </PaginationLink>
          )}
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <PaginationLink key={p} page={p} active={p === currentPage}>
              {p}
            </PaginationLink>
          ))}
          {currentPage < pages && (
            <PaginationLink page={currentPage + 1}>
              <ChevronRight size={16} />
            </PaginationLink>
          )}
        </nav>
      )}
    </div>
  );
}

function PaginationLink({
  page,
  active,
  children,
}: {
  page: number;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={`?page=${page}`}
      className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm transition-colors ${
        active
          ? "bg-[#DC2626] text-white font-semibold"
          : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
      }`}
    >
      {children}
    </Link>
  );
}
