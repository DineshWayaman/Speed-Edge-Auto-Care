import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Set New Password",
};

export default function ResetPasswordPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-gray-900 mb-1">Set new password</h1>
      <p className="text-gray-500 text-sm mb-8">Choose a strong password</p>
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </>
  );
}
