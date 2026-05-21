"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import { useCartStore } from "@/store/cartStore";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/account";
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (result?.error) {
        toast.error("Invalid email or password");
        return;
      }

      // Merge guest cart into DB after sign-in
      const guestItems = useCartStore.getState().items;
      if (guestItems.length > 0) {
        await fetch("/api/cart/merge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: guestItems.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          }),
        });
        useCartStore.getState().clearCart();
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1">
        <label className="block text-sm font-medium text-[#F2F2F2]">Email address</label>
        <input
          {...register("email")}
          type="email"
          placeholder="you@email.com"
          className={inputClass}
        />
        {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-[#F2F2F2]">Password</label>
          <Link href="/forgot-password" className="text-xs text-[#E8A000] hover:underline">
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="Your password"
            className={inputClass + " pr-10"}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888899] hover:text-[#F2F2F2]"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && <p className="text-xs text-red-400">{errors.password.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
      >
        {isLoading && <Loader2 size={16} className="animate-spin" />}
        Sign in
      </button>

      <p className="text-center text-sm text-[#888899] mt-4">
        Don&apos;t have an account?{" "}
        <Link
          href={callbackUrl !== "/account" ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}` : "/register"}
          className="text-[#E8A000] hover:underline"
        >
          Create account
        </Link>
      </p>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg px-3 py-2.5 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none transition-colors focus:ring-1 focus:ring-[#E8A000] focus:border-[#E8A000]";
