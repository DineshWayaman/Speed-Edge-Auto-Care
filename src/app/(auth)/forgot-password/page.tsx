import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-[#F2F2F2] mb-1">Reset password</h1>
      <p className="text-[#888899] text-sm mb-8">
        Enter your email and we&apos;ll send a reset link
      </p>
      <ForgotPasswordForm />
    </>
  );
}
