"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Plus, Trash2, Star } from "lucide-react";
import { addressSchema } from "@/lib/validations/order";
import type { Address } from "@prisma/client";
import type { z } from "zod";

type AddressInput = z.infer<typeof addressSchema>;

const SRI_LANKA_DISTRICTS = [
  "Colombo","Gampaha","Kalutara","Kandy","Matale","Nuwara Eliya","Galle","Matara","Hambantota",
  "Jaffna","Kilinochchi","Mannar","Vavuniya","Mullaitivu","Batticaloa","Ampara","Trincomalee",
  "Kurunegala","Puttalam","Anuradhapura","Polonnaruwa","Badulla","Monaragala","Ratnapura","Kegalle",
];

export function AddressesClient({ addresses: initial }: { addresses: Address[] }) {
  const [addresses, setAddresses] = useState(initial);
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<AddressInput>({
    resolver: zodResolver(addressSchema),
    defaultValues: { label: "Home", isDefault: addresses.length === 0 },
  });

  const addAddress = async (data: AddressInput) => {
    const res = await fetch("/api/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) { toast.error("Failed to save address"); return; }
    const newAddr = await res.json();
    setAddresses((prev) => {
      const updated = data.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
      return [newAddr, ...updated];
    });
    reset();
    setShowForm(false);
    toast.success("Address saved");
  };

  const deleteAddress = async (id: string) => {
    setDeletingId(id);
    const res = await fetch(`/api/addresses/${id}`, { method: "DELETE" });
    if (res.ok) {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      toast.success("Address removed");
    } else {
      toast.error("Failed to remove address");
    }
    setDeletingId(null);
  };

  const setDefault = async (id: string) => {
    const res = await fetch(`/api/addresses/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isDefault: true }),
    });
    if (res.ok) {
      setAddresses((prev) =>
        prev.map((a) => ({ ...a, isDefault: a.id === id }))
      );
      toast.success("Default address updated");
    }
  };

  const ic = "w-full rounded-lg px-3 py-2 text-sm text-gray-900 bg-gray-100 border border-gray-200 placeholder:text-gray-400 outline-none focus:ring-1 focus:ring-[#DC2626] focus:border-[#DC2626]";

  return (
    <div className="space-y-4">
      {addresses.length === 0 && !showForm && (
        <div className="rounded-xl border border-gray-100 bg-white p-8 text-center text-gray-500 text-sm">
          No saved addresses yet.
        </div>
      )}

      {addresses.map((addr) => (
        <div key={addr.id} className="rounded-xl border border-gray-100 bg-white p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-gray-900">{addr.label ?? "Address"}</p>
                {addr.isDefault && (
                  <span className="text-xs bg-[#DC2626]/10 text-[#DC2626] px-1.5 py-0.5 rounded-full">Default</span>
                )}
              </div>
              <p className="text-sm text-gray-500 mt-1">{addr.recipientName}</p>
              <p className="text-sm text-gray-500">{addr.line1}{addr.line2 && `, ${addr.line2}`}</p>
              <p className="text-sm text-gray-500">{addr.city}, {addr.district}{addr.postalCode && ` ${addr.postalCode}`}</p>
            </div>
            <div className="flex gap-1.5 shrink-0">
              {!addr.isDefault && (
                <button
                  onClick={() => setDefault(addr.id)}
                  title="Set as default"
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-[#DC2626] hover:bg-[#DC2626]/10 transition-colors"
                >
                  <Star size={14} />
                </button>
              )}
              <button
                onClick={() => deleteAddress(addr.id)}
                disabled={deletingId === addr.id}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition-colors disabled:opacity-50"
              >
                {deletingId === addr.id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
              </button>
            </div>
          </div>
        </div>
      ))}

      {showForm ? (
        <form onSubmit={handleSubmit(addAddress)} className="rounded-xl border border-[#DC2626]/20 bg-white p-5 space-y-4">
          <h3 className="font-display text-lg text-gray-900">New Address</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-900">Label</label>
              <input {...register("label")} className={ic} placeholder="Home / Office" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-900">Recipient Name *</label>
              <input {...register("recipientName")} className={ic} />
              {errors.recipientName && <p className="text-xs text-red-400">{errors.recipientName.message}</p>}
            </div>
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-medium text-gray-900">Address Line 1 *</label>
              <input {...register("line1")} className={ic} placeholder="Street address" />
              {errors.line1 && <p className="text-xs text-red-400">{errors.line1.message}</p>}
            </div>
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-medium text-gray-900">Address Line 2</label>
              <input {...register("line2")} className={ic} placeholder="Apartment, suite, etc." />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-900">City *</label>
              <input {...register("city")} className={ic} />
              {errors.city && <p className="text-xs text-red-400">{errors.city.message}</p>}
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-900">District *</label>
              <select {...register("district")} className={ic}>
                <option value="">Select district</option>
                {SRI_LANKA_DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              {errors.district && <p className="text-xs text-red-400">{errors.district.message}</p>}
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-900">Postal Code</label>
              <input {...register("postalCode")} className={ic} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">
            <input {...register("isDefault")} type="checkbox" className="accent-[#DC2626]" />
            Set as default address
          </label>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-5 py-2 rounded-lg transition-colors disabled:opacity-60 text-sm"
            >
              {isSubmitting && <Loader2 size={14} className="animate-spin" />}
              Save Address
            </button>
            <button
              type="button"
              onClick={() => { setShowForm(false); reset(); }}
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#DC2626] border border-dashed border-gray-200 hover:border-[#DC2626]/40 px-4 py-3 rounded-xl w-full justify-center transition-colors"
        >
          <Plus size={15} /> Add New Address
        </button>
      )}
    </div>
  );
}
