"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validations/auth";

export function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async (data: ForgotPasswordInput) => {
    setIsLoading(true);
    try {
      await fetch("/api/users/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      // Always show success to prevent email enumeration
      setSent(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto">
          <span className="text-[#DC2626] text-2xl">✓</span>
        </div>
        <p className="text-gray-900">Check your email for a reset link.</p>
        <p className="text-sm text-gray-500">
          Didn&apos;t receive it? Check your spam folder or{" "}
          <button onClick={() => setSent(false)} className="text-[#DC2626] hover:underline">
            try again
          </button>
          .
        </p>
        <Link href="/login" className="block text-sm text-[#DC2626] hover:underline mt-4">
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-900">Email address</label>
        <input
          {...register("email")}
          type="email"
          placeholder="you@email.com"
          className="w-full rounded-lg px-3 py-2.5 text-sm text-gray-900 bg-white border border-gray-200 placeholder:text-gray-400 outline-none transition-colors focus:ring-1 focus:ring-[#DC2626] focus:border-[#DC2626]"
        />
        {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading && <Loader2 size={16} className="animate-spin" />}
        Send reset link
      </button>

      <p className="text-center text-sm text-gray-500">
        <Link href="/login" className="text-[#DC2626] hover:underline">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
