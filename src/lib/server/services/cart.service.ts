import "server-only";
import { db } from "@/lib/server/db";

type GuestCartItem = { productId: string; quantity: number };

export async function getCartWithProducts(userId: string) {
  return db.cartItem.findMany({
    where: { userId },
    include: {
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          priceInCents: true,
          compareAtCents: true,
          stock: true,
          trackInventory: true,
          status: true,
          images: { select: { url: true, alt: true }, orderBy: { sortOrder: "asc" }, take: 1 },
        },
      },
    },
    orderBy: { createdAt: "asc" },
  });
}

export async function upsertCartItem(userId: string, productId: string, quantity: number) {
  if (quantity <= 0) {
    return db.cartItem.deleteMany({ where: { userId, productId } });
  }
  return db.cartItem.upsert({
    where: { userId_productId: { userId, productId } },
    update: { quantity },
    create: { userId, productId, quantity },
  });
}

export async function removeCartItem(userId: string, itemId: string) {
  return db.cartItem.deleteMany({ where: { id: itemId, userId } });
}

export async function mergeGuestCart(userId: string, guestItems: GuestCartItem[]) {
  if (!guestItems.length) return;

  for (const item of guestItems) {
    const existing = await db.cartItem.findUnique({
      where: { userId_productId: { userId, productId: item.productId } },
    });
    if (existing) {
      // Keep the higher quantity
      await db.cartItem.update({
        where: { id: existing.id },
        data: { quantity: Math.max(existing.quantity, item.quantity) },
      });
    } else {
      await db.cartItem.create({ data: { userId, productId: item.productId, quantity: item.quantity } });
    }
  }
}

export async function clearCart(userId: string) {
  return db.cartItem.deleteMany({ where: { userId } });
}
