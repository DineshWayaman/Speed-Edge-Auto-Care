import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  robots: { index: false },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12" style={{ background: "var(--bg-base)" }}>
      <Link href="/" className="mb-8 block">
        <Image
          src="/images/logo/logo-white.png"
          alt="Speed Edge Auto Care"
          width={160}
          height={48}
          className="object-contain"
          priority
        />
      </Link>
      <div className="w-full max-w-md">
        <div className="rounded-xl border p-8" style={{ background: "#111114", borderColor: "#1C1C21" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
