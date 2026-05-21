import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-[#F2F2F2] mb-1">Welcome back</h1>
      <p className="text-[#888899] text-sm mb-8">Sign in to your account</p>
      <LoginForm />
    </>
  );
}
