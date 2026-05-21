import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { getOrderByNumber } from "@/lib/server/services/order.service";
import { OrderTracking } from "@/components/shop/OrderTracking";

export const metadata: Metadata = {
  title: "Track Order",
  robots: { index: false },
};

interface Props {
  params: Promise<{ orderNumber: string }>;
}

export default async function OrderTrackingPage({ params }: Props) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const { orderNumber } = await params;
  const order = await getOrderByNumber(orderNumber, session.user.id);
  if (!order) notFound();

  return <OrderTracking order={order} />;
}
