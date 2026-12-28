import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth";
import { getDB } from "@/lib/smartphones-repo";

const MAX_BYTES = 1_500_000;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export async function POST(request: NextRequest) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const db = await getDB();
  if (!db) {
    return NextResponse.json(
      { success: false, error: "Database binding unavailable." },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, error: "Missing image file." },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          success: false,
          error: "Only JPEG, PNG, WebP, or AVIF images are allowed.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Image must be 1.5 MB or smaller for fast web loading.",
        },
        { status: 400 }
      );
    }

    const buffer = await file.arrayBuffer();
    const base64 = arrayBufferToBase64(buffer);
    const id = crypto.randomUUID();
    const now = new Date().toISOString();

    await db
      .prepare(
        "INSERT INTO media_assets (id, filename, mime_type, data_base64, created_at) VALUES (?, ?, ?, ?, ?)"
      )
      .bind(id, file.name, file.type, base64, now)
      .run();

    return NextResponse.json({
      success: true,
      id,
      url: `/api/media/${id}`,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Upload failed",
      },
      { status: 500 }
    );
  }
}
