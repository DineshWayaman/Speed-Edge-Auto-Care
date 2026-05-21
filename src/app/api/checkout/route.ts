import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";
import { createOrder } from "@/lib/server/services/order.service";
import { sendOrderConfirmation } from "@/lib/server/services/email.service";
import { checkoutSchema } from "@/lib/validations/order";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    const order = await createOrder(session.user.id, parsed.data);

    // Send confirmation email — fire and forget, don't block response
    if (process.env.RESEND_API_KEY) {
      const fullOrder = await db.order.findUnique({
        where: { id: order.id },
        include: {
          user: { select: { name: true, email: true } },
          items: { select: { productName: true, quantity: true, unitCents: true, totalCents: true } },
        },
      });
      if (fullOrder) {
        sendOrderConfirmation({
          to: fullOrder.user.email,
          name: fullOrder.user.name,
          orderNumber: fullOrder.orderNumber,
          items: fullOrder.items,
          subtotalCents: fullOrder.subtotalCents,
          shippingCents: fullOrder.shippingCents,
          discountCents: fullOrder.discountCents,
          totalCents: fullOrder.totalCents,
          paymentMethod: fullOrder.paymentMethod ?? "cod",
        }).catch((e) => console.error("[email] order confirmation failed:", e));
      }
    }

    return NextResponse.json({ orderNumber: order.orderNumber }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message === "EMPTY_CART") {
      return NextResponse.json({ error: "Your cart is empty" }, { status: 400 });
    }
    if (message.startsWith("INSUFFICIENT_STOCK:")) {
      const product = message.split(":")[1];
      return NextResponse.json({ error: `Insufficient stock for: ${product}` }, { status: 409 });
    }
    if (message.startsWith("PRODUCT_UNAVAILABLE:")) {
      const product = message.split(":")[1];
      return NextResponse.json({ error: `Product no longer available: ${product}` }, { status: 409 });
    }
    if (message === "ADDRESS_REQUIRED") {
      return NextResponse.json({ error: "Please provide a shipping address" }, { status: 400 });
    }
    if (message === "INVALID_ADDRESS") {
      return NextResponse.json({ error: "Invalid shipping address" }, { status: 400 });
    }
    console.error("[POST /api/checkout]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
