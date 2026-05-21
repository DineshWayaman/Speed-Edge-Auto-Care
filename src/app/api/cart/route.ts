import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getCartWithProducts, upsertCartItem } from "@/lib/server/services/cart.service";
import { z } from "zod";

const addCartSchema = z.object({
  productId: z.string().cuid(),
  quantity: z.number().int().positive().default(1),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await getCartWithProducts(session.user.id);
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = addCartSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  await upsertCartItem(session.user.id, parsed.data.productId, parsed.data.quantity);
  return NextResponse.json({ ok: true });
}
