import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const customer = await db.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      whatsapp: true,
      phone: true,
      role: true,
      isActive: true,
      createdAt: true,
      orders: {
        select: { orderNumber: true, status: true, totalCents: true, createdAt: true },
        orderBy: { createdAt: "desc" },
        take: 20,
      },
      addresses: true,
    },
  });

  if (!customer) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(customer);
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user || session.user.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const body = await req.json();
  const allowed = { isActive: body.isActive, role: body.role };

  const customer = await db.user.update({ where: { id }, data: allowed });
  return NextResponse.json({ id: customer.id, isActive: customer.isActive, role: customer.role });
}
