import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getSalesReport, getTopProducts } from "@/lib/server/services/admin.service";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const type = req.nextUrl.searchParams.get("type") || "sales";
  const days = Number(req.nextUrl.searchParams.get("days")) || 30;

  if (type === "sales") {
    const data = await getSalesReport(days);
    return NextResponse.json(data);
  }

  if (type === "top-products") {
    const data = await getTopProducts(10);
    return NextResponse.json(data);
  }

  return NextResponse.json({ error: "Invalid report type" }, { status: 400 });
}
