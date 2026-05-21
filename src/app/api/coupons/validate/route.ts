import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";
import { z } from "zod";

const schema = z.object({ code: z.string(), orderTotalCents: z.number().int().positive() });

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { code, orderTotalCents } = parsed.data;
  const coupon = await db.coupon.findUnique({ where: { code: code.toUpperCase() } });

  if (!coupon || !coupon.isActive) {
    return NextResponse.json({ error: "Invalid or expired coupon" }, { status: 400 });
  }
  if (coupon.expiresAt && coupon.expiresAt < new Date()) {
    return NextResponse.json({ error: "Coupon has expired" }, { status: 400 });
  }
  if (coupon.maxUsage && coupon.usageCount >= coupon.maxUsage) {
    return NextResponse.json({ error: "Coupon usage limit reached" }, { status: 400 });
  }
  if (coupon.minOrderCents && orderTotalCents < coupon.minOrderCents) {
    return NextResponse.json({
      error: `Minimum order amount is ${coupon.minOrderCents / 100}`,
    }, { status: 400 });
  }

  const discountCents =
    coupon.type === "percent"
      ? Math.round((orderTotalCents * coupon.value) / 100)
      : Math.min(coupon.value, orderTotalCents);

  return NextResponse.json({ discountCents, coupon: { code: coupon.code, type: coupon.type, value: coupon.value } });
}
