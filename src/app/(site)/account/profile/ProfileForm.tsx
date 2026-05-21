"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { updateProfileSchema, type UpdateProfileInput } from "@/lib/validations/user";

interface Props {
  user: { name: string; email: string; whatsapp: string; phone: string | null };
}

export function ProfileForm({ user }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: user.name,
      whatsapp: user.whatsapp,
      phone: user.phone ?? "",
    },
  });

  const onSubmit = async (data: UpdateProfileInput) => {
    setLoading(true);
    try {
      const res = await fetch("/api/users/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error?.whatsapp?.[0] || err.error || "Failed to update profile");
        return;
      }
      toast.success("Profile updated");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const ic = "w-full rounded-lg px-3 py-2 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none focus:ring-1 focus:ring-[#E8A000] focus:border-[#E8A000]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4 max-w-lg">
      <div className="space-y-1">
        <label className="text-xs font-medium text-[#F2F2F2]">Full Name *</label>
        <input {...register("name")} className={ic} />
        {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
      </div>
      <div className="space-y-1">
        <label className="text-xs font-medium text-[#F2F2F2]">Email</label>
        <input value={user.email} disabled className={`${ic} opacity-50 cursor-not-allowed`} />
        <p className="text-xs text-[#555569]">Email cannot be changed.</p>
      </div>
      <div className="space-y-1">
        <label className="text-xs font-medium text-[#F2F2F2]">WhatsApp *</label>
        <input {...register("whatsapp")} className={ic} placeholder="+94XXXXXXXXX" />
        {errors.whatsapp && <p className="text-xs text-red-400">{errors.whatsapp.message}</p>}
      </div>
      <div className="space-y-1">
        <label className="text-xs font-medium text-[#F2F2F2]">Phone (optional)</label>
        <input {...register("phone")} className={ic} placeholder="0XX XXXXXXX" />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-5 py-2.5 rounded-lg transition-colors disabled:opacity-60"
      >
        {loading && <Loader2 size={15} className="animate-spin" />}
        Save Changes
      </button>
    </form>
  );
}
