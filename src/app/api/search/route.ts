import { NextRequest, NextResponse } from "next/server";
import { listProducts } from "@/lib/server/services/product.service";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  if (!q.trim()) return NextResponse.json({ products: [], total: 0 });

  const result = await listProducts({ search: q, limit: 12 });
  return NextResponse.json(result);
}
