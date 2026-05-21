import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { removeCartItem, upsertCartItem } from "@/lib/server/services/cart.service";
import { z } from "zod";

const patchSchema = z.object({
  productId: z.string().cuid(),
  quantity: z.number().int().min(0),
});

export async function PATCH(req: NextRequest, _ctx: unknown) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  await upsertCartItem(session.user.id, parsed.data.productId, parsed.data.quantity);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ itemId: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { itemId } = await params;
  await removeCartItem(session.user.id, itemId);
  return NextResponse.json({ ok: true });
}
