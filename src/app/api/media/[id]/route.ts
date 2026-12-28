import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/smartphones-repo";

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const db = await getDB();
  if (!db) {
    return new NextResponse("Database unavailable", { status: 500 });
  }

  const { id } = await context.params;
  const row = await db
    .prepare("SELECT mime_type, data_base64 FROM media_assets WHERE id = ?")
    .bind(id)
    .first<{ mime_type: string; data_base64: string }>();

  if (!row) {
    return new NextResponse("Not found", { status: 404 });
  }

  const bytes = base64ToUint8Array(row.data_base64);
  return new NextResponse(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": row.mime_type,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
