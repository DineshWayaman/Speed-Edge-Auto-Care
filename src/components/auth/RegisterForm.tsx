"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import { useCartStore } from "@/store/cartStore";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/account";
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterInput) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        if (json.error === "EMAIL_TAKEN") toast.error("Email is already registered");
        else if (json.error === "WHATSAPP_TAKEN") toast.error("WhatsApp number already in use");
        else toast.error(json.error || "Registration failed");
        return;
      }

      // Auto sign-in after registration
      const signInResult = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (signInResult?.error) {
        toast.success("Account created! Please sign in.");
        router.push("/login");
        return;
      }

      // Merge guest cart into DB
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

      toast.success("Welcome to Speed Edge!");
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
      <Field label="Full name" error={errors.name?.message}>
        <input {...register("name")} placeholder="Your name" className={inputClass} />
      </Field>

      <Field label="Email address" error={errors.email?.message}>
        <input {...register("email")} type="email" placeholder="you@email.com" className={inputClass} />
      </Field>

      <Field
        label={<>WhatsApp number <span className="text-[#E8A000]">*</span></>}
        error={errors.whatsapp?.message}
        hint="+94XXXXXXXXX format"
      >
        <input {...register("whatsapp")} placeholder="+94711234567" className={inputClass} />
      </Field>

      <Field label="Password" error={errors.password?.message}>
        <div className="relative">
          <input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="Minimum 8 characters"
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
      </Field>

      <Field label="Confirm password" error={errors.confirmPassword?.message}>
        <input
          {...register("confirmPassword")}
          type="password"
          placeholder="Re-enter password"
          className={inputClass}
        />
      </Field>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
      >
        {isLoading && <Loader2 size={16} className="animate-spin" />}
        Create account
      </button>

      <p className="text-center text-sm text-[#888899] mt-4">
        Already have an account?{" "}
        <Link href="/login" className="text-[#E8A000] hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: React.ReactNode;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-[#F2F2F2]">{label}</label>
      {children}
      {hint && !error && <p className="text-xs text-[#888899]">{hint}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg px-3 py-2.5 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none transition-colors focus:ring-1 focus:ring-[#E8A000] focus:border-[#E8A000]";
