"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, MapPin, Plus } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatLKR } from "@/lib/utils/currency";
import { checkoutSchema, addressSchema, type CheckoutInput, type AddressInput } from "@/lib/validations/order";
import type { Address } from "@prisma/client";

const DISTRICTS = [
  "Colombo","Gampaha","Kalutara","Kandy","Matale","Nuwara Eliya","Galle","Matara","Hambantota",
  "Jaffna","Kilinochchi","Mannar","Vavuniya","Mullaitivu","Batticaloa","Ampara","Trincomalee",
  "Kurunegala","Puttalam","Anuradhapura","Polonnaruwa","Badulla","Moneragala","Ratnapura","Kegalle",
];

interface CheckoutClientProps {
  addresses: Address[];
}

export function CheckoutClient({ addresses }: CheckoutClientProps) {
  const router = useRouter();
  const { items, totalCents, clearCart } = useCartStore();
  const [isLoading, setIsLoading] = useState(false);
  const [showNewAddress, setShowNewAddress] = useState(addresses.length === 0);
  // Holds the validated new address when the user fills in the address form
  const [pendingNewAddress, setPendingNewAddress] = useState<AddressInput | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      addressId: addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id,
      paymentMethod: "payhere",
    },
  });

  const {
    register: regAddr,
    handleSubmit: handleAddr,
    formState: { errors: addrErrors },
  } = useForm<AddressInput>({ resolver: zodResolver(addressSchema) });

  const selectedAddressId = watch("addressId");

  const onSubmit = async (data: CheckoutInput) => {
    if (items.length === 0) { toast.error("Your cart is empty"); return; }

    // If showing new address form but it hasn't been saved yet, require it
    if (showNewAddress && !pendingNewAddress) {
      toast.error("Please save your shipping address first");
      return;
    }

    setIsLoading(true);
    try {
      // Sync local Zustand cart to DB so createOrder can read it
      await fetch("/api/cart/merge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        }),
      });

      const payload: CheckoutInput = {
        ...data,
        // Use saved address ID when not entering a new address, otherwise pass newAddress
        addressId: !showNewAddress ? data.addressId : undefined,
        newAddress: showNewAddress && pendingNewAddress ? pendingNewAddress : undefined,
      };

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) { toast.error(json.error || "Checkout failed"); return; }
      clearCart();

      // PayHere: POST to PayHere checkout endpoint via a hidden form
      if (json.payhere) {
        const form = document.createElement("form");
        form.method = "POST";
        form.action = json.payhere.url;
        form.style.display = "none";
        Object.entries(json.payhere.params as Record<string, string>).forEach(([key, value]) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = value;
          form.appendChild(input);
        });
        document.body.appendChild(form);
        form.submit();
        return;
      }

      router.push(`/checkout/success?order=${json.orderNumber}`);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const onNewAddress = handleAddr((addr) => {
    setPendingNewAddress(addr);
    setShowNewAddress(true);
    toast.success("Address ready — click Place order to continue");
  });

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-4" style={{ background: "var(--bg-base)" }}>
        <div>
          <p className="text-[#888899] mb-4">Your cart is empty.</p>
          <a href="/shop" className="text-[#E8A000] hover:underline">Browse products</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-4xl text-[#F2F2F2] mb-8">Checkout</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Address + Payment */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Address */}
              <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5">
                <h2 className="font-display text-xl text-[#F2F2F2] mb-4">Shipping Address</h2>

                {addresses.length > 0 && !showNewAddress && (
                  <div className="space-y-2 mb-4">
                    {addresses.map((addr) => (
                      <label key={addr.id} className={`flex gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedAddressId === addr.id ? "border-[#E8A000] bg-[#E8A000]/5" : "border-[#2A2A30] hover:border-[#3A3A40]"
                      }`}>
                        <input type="radio" {...register("addressId")} value={addr.id} className="mt-0.5 accent-[#E8A000]" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <MapPin size={12} className="text-[#888899] shrink-0" />
                            <span className="text-sm font-medium text-[#F2F2F2]">{addr.label}</span>
                            {addr.isDefault && <span className="text-xs bg-[#E8A000]/10 text-[#E8A000] px-1.5 py-0.5 rounded">Default</span>}
                          </div>
                          <p className="text-sm text-[#888899] mt-0.5">{addr.recipientName}</p>
                          <p className="text-xs text-[#55555F]">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ""}, {addr.city}, {addr.district}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                )}

                {!showNewAddress && (
                  <button
                    type="button"
                    onClick={() => { setShowNewAddress(true); setPendingNewAddress(null); }}
                    className="flex items-center gap-1.5 text-sm text-[#E8A000] hover:underline"
                  >
                    <Plus size={14} /> Add new address
                  </button>
                )}

                {showNewAddress && pendingNewAddress && (
                  <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-green-500/10 border border-green-500/20">
                    <span className="text-xs text-green-400">✓ Address ready: {pendingNewAddress.recipientName}, {pendingNewAddress.city}</span>
                  </div>
                )}

                {showNewAddress && (
                  <div className="space-y-3 mt-3 pt-3 border-t border-[#1C1C21]">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <Field label="Recipient name" error={addrErrors.recipientName?.message}>
                        <input {...regAddr("recipientName")} placeholder="Full name" className={inputClass} />
                      </Field>
                      <Field label="Label" error={addrErrors.label?.message}>
                        <input {...regAddr("label")} placeholder="Home / Work" defaultValue="Home" className={inputClass} />
                      </Field>
                    </div>
                    <Field label="Address line 1" error={addrErrors.line1?.message}>
                      <input {...regAddr("line1")} placeholder="Street / Building" className={inputClass} />
                    </Field>
                    <Field label="Address line 2 (optional)">
                      <input {...regAddr("line2")} placeholder="Apartment, floor, etc." className={inputClass} />
                    </Field>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <Field label="City" error={addrErrors.city?.message}>
                        <input {...regAddr("city")} placeholder="City" className={inputClass} />
                      </Field>
                      <Field label="District" error={addrErrors.district?.message}>
                        <select {...regAddr("district")} className={inputClass}>
                          <option value="">Select district</option>
                          {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </Field>
                    </div>
                    <button type="button" onClick={onNewAddress} className="text-sm bg-[#1C1C21] hover:bg-[#2A2A30] text-[#F2F2F2] px-4 py-2 rounded-lg transition-colors">
                      Save address
                    </button>
                    {addresses.length > 0 && (
                      <button
                        type="button"
                        onClick={() => { setShowNewAddress(false); setPendingNewAddress(null); }}
                        className="ml-2 text-sm text-[#888899] hover:underline"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                )}

                {errors.addressId && <p className="text-xs text-red-400 mt-2">{errors.addressId.message}</p>}
              </section>

              {/* Payment Method */}
              <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5">
                <h2 className="font-display text-xl text-[#F2F2F2] mb-4">Payment Method</h2>
                <div className="space-y-2">
                  {[
                    { value: "payhere", label: "Pay Online", desc: "Visa, Mastercard, eZcash, mCash and more — powered by PayHere" },
                    { value: "cod", label: "Cash on Delivery", desc: "Pay when your order arrives" },
                    { value: "bank_transfer", label: "Bank Transfer", desc: "Transfer to our account and share receipt via WhatsApp" },
                  ].map((opt) => (
                    <label key={opt.value} className={`flex gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      watch("paymentMethod") === opt.value ? "border-[#E8A000] bg-[#E8A000]/5" : "border-[#2A2A30] hover:border-[#3A3A40]"
                    }`}>
                      <input type="radio" {...register("paymentMethod")} value={opt.value} className="mt-0.5 accent-[#E8A000]" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-medium text-[#F2F2F2]">{opt.label}</p>
                          {opt.value === "payhere" && (
                            <span className="text-[10px] bg-[#E8A000]/10 text-[#E8A000] px-1.5 py-0.5 rounded font-medium uppercase tracking-wide">Recommended</span>
                          )}
                        </div>
                        <p className="text-xs text-[#888899]">{opt.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </section>

              {/* Note */}
              <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5">
                <h2 className="font-display text-xl text-[#F2F2F2] mb-4">Order Note (optional)</h2>
                <textarea
                  {...register("customerNote")}
                  rows={3}
                  placeholder="Special instructions for your order..."
                  className={inputClass}
                />
              </section>
            </div>

            {/* Right: Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
                <h2 className="font-display text-xl text-[#F2F2F2]">Order Summary</h2>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span className="text-[#888899] line-clamp-1 flex-1 min-w-0 pr-2">{item.name} ×{item.quantity}</span>
                      <span className="text-[#F2F2F2] shrink-0">{formatLKR(item.priceInCents * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#1C1C21] pt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#888899]"><span>Subtotal</span><span className="text-[#F2F2F2]">{formatLKR(totalCents())}</span></div>
                  <div className="flex justify-between text-[#888899]"><span>Shipping</span><span className="text-green-400">Free</span></div>
                </div>
                <div className="border-t border-[#1C1C21] pt-3 flex justify-between font-semibold">
                  <span className="text-[#F2F2F2]">Total</span>
                  <span className="text-[#E8A000]">{formatLKR(totalCents())}</span>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoading && <Loader2 size={16} className="animate-spin" />}
                  Place order
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-medium text-[#F2F2F2]">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

const inputClass = "w-full rounded-lg px-3 py-2 text-sm text-[#F2F2F2] bg-[#1C1C21] border border-[#2A2A30] placeholder:text-[#55555F] outline-none transition-colors focus:ring-1 focus:ring-[#E8A000] focus:border-[#E8A000]";
