"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface Props {
  customerId: string;
  isActive: boolean;
  role: string;
}

export function CustomerActionsClient({ customerId, isActive, role }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const toggle = async (patch: { isActive?: boolean; role?: string }) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/customers/${customerId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) { toast.error("Failed to update customer"); return; }
      toast.success("Customer updated");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap gap-3 pt-2 border-t border-[#2A2A30]">
      <button
        onClick={() => toggle({ isActive: !isActive })}
        disabled={loading}
        className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-medium transition-colors disabled:opacity-60 ${
          isActive
            ? "bg-red-400/10 text-red-400 hover:bg-red-400/20"
            : "bg-green-400/10 text-green-400 hover:bg-green-400/20"
        }`}
      >
        {loading && <Loader2 size={12} className="animate-spin" />}
        {isActive ? "Disable Account" : "Enable Account"}
      </button>
      {role === "CUSTOMER" && (
        <button
          onClick={() => toggle({ role: "ADMIN" })}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-medium bg-[#DC2626]/10 text-[#DC2626] hover:bg-[#DC2626]/20 transition-colors disabled:opacity-60"
        >
          {loading && <Loader2 size={12} className="animate-spin" />}
          Promote to Admin
        </button>
      )}
      {role === "ADMIN" && (
        <button
          onClick={() => toggle({ role: "CUSTOMER" })}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-medium bg-[#2A2A30] text-[#888899] hover:text-[#F2F2F2] transition-colors disabled:opacity-60"
        >
          {loading && <Loader2 size={12} className="animate-spin" />}
          Demote to Customer
        </button>
      )}
    </div>
  );
}
