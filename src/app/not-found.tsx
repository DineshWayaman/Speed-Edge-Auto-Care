import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#060608] flex items-center justify-center px-4">
      <div className="text-center space-y-4 max-w-md">
        <p className="font-display text-7xl text-[#E8A000]">404</p>
        <h1 className="font-display text-2xl text-[#F2F2F2]">Page Not Found</h1>
        <p className="text-[#888899]">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/shop"
            className="bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
          >
            Browse Shop
          </Link>
          <Link href="/" className="text-sm text-[#888899] hover:text-[#F2F2F2] transition-colors">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
