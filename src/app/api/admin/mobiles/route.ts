import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth";
import {
  createSmartphone,
  querySmartphones,
  SmartphoneUpsertInput,
} from "@/lib/smartphones-repo";

export async function GET(request: NextRequest) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const sp = request.nextUrl.searchParams;
  const result = await querySmartphones({
    brand: sp.get("brand") ?? undefined,
    q: sp.get("q") ?? undefined,
    sort: "latest",
    page: Number(sp.get("page") ?? "1") || 1,
    limit: Number(sp.get("limit") ?? "50") || 50,
  });

  return NextResponse.json({ success: true, ...result });
}

export async function POST(request: NextRequest) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as SmartphoneUpsertInput;
    if (!body.brand || !body.model || !body.slug || !body.price || !body.mrp) {
      return NextResponse.json(
        {
          success: false,
          error: "Brand, model, slug, price, and MRP are required.",
        },
        { status: 400 }
      );
    }

    const created = await createSmartphone(body);
    return NextResponse.json(
      { success: true, smartphone: created },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Failed to create smartphone",
      },
      { status: 500 }
    );
  }
}
