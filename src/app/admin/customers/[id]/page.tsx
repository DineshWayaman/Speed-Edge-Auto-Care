import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";
import { formatLKR } from "@/lib/utils/currency";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import { CustomerActionsClient } from "./CustomerActionsClient";
import type { OrderStatus } from "@prisma/client";

export const metadata: Metadata = { title: "Customer Detail" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AdminCustomerDetailPage({ params }: Props) {
  const { id } = await params;
  const session = await auth();

  const customer = await db.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      whatsapp: true,
      phone: true,
      role: true,
      isActive: true,
      createdAt: true,
      orders: {
        select: {
          orderNumber: true,
          status: true,
          totalCents: true,
          paymentMethod: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 20,
      },
      addresses: {
        select: {
          id: true,
          label: true,
          recipientName: true,
          line1: true,
          line2: true,
          city: true,
          district: true,
          isDefault: true,
        },
      },
      _count: { select: { orders: true } },
    },
  });

  if (!customer) notFound();

  const totalSpent = customer.orders.reduce((sum, o) => sum + o.totalCents, 0);
  const isSuperAdmin = session?.user.role === "SUPER_ADMIN";

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/customers" className="text-xs text-[#888899] hover:text-[#DC2626]">← Customers</Link>
        <h1 className="font-display text-3xl text-[#F2F2F2] mt-1">{customer.name}</h1>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Total Orders", value: customer._count.orders.toString() },
          { label: "Total Spent", value: formatLKR(totalSpent) },
          { label: "Member Since", value: new Date(customer.createdAt).toLocaleDateString("en-LK") },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-[#1C1C21] bg-[#111114] p-4">
            <p className="text-xs text-[#888899]">{stat.label}</p>
            <p className="text-xl font-semibold text-[#F2F2F2] mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
          <h2 className="font-display text-lg text-[#F2F2F2]">Profile</h2>
          <div className="grid grid-cols-2 gap-4">
            {([
              ["Name", customer.name],
              ["Email", customer.email],
              ["WhatsApp", customer.whatsapp],
              ["Phone", customer.phone ?? "—"],
              ["Role", customer.role],
            ] as [string, string][]).map(([label, value]) => (
              <div key={label}>
                <p className="text-xs text-[#888899]">{label}</p>
                <p className="text-sm text-[#F2F2F2] mt-0.5">{value}</p>
              </div>
            ))}
            <div>
              <p className="text-xs text-[#888899]">Status</p>
              <span className={`inline-block mt-0.5 text-xs px-2 py-0.5 rounded-full ${customer.isActive ? "bg-green-400/10 text-green-400" : "bg-red-400/10 text-red-400"}`}>
                {customer.isActive ? "Active" : "Disabled"}
              </span>
            </div>
          </div>
          {isSuperAdmin && (
            <CustomerActionsClient
              customerId={customer.id}
              isActive={customer.isActive}
              role={customer.role}
            />
          )}
        </section>

        <section className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-3">
          <h2 className="font-display text-lg text-[#F2F2F2]">Saved Addresses</h2>
          {customer.addresses.length === 0 ? (
            <p className="text-sm text-[#888899]">No addresses saved.</p>
          ) : (
            customer.addresses.map((addr) => (
              <div key={addr.id} className="text-sm text-[#888899] border border-[#2A2A30] rounded-lg p-3">
                <p className="text-[#F2F2F2] font-medium">
                  {addr.label ?? "Address"}
                  {addr.isDefault && <span className="ml-2 text-xs text-[#DC2626]">Default</span>}
                </p>
                <p>{addr.recipientName}</p>
                <p>{addr.line1}{addr.line2 && `, ${addr.line2}`}</p>
                <p>{addr.city}, {addr.district}</p>
              </div>
            ))
          )}
        </section>
      </div>

      <section className="rounded-xl border border-[#1C1C21] bg-[#111114] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1C1C21]">
          <h2 className="font-display text-lg text-[#F2F2F2]">Order History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[550px]">
            <thead>
              <tr className="border-b border-[#1C1C21] bg-[#0E0E10]">
                {["Order #", "Status", "Payment", "Total", "Date"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-medium text-[#888899] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1C21]">
              {customer.orders.map((o) => (
                <tr key={o.orderNumber} className="hover:bg-[#0E0E10] transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/admin/orders/${o.orderNumber}`} className="text-[#DC2626] hover:underline font-mono text-xs">
                      {o.orderNumber}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <OrderStatusBadge status={o.status as OrderStatus} />
                  </td>
                  <td className="px-4 py-3 text-[#888899] capitalize text-xs">
                    {o.paymentMethod?.replace("_", " ") ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-[#F2F2F2]">{formatLKR(o.totalCents)}</td>
                  <td className="px-4 py-3 text-[#888899] text-xs">
                    {new Date(o.createdAt).toLocaleDateString("en-LK")}
                  </td>
                </tr>
              ))}
              {customer.orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#888899]">No orders yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
