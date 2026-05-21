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
        <p className="text-[#888899] mb-2">No products found</p>
        <Link href="/shop" className="text-[#E8A000] hover:underline text-sm">
          Clear filters
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-[#888899] mb-4">{total} products</p>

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
          ? "bg-[#E8A000] text-black font-semibold"
          : "text-[#888899] hover:text-[#F2F2F2] hover:bg-[#1C1C21]"
      }`}
    >
      {children}
    </Link>
  );
}
