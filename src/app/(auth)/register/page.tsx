import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
};

export default function RegisterPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-gray-900 mb-1">Create account</h1>
      <p className="text-gray-500 text-sm mb-8">Join Speed Edge Auto Care</p>
      <Suspense>
        <RegisterForm />
      </Suspense>
    </>
  );
}
