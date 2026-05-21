import "server-only";
import { db } from "@/lib/server/db";

export async function getDashboardStats() {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOf30DaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [
    todayOrders,
    totalRevenue,
    pendingOrders,
    newCustomers,
    lowStockCount,
    recentOrders,
  ] = await Promise.all([
    db.order.count({ where: { createdAt: { gte: startOfToday } } }),
    db.order.aggregate({
      where: { paymentStatus: "paid" },
      _sum: { totalCents: true },
    }),
    db.order.count({ where: { status: "PENDING" } }),
    db.user.count({ where: { role: "CUSTOMER", createdAt: { gte: startOf30DaysAgo } } }),
    db.product.count({
      where: {
        status: "ACTIVE",
        trackInventory: true,
        stock: { lte: 5 },
      },
    }),
    db.order.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
        items: { select: { quantity: true } },
      },
    }),
  ]);

  return {
    todayOrders,
    totalRevenueCents: totalRevenue._sum.totalCents ?? 0,
    pendingOrders,
    newCustomers,
    lowStockCount,
    recentOrders,
  };
}

export async function getSalesReport(days = 30) {
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const orders = await db.order.findMany({
    where: { createdAt: { gte: since }, paymentStatus: "paid" },
    select: { createdAt: true, totalCents: true },
    orderBy: { createdAt: "asc" },
  });

  // Group by day
  const byDay = new Map<string, number>();
  for (const o of orders) {
    const day = o.createdAt.toISOString().split("T")[0];
    byDay.set(day, (byDay.get(day) ?? 0) + o.totalCents);
  }

  return Array.from(byDay.entries()).map(([date, totalCents]) => ({ date, totalCents }));
}

export async function getTopProducts(limit = 10) {
  const items = await db.orderItem.groupBy({
    by: ["productId", "productName"],
    _sum: { quantity: true, totalCents: true },
    orderBy: { _sum: { totalCents: "desc" } },
    take: limit,
  });
  return items;
}
