import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";
import { getOrderByNumber, updateOrderStatus } from "@/lib/server/services/order.service";
import { sendOrderStatusUpdate } from "@/lib/server/services/email.service";
import { updateOrderStatusSchema } from "@/lib/validations/order";

type Params = { params: Promise<{ orderNumber: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { orderNumber } = await params;
  const order = await getOrderByNumber(orderNumber);
  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(order);
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { orderNumber } = await params;
  const body = await req.json();
  const parsed = updateOrderStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  try {
    const order = await updateOrderStatus(
      orderNumber,
      parsed.data.status,
      session.user.id,
      { note: parsed.data.note, trackingNumber: parsed.data.trackingNumber }
    );

    // Notify customer of status change — fire and forget
    if (process.env.RESEND_API_KEY) {
      const notifyStatuses = ["PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];
      if (notifyStatuses.includes(parsed.data.status)) {
        db.user.findUnique({ where: { id: order.userId }, select: { name: true, email: true } })
          .then((user) => {
            if (user) {
              sendOrderStatusUpdate({
                to: user.email,
                name: user.name,
                orderNumber: order.orderNumber,
                status: parsed.data.status,
                trackingNumber: parsed.data.trackingNumber,
                note: parsed.data.note,
              }).catch((e) => console.error("[email] status update failed:", e));
            }
          })
          .catch(() => {});
      }
    }

    return NextResponse.json(order);
  } catch (err) {
    console.error("[PATCH /api/admin/orders/[orderNumber]]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
