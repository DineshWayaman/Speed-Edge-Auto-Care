"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { changePasswordSchema, type ChangePasswordInput } from "@/lib/validations/user";

export function SecurityForm() {
  const [loading, setLoading] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = async (data: ChangePasswordInput) => {
    setLoading(true);
    try {
      const res = await fetch("/api/users/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(json.error || "Failed to change password");
        return;
      }
      toast.success("Password changed successfully");
      reset();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const ic = "w-full rounded-lg px-3 py-2 pr-10 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none focus:ring-1 focus:ring-[#E8A000] focus:border-[#E8A000]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4 max-w-lg">
      <h3 className="font-display text-lg text-[#F2F2F2]">Change Password</h3>

      <div className="space-y-1">
        <label className="text-xs font-medium text-[#F2F2F2]">Current Password *</label>
        <div className="relative">
          <input {...register("currentPassword")} type={showCurrent ? "text" : "password"} className={ic} />
          <button
            type="button"
            onClick={() => setShowCurrent((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555569] hover:text-[#888899]"
          >
            {showCurrent ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>
        {errors.currentPassword && <p className="text-xs text-red-400">{errors.currentPassword.message}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-[#F2F2F2]">New Password *</label>
        <div className="relative">
          <input {...register("newPassword")} type={showNew ? "text" : "password"} className={ic} />
          <button
            type="button"
            onClick={() => setShowNew((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555569] hover:text-[#888899]"
          >
            {showNew ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>
        {errors.newPassword && <p className="text-xs text-red-400">{errors.newPassword.message}</p>}
        <p className="text-xs text-[#555569]">Min. 8 characters, one uppercase letter, one number.</p>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-[#F2F2F2]">Confirm New Password *</label>
        <input {...register("confirmPassword")} type="password" className={ic} />
        {errors.confirmPassword && <p className="text-xs text-red-400">{errors.confirmPassword.message}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-5 py-2.5 rounded-lg transition-colors disabled:opacity-60"
      >
        {loading && <Loader2 size={15} className="animate-spin" />}
        Update Password
      </button>
    </form>
  );
}
