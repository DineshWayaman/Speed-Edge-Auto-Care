import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  robots: { index: false },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      {/* Logo */}
      <Link href="/" className="mb-8 flex items-center gap-3 group">
        <div className="relative w-10 h-10 rounded overflow-hidden border border-gray-200 group-hover:border-red-300 transition-colors">
          <Image
            src="/images/logo/logo.png"
            alt="Speed Edge Auto Care"
            fill
            sizes="40px"
            className="object-cover"
            priority
          />
        </div>
        <div>
          <div className="font-display text-lg leading-none text-gray-900 font-bold tracking-tight">SPEED EDGE</div>
          <div className="text-[10px] text-[#DC2626] font-semibold tracking-widest uppercase">Auto Care</div>
        </div>
      </Link>

      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
