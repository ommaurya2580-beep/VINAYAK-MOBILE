import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth";
import {
  deleteSmartphone,
  getSmartphoneById,
  SmartphoneUpsertInput,
  updateSmartphone,
} from "@/lib/smartphones-repo";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const smartphone = await getSmartphoneById(id);
  if (!smartphone) {
    return NextResponse.json(
      { success: false, error: "Smartphone not found" },
      { status: 404 }
    );
  }
  return NextResponse.json({ success: true, smartphone });
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as SmartphoneUpsertInput;
    const updated = await updateSmartphone(id, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Smartphone not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, smartphone: updated });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Failed to update smartphone",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const deleted = await deleteSmartphone(id);
  if (!deleted) {
    return NextResponse.json(
      { success: false, error: "Smartphone not found" },
      { status: 404 }
    );
  }
  return NextResponse.json({ success: true });
}
