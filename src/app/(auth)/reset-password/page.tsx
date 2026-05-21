import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Set New Password",
};

export default function ResetPasswordPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-[#F2F2F2] mb-1">Set new password</h1>
      <p className="text-[#888899] text-sm mb-8">Choose a strong password</p>
      <ResetPasswordForm />
    </>
  );
}
