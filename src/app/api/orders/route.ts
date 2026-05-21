import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getOrdersByUser } from "@/lib/server/services/order.service";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const orders = await getOrdersByUser(session.user.id);
  return NextResponse.json(orders);
}
