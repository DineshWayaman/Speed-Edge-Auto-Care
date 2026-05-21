"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Package, MapPin, Shield, LayoutDashboard } from "lucide-react";

const NAV = [
  { href: "/account", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/account/orders", label: "Orders", icon: Package },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/account/profile", label: "Profile", icon: User },
  { href: "/account/security", label: "Security", icon: Shield },
];

export function AccountNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Sidebar (sm+) */}
      <aside className="hidden sm:block w-44 shrink-0">
        <nav className="space-y-0.5">
          {NAV.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                  active
                    ? "bg-[#E8A000]/10 text-[#E8A000] font-medium"
                    : "text-[#888899] hover:text-[#F2F2F2] hover:bg-white/5"
                }`}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Tab strip (mobile) */}
      <div className="sm:hidden mb-4 -mx-4 px-4 overflow-x-auto">
        <div className="flex gap-1 min-w-max pb-1">
          {NAV.map(({ href, label, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#E8A000]/10 text-[#E8A000] font-medium"
                    : "text-[#888899] hover:text-[#F2F2F2] hover:bg-white/5"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
