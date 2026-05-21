import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
};

export default function RegisterPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-[#F2F2F2] mb-1">Create account</h1>
      <p className="text-[#888899] text-sm mb-8">Join Speed Edge Auto Care</p>
      <RegisterForm />
    </>
  );
}
