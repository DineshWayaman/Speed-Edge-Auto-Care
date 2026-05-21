import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export const metadata: Metadata = { title: "Settings" };

export default async function AdminSettingsPage() {
  const session = await auth();
  if (session?.user.role !== "SUPER_ADMIN") {
    redirect("/admin/dashboard");
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-[#F2F2F2]">Settings</h1>
      <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-8 text-center">
        <p className="text-[#888899]">Store settings coming soon.</p>
      </div>
    </div>
  );
}
