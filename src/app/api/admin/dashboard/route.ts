import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDashboardStats } from "@/lib/server/services/admin.service";

export async function GET() {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const stats = await getDashboardStats();
  return NextResponse.json(stats);
}
