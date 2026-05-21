import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getOrderByNumber } from "@/lib/server/services/order.service";

type Params = { params: Promise<{ orderNumber: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { orderNumber } = await params;
  const order = await getOrderByNumber(orderNumber, session.user.id);

  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(order);
}
