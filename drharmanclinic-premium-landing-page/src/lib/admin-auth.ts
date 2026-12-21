import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Fail-closed admin authentication.
 * Requires ADMIN_PASSWORD (min 12 chars) in environment variables.
 * Optional ADMIN_SESSION_SECRET separates cookie signing from the password.
 * When unconfigured, /admin and all patient-data GET endpoints deny access.
 */

export const ADMIN_COOKIE = "dh_admin_session";
const TTL_SECONDS = 60 * 60 * 8; // 8 hours

function signingKey(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret) return secret;
  // Fallback kept for backward compatibility, but it means the password
  // itself signs cookies and sessions cannot be revoked independently.
  // Set ADMIN_SESSION_SECRET (see .env.example) in production.
  if (process.env.NODE_ENV === "production" && process.env.ADMIN_PASSWORD) {
    console.warn("ADMIN_SESSION_SECRET is not set — admin cookies are signed with ADMIN_PASSWORD. Set a separate secret.");
  }
  return process.env.ADMIN_PASSWORD || null;
}

export function isAdminConfigured(): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  return Boolean(pw && pw.length >= 12);
}

function sign(expires: number, key: string): string {
  // Mix a fingerprint of the current password into the signed payload so that
  // changing ADMIN_PASSWORD invalidates existing sessions even when
  // ADMIN_SESSION_SECRET is unchanged (the "password change = lockout" trap).
  // The password itself is never embedded — only an HMAC fingerprint.
  const pwFingerprint = createHmac("sha256", "dh-pw-fp")
    .update(process.env.ADMIN_PASSWORD ?? "")
    .digest("hex")
    .slice(0, 16);
  return createHmac("sha256", key).update(`admin:${expires}:${pwFingerprint}`).digest("hex");
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!isAdminConfigured() || !expected || !candidate) return false;
  const a = Buffer.from(candidate, "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function createAdminSession(): Promise<boolean> {
  const key = signingKey();
  if (!isAdminConfigured() || !key) return false;
  const exp = Math.floor(Date.now() / 1000) + TTL_SECONDS;
  const store = await cookies();
  store.set(ADMIN_COOKIE, `${exp}.${sign(exp, key)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL_SECONDS,
  });
  return true;
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const key = signingKey();
  if (!isAdminConfigured() || !key) return false;
  const store = await cookies();
  const raw = store.get(ADMIN_COOKIE)?.value;
  if (!raw) return false;
  const dot = raw.indexOf(".");
  if (dot <= 0) return false;
  const exp = Number(raw.slice(0, dot));
  const sig = raw.slice(dot + 1);
  if (!Number.isFinite(exp) || exp <= Math.floor(Date.now() / 1000) || !sig) return false;
  const expected = sign(exp, key);
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}
