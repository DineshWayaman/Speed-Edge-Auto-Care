import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s — Admin | Speed Edge" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) redirect("/login?callbackUrl=/admin/dashboard");
  if (!["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg-base)" }}>
        <p className="text-[#888899]">Access denied.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen" style={{ background: "var(--bg-base)" }}>
      <AdminSidebar />
      <div className="flex-1 overflow-auto">
        <main className="p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
