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

  const ic = "w-full rounded-lg px-3 py-2 text-sm text-gray-900 bg-gray-100 border border-gray-200 placeholder:text-gray-400 outline-none focus:ring-1 focus:ring-[#DC2626] focus:border-[#DC2626]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-gray-100 bg-white p-5 space-y-4 max-w-lg">
      <div className="space-y-1">
        <label className="text-xs font-medium text-gray-900">Full Name *</label>
        <input {...register("name")} className={ic} />
        {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
      </div>
      <div className="space-y-1">
        <label className="text-xs font-medium text-gray-900">Email</label>
        <input value={user.email} disabled className={`${ic} opacity-50 cursor-not-allowed`} />
        <p className="text-xs text-gray-400">Email cannot be changed.</p>
      </div>
      <div className="space-y-1">
        <label className="text-xs font-medium text-gray-900">WhatsApp *</label>
        <input {...register("whatsapp")} className={ic} placeholder="+94XXXXXXXXX" />
        {errors.whatsapp && <p className="text-xs text-red-400">{errors.whatsapp.message}</p>}
      </div>
      <div className="space-y-1">
        <label className="text-xs font-medium text-gray-900">Phone (optional)</label>
        <input {...register("phone")} className={ic} placeholder="0XX XXXXXXX" />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors disabled:opacity-60"
      >
        {loading && <Loader2 size={15} className="animate-spin" />}
        Save Changes
      </button>
    </form>
  );
}
