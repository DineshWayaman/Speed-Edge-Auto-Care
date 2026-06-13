import "server-only";
import { db } from "@/lib/server/db";
import type { CheckoutInput } from "@/lib/validations/order";
import type { OrderStatus } from "@prisma/client";

export async function getNextOrderNumber(): Promise<string> {
  const count = await db.order.count();
  const year = new Date().getFullYear();
  return `SEA-${year}-${String(count + 1).padStart(5, "0")}`;
}

export async function createOrder(userId: string, input: CheckoutInput) {
  // Get authenticated cart items from DB
  const cartItems = await db.cartItem.findMany({
    where: { userId },
    include: {
      product: {
        include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
      },
    },
  });

  if (cartItems.length === 0) throw new Error("EMPTY_CART");

  // Verify all products are ACTIVE and have sufficient stock
  for (const item of cartItems) {
    if (item.product.status !== "ACTIVE") {
      throw new Error(`PRODUCT_UNAVAILABLE:${item.product.name}`);
    }
    if (item.product.trackInventory && item.product.stock < item.quantity) {
      throw new Error(`INSUFFICIENT_STOCK:${item.product.name}`);
    }
  }

  // Calculate totals server-side — never trust client
  const subtotalCents = cartItems.reduce(
    (sum, item) => sum + item.product.priceInCents * item.quantity,
    0
  );
  const shippingCents = 0; // flat free shipping for now
  const totalCents = subtotalCents + shippingCents;

  // Handle address
  let shippingAddressId: string | undefined;
  if (input.addressId) {
    const addr = await db.address.findFirst({ where: { id: input.addressId, userId } });
    if (!addr) throw new Error("INVALID_ADDRESS");
    shippingAddressId = addr.id;
  } else if (input.newAddress) {
    const addr = await db.address.create({ data: { userId, ...input.newAddress } });
    shippingAddressId = addr.id;
  } else {
    throw new Error("ADDRESS_REQUIRED");
  }

  const orderNumber = await getNextOrderNumber();
  const initialStatus = input.paymentMethod === "payhere" ? "PAYMENT_PENDING" : "PENDING";

  // Atomic: create order + decrement stock + clear cart
  const order = await db.$transaction(async (tx) => {
    const newOrder = await tx.order.create({
      data: {
        orderNumber,
        userId,
        shippingAddressId,
        subtotalCents,
        shippingCents,
        totalCents,
        paymentMethod: input.paymentMethod,
        paymentStatus: input.paymentMethod === "payhere" ? "pending" : "unpaid",
        customerNote: input.customerNote,
        status: initialStatus,
        items: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            productName: item.product.name,
            productSku: item.product.sku,
            productImage: item.product.images[0]?.url ?? null,
            quantity: item.quantity,
            unitCents: item.product.priceInCents,
            totalCents: item.product.priceInCents * item.quantity,
          })),
        },
        statusHistory: {
          create: {
            status: initialStatus,
            createdBy: "system",
            note: input.paymentMethod === "payhere" ? "Awaiting PayHere payment" : "Order placed",
          },
        },
      },
    });

    // Decrement stock for tracked products
    for (const item of cartItems) {
      if (item.product.trackInventory) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }
    }

    // Clear the user's cart
    await tx.cartItem.deleteMany({ where: { userId } });

    return newOrder;
  });

  return order;
}

export async function getOrdersByUser(userId: string) {
  return db.order.findMany({
    where: { userId },
    include: {
      items: true,
      shippingAddress: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getOrderByNumber(orderNumber: string, userId?: string) {
  return db.order.findFirst({
    where: { orderNumber, ...(userId && { userId }) },
    include: {
      user: { select: { name: true, email: true, whatsapp: true } },
      items: { include: { product: { select: { slug: true } } } },
      shippingAddress: true,
      statusHistory: { orderBy: { createdAt: "asc" } },
    },
  });
}

export async function updateOrderStatus(
  orderNumber: string,
  status: OrderStatus,
  adminUserId: string,
  opts?: { note?: string; trackingNumber?: string }
) {
  return db.$transaction(async (tx) => {
    const order = await tx.order.update({
      where: { orderNumber },
      data: {
        status,
        ...(opts?.trackingNumber && { trackingNumber: opts.trackingNumber }),
        ...(status === "SHIPPED" && { shippedAt: new Date() }),
        ...(status === "DELIVERED" && { deliveredAt: new Date() }),
        ...(status === "PAID" && { paidAt: new Date(), paymentStatus: "paid" }),
      },
    });
    await tx.orderStatusHistory.create({
      data: { orderId: order.id, status, note: opts?.note, createdBy: adminUserId },
    });
    return order;
  });
}
