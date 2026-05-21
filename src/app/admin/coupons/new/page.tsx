import type { Metadata } from "next";
import { AdminCouponForm } from "@/components/admin/AdminCouponForm";

export const metadata: Metadata = { title: "New Coupon" };

export default function NewCouponPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-[#F2F2F2]">New Coupon</h1>
      <AdminCouponForm />
    </div>
  );
}
