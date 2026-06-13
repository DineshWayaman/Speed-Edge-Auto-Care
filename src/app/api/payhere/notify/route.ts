import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { verifyNotification } from "@/lib/server/services/payhere.service";
import { sendOrderConfirmation } from "@/lib/server/services/email.service";

// PayHere POSTs application/x-www-form-urlencoded to this endpoint
export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return new NextResponse("Bad request", { status: 400 });
  }

  const get = (k: string) => form.get(k)?.toString() ?? "";

  const merchant_id = get("merchant_id");
  const order_id = get("order_id");
  const payhere_amount = get("payhere_amount");
  const payhere_currency = get("payhere_currency");
  const status_code = get("status_code");
  const md5sig = get("md5sig");
  const payment_id = get("payment_id");
  const method = get("method");

  const valid = verifyNotification({ merchant_id, order_id, payhere_amount, payhere_currency, status_code, md5sig });
  if (!valid) {
    console.error("[payhere/notify] Invalid signature for order", order_id);
    return new NextResponse("Signature mismatch", { status: 400 });
  }

  const statusNum = parseInt(status_code, 10);

  if (statusNum === 2) {
    // Payment successful
    await db.$transaction(async (tx) => {
      const order = await tx.order.update({
        where: { orderNumber: order_id },
        data: {
          status: "PROCESSING",
          paymentStatus: "paid",
          paidAt: new Date(),
          paymentIntentId: payment_id,
        },
      });
      await tx.orderStatusHistory.create({
        data: {
          orderId: order.id,
          status: "PROCESSING",
          note: `Payment confirmed via PayHere. Method: ${method}. Ref: ${payment_id}`,
          createdBy: "payhere",
        },
      });
    });

    if (process.env.RESEND_API_KEY) {
      const fullOrder = await db.order.findUnique({
        where: { orderNumber: order_id },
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
          paymentMethod: "payhere",
        }).catch((e) => console.error("[email] PayHere confirmation failed:", e));
      }
    }
  } else if (statusNum === -1 || statusNum === -2) {
    // Cancelled or failed — restore stock and mark cancelled
    const order = await db.order.findUnique({
      where: { orderNumber: order_id },
      include: { items: { select: { productId: true, quantity: true } } },
    });

    if (order && order.status === "PAYMENT_PENDING") {
      await db.$transaction(async (tx) => {
        const updated = await tx.order.update({
          where: { orderNumber: order_id },
          data: { status: "CANCELLED" },
        });
        await tx.orderStatusHistory.create({
          data: {
            orderId: updated.id,
            status: "CANCELLED",
            note: statusNum === -1 ? "Payment cancelled by customer" : "Payment failed",
            createdBy: "payhere",
          },
        });
        // Restore stock
        for (const item of order.items) {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      });
    }
  }
  // status 0 (pending) and -3 (chargedback) — no action for now

  return new NextResponse("OK", { status: 200 });
}
