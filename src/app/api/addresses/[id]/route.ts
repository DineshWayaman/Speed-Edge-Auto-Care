import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();

  const address = await db.address.findFirst({ where: { id, userId: session.user.id } });
  if (!address) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (body.isDefault) {
    await db.address.updateMany({ where: { userId: session.user.id }, data: { isDefault: false } });
  }

  const updated = await db.address.update({ where: { id }, data: body });
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const address = await db.address.findFirst({ where: { id, userId: session.user.id } });
  if (!address) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await db.address.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
