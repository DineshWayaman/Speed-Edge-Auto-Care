import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { mergeGuestCart } from "@/lib/server/services/cart.service";
import { z } from "zod";

const mergeSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string().cuid(),
      quantity: z.number().int().positive(),
    })
  ),
});

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = mergeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  await mergeGuestCart(session.user.id, parsed.data.items);
  return NextResponse.json({ ok: true });
}
