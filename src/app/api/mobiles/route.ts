import { NextRequest, NextResponse } from "next/server";
import { querySmartphones, SmartphoneFilterParams } from "@/lib/smartphones-repo";

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const catParam = sp.get("category");
    const category =
      catParam === "smartphone" || catParam === "keypad" ? catParam : "all";
    const isTruthy = (v: string | null) => v === "1" || v === "true";

    const params: SmartphoneFilterParams = {
      category,
      brand: sp.get("brand") ?? undefined,
      price: sp.get("price") ?? undefined,
      ram: sp.get("ram") ?? undefined,
      storage: sp.get("storage") ?? undefined,
      is5g: isTruthy(sp.get("is5g")),
      camera: sp.get("camera") ?? undefined,
      battery: sp.get("battery") ?? undefined,
      processor: sp.get("processor") ?? undefined,
      latest: isTruthy(sp.get("latest")),
      inStock: isTruthy(sp.get("inStock")),
      q: sp.get("q") ?? undefined,
      sort: (sp.get("sort") as SmartphoneFilterParams["sort"]) ?? "popular",
      page: Number(sp.get("page") ?? "1") || 1,
      limit: Number(sp.get("limit") ?? "24") || 24,
    };

    const result = await querySmartphones(params);
    return NextResponse.json({ success: true, ...result });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Failed to load smartphones",
      },
      { status: 500 }
    );
  }
}
