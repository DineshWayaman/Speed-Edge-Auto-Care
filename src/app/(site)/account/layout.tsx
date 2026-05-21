import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { AccountNav } from "@/components/account/AccountNav";

export const metadata: Metadata = {
  robots: { index: false },
};

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session) redirect("/login?callbackUrl=/account");

  return (
    <div className="min-h-screen bg-[#060608]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6">
          <h1 className="font-display text-2xl text-[#F2F2F2]">My Account</h1>
          <p className="text-sm text-[#888899] mt-0.5">{session.user.email}</p>
        </div>
        <div className="flex gap-6 items-start">
          <AccountNav />
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
