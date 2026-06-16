import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";

const slideSchema = z.object({
  eyebrow: z.string().default(""),
  headlineLine1: z.string().min(1, "Headline line 1 is required"),
  headlineLine2: z.string().default(""),
  headlineLine3: z.string().default(""),
  highlightLine: z.number().int().min(0).max(2).default(1),
  subtitle: z.string().default(""),
  primaryBtnText: z.string().min(1, "Primary button text is required"),
  primaryBtnHref: z.string().min(1, "Primary button link is required"),
  secondaryBtnText: z.string().optional().nullable(),
  secondaryBtnHref: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  imagePublicId: z.string().optional().nullable(),
  imageAlt: z.string().default(""),
  trust: z.string().default(""),
  stat: z.string().default(""),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return null;
  }
  return session;
}

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const slides = await db.heroSlide.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json(slides);
}

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  try {
    const body = await req.json();
    const data = slideSchema.parse(body);
    const slide = await db.heroSlide.create({ data });
    return NextResponse.json(slide, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues }, { status: 400 });
    }
    console.error("[POST /api/admin/hero-slides]", err);
    return NextResponse.json({ error: "Failed to create slide" }, { status: 500 });
  }
}
