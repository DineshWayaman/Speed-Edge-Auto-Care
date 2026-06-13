"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { z } from "zod";

const couponFormSchema = z.object({
  code: z.string().min(2, "Code must be at least 2 characters").max(32),
  type: z.enum(["percent", "fixed"]),
  value: z.number().int().positive("Must be positive"),
  minOrderCents: z.number().int().nonnegative().optional(),
  maxUsage: z.number().int().positive().optional(),
  isActive: z.boolean().optional(),
  expiresAt: z.string().optional(),
});

type CouponFormInput = z.infer<typeof couponFormSchema>;

export function AdminCouponForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<CouponFormInput>({
    resolver: zodResolver(couponFormSchema),
    defaultValues: { type: "percent", isActive: true },
  });

  const watchType = watch("type");

  const onSubmit = async (data: CouponFormInput) => {
    setIsLoading(true);
    try {
      const payload = {
        ...data,
        code: data.code.toUpperCase(),
        minOrderCents: data.minOrderCents ?? null,
        maxUsage: data.maxUsage ?? null,
        expiresAt: data.expiresAt ? new Date(data.expiresAt).toISOString() : null,
      };
      const res = await fetch("/api/admin/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || "Failed to create coupon");
        return;
      }
      toast.success("Coupon created");
      router.push("/admin/coupons");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const ic = "w-full rounded-lg px-3 py-2 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none focus:ring-1 focus:ring-[#DC2626] focus:border-[#DC2626]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
        <h2 className="font-display text-xl text-[#F2F2F2]">Coupon Details</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Coupon Code *</label>
            <input
              {...register("code")}
              className={`${ic} uppercase`}
              placeholder="SAVE20"
              style={{ textTransform: "uppercase" }}
            />
            {errors.code && <p className="text-xs text-red-400">{errors.code.message}</p>}
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Discount Type *</label>
            <select {...register("type")} className={ic}>
              <option value="percent">Percentage (%)</option>
              <option value="fixed">Fixed Amount (LKR)</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">
              {watchType === "percent" ? "Discount (%)" : "Discount (cents)"} *
            </label>
            <input
              {...register("value", { valueAsNumber: true })}
              type="number"
              className={ic}
              placeholder={watchType === "percent" ? "20" : "50000"}
            />
            {watchType === "percent" && (
              <p className="text-xs text-[#555569]">Enter percentage (e.g. 20 for 20% off)</p>
            )}
            {watchType === "fixed" && (
              <p className="text-xs text-[#555569]">Enter cents (e.g. 50000 = Rs. 500)</p>
            )}
            {errors.value && <p className="text-xs text-red-400">{errors.value.message}</p>}
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Min. Order (cents)</label>
            <input
              {...register("minOrderCents", { valueAsNumber: true })}
              type="number"
              className={ic}
              placeholder="500000 = Rs. 5000"
            />
            <p className="text-xs text-[#555569]">Leave empty for no minimum</p>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Max Usage</label>
            <input
              {...register("maxUsage", { valueAsNumber: true })}
              type="number"
              className={ic}
              placeholder="100"
            />
            <p className="text-xs text-[#555569]">Leave empty for unlimited</p>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#F2F2F2]">Expires At</label>
            <input {...register("expiresAt")} type="datetime-local" className={ic} />
            <p className="text-xs text-[#555569]">Leave empty for no expiry</p>
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-[#888899] cursor-pointer">
          <input {...register("isActive")} type="checkbox" className="accent-[#DC2626]" />
          Active (usable at checkout)
        </label>
      </section>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-6 py-2.5 rounded-lg transition-colors disabled:opacity-60"
        >
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          Create Coupon
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm text-[#888899] hover:text-[#F2F2F2] transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
