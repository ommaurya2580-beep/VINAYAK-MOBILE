import { NextRequest, NextResponse } from "next/server";
import {
  COOKIE_NAME,
  createAdminSession,
  getAdminCredentials,
  SESSION_TTL_MS,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
    };
    const creds = await getAdminCredentials();

    if (!creds.password) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Admin password is not configured on the server. Set ADMIN_PASSWORD secret first.",
        },
        { status: 503 }
      );
    }

    if (
      body.username?.trim() !== creds.username ||
      body.password !== creds.password
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = await createAdminSession(creds.username);
    const response = NextResponse.json({
      success: true,
      user: { username: creds.username },
    });

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/",
      maxAge: Math.floor(SESSION_TTL_MS / 1000),
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid login payload." },
      { status: 400 }
    );
  }
}
