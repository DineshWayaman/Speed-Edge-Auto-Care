import { NextRequest, NextResponse } from "next/server";
import { writeFile, unlink } from "fs/promises";
import path from "path";
import { auth } from "@/auth";
import { nanoid } from "nanoid";

const ALLOWED_FOLDERS = ["products", "hero"] as const;
type UploadFolder = (typeof ALLOWED_FOLDERS)[number];

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

function getFolder(req: NextRequest): UploadFolder {
  const folder = req.nextUrl.searchParams.get("folder") ?? "products";
  return (ALLOWED_FOLDERS as readonly string[]).includes(folder)
    ? (folder as UploadFolder)
    : "products";
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const folder = getFolder(req);
  const uploadsDir = path.join(process.cwd(), "public", "uploads", folder);

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
    }
    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json({ error: "File too large (max 10 MB)" }, { status: 400 });
    }

    const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
    const filename = `${nanoid()}.${ext}`;
    const filepath = path.join(uploadsDir, filename);

    const bytes = await file.arrayBuffer();
    await writeFile(filepath, Buffer.from(bytes));

    return NextResponse.json({
      url: `/uploads/${folder}/${filename}`,
      publicId: filename,
      folder,
    });
  } catch (err) {
    console.error("[POST /api/admin/upload]", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const folder = getFolder(req);
  const uploadsDir = path.join(process.cwd(), "public", "uploads", folder);

  try {
    const { publicId } = await req.json() as { publicId?: string };
    if (!publicId || publicId.includes("/") || publicId.includes("..")) {
      return NextResponse.json({ error: "Invalid publicId" }, { status: 400 });
    }

    const filepath = path.join(uploadsDir, publicId);
    await unlink(filepath).catch(() => {});

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /api/admin/upload]", err);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
