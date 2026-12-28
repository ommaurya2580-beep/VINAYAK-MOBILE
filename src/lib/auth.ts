import { cookies } from "next/headers";

const COOKIE_NAME = "vm_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export interface AdminSession {
  id: string;
  username: string;
  expires_at: string;
}

async function getD1(): Promise<D1Database | null> {
  try {
    const { env } = await import("cloudflare:workers");
    return (env as unknown as { DB?: D1Database }).DB ?? null;
  } catch {
    return null;
  }
}

export async function getAdminCredentials(): Promise<{
  username: string;
  password: string;
}> {
  let envUsername: string | undefined;
  let envPassword: string | undefined;
  try {
    const { env } = await import("cloudflare:workers");
    const e = env as unknown as Record<string, string | undefined>;
    envUsername = e.ADMIN_USERNAME;
    envPassword = e.ADMIN_PASSWORD;
  } catch {
    envUsername = process.env.ADMIN_USERNAME;
    envPassword = process.env.ADMIN_PASSWORD;
  }
  return {
    username: envUsername || "admin",
    password: envPassword || "",
  };
}

export async function createAdminSession(username: string): Promise<string> {
  const db = await getD1();
  const id = crypto.randomUUID();
  const now = new Date();
  const expires = new Date(now.getTime() + SESSION_TTL_MS);
  if (db) {
    await db
      .prepare(
        "INSERT INTO admin_sessions (id, username, expires_at, created_at) VALUES (?, ?, ?, ?)"
      )
      .bind(id, username, expires.toISOString(), now.toISOString())
      .run();
  }
  return id;
}

export async function verifyAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const db = await getD1();
  if (!db) return null;

  const row = await db
    .prepare("SELECT id, username, expires_at FROM admin_sessions WHERE id = ?")
    .bind(token)
    .first<AdminSession>();

  if (!row) return null;
  if (new Date(row.expires_at).getTime() <= Date.now()) {
    await db.prepare("DELETE FROM admin_sessions WHERE id = ?").bind(token).run();
    return null;
  }
  return row;
}

export async function deleteAdminSession(token: string): Promise<void> {
  const db = await getD1();
  if (!db || !token) return;
  await db.prepare("DELETE FROM admin_sessions WHERE id = ?").bind(token).run();
}

export { COOKIE_NAME, SESSION_TTL_MS };
