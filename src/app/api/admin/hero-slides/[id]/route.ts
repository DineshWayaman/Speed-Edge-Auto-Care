import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { unlink } from "fs/promises";
import path from "path";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";

const patchSchema = z.object({
  eyebrow: z.string().optional(),
  headlineLine1: z.string().min(1).optional(),
  headlineLine2: z.string().optional(),
  headlineLine3: z.string().optional(),
  highlightLine: z.number().int().min(0).max(2).optional(),
  subtitle: z.string().optional(),
  primaryBtnText: z.string().min(1).optional(),
  primaryBtnHref: z.string().min(1).optional(),
  secondaryBtnText: z.string().optional().nullable(),
  secondaryBtnHref: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  imagePublicId: z.string().optional().nullable(),
  imageAlt: z.string().optional(),
  trust: z.string().optional(),
  stat: z.string().optional(),
  sortOrder: z.number().int().optional(),
  isActive: z.boolean().optional(),
});

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return null;
  }
  return session;
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;
  const slide = await db.heroSlide.findUnique({ where: { id } });
  if (!slide) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(slide);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;
  try {
    const body = await req.json();
    const data = patchSchema.parse(body);
    const slide = await db.heroSlide.update({ where: { id }, data });
    return NextResponse.json(slide);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues }, { status: 400 });
    }
    console.error("[PATCH /api/admin/hero-slides/[id]]", err);
    return NextResponse.json({ error: "Failed to update slide" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;
  try {
    const slide = await db.heroSlide.findUnique({ where: { id } });
    if (!slide) return NextResponse.json({ error: "Not found" }, { status: 404 });

    if (slide.imagePublicId) {
      const filepath = path.join(process.cwd(), "public", "uploads", "hero", slide.imagePublicId);
      await unlink(filepath).catch(() => {});
    }

    await db.heroSlide.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /api/admin/hero-slides/[id]]", err);
    return NextResponse.json({ error: "Failed to delete slide" }, { status: 500 });
  }
}
