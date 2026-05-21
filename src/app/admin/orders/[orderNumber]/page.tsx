import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { getOrderByNumber } from "@/lib/server/services/order.service";
import { AdminOrderDetail } from "@/components/admin/AdminOrderDetail";

export const metadata: Metadata = { title: "Order Detail" };

interface Props {
  params: Promise<{ orderNumber: string }>;
}

export default async function AdminOrderDetailPage({ params }: Props) {
  const session = await auth();
  const { orderNumber } = await params;
  const order = await getOrderByNumber(orderNumber);

  if (!order) notFound();

  return <AdminOrderDetail order={order} adminId={session!.user.id} />;
}
