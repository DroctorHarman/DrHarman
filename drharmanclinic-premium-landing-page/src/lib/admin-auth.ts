import { eq } from "drizzle-orm";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

import { getDb } from "@/db";
import { staffUsers } from "@/db/schema";

/**
 * Fail-closed staff authentication.
 *
 * Sessions are signed HMAC cookies that carry the staff user id and username,
 * so every dashboard write can be attributed to a named person.
 *
 * Cookie format: `<exp>.<userId>.<base64url(username)>.<hmac>`
 *
 * The account's `token_version` is bound into the HMAC but is not stored in the
 * cookie itself: `getStaffSession` reads the current version and re-signs, so
 * bumping it (a password reset, or disabling the account) invalidates every
 * session already issued. A missing row, an inactive account or an unreadable
 * database therefore fails closed.
 *
 * `ADMIN_PASSWORD` remains the bootstrap credential: it creates the first staff
 * account on the first successful login, and is ignored once accounts exist.
 * `ADMIN_SESSION_SECRET` should always be set in production.
 */

export const ADMIN_COOKIE = "dh_admin_session";
const TTL_SECONDS = 60 * 60 * 8; // 8 hours

function signingKey(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production" && process.env.ADMIN_PASSWORD) {
    console.warn("ADMIN_SESSION_SECRET is not set — staff cookies are signed with ADMIN_PASSWORD.");
  }
  return process.env.ADMIN_PASSWORD || null;
}

export function isAdminConfigured(): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  return Boolean(pw && pw.length >= 12);
}

/** HMAC fingerprint of the current password — changing it invalidates sessions. */
function passwordFingerprint(): string {
  return createHmac("sha256", "dh-pw-fp")
    .update(process.env.ADMIN_PASSWORD ?? "")
    .digest("hex")
    .slice(0, 16);
}

function sign(
  expires: number,
  userId: number,
  nameB64: string,
  tokenVersion: number,
  key: string,
): string {
  return createHmac("sha256", key)
    .update(`staff:${expires}:${userId}:${nameB64}:${tokenVersion}:${passwordFingerprint()}`)
    .digest("hex");
}

/**
 * Current session token version for an active account.
 *
 * Returns null for unknown, inactive or unreadable accounts — callers treat
 * that as "no session", so a database outage cannot leave stale cookies valid.
 */
async function activeTokenVersion(userId: number): Promise<number | null> {
  if (!Number.isInteger(userId) || userId <= 0) return null;
  try {
    const [row] = await getDb()
      .select({ tokenVersion: staffUsers.tokenVersion, active: staffUsers.active })
      .from(staffUsers)
      .where(eq(staffUsers.id, userId))
      .limit(1);
    if (!row || !row.active) return null;
    return row.tokenVersion;
  } catch {
    return null;
  }
}

export type StaffSession = {
  userId: number;
  username: string;
};

export async function createAdminSession(
  user: StaffSession,
  tokenVersion?: number,
): Promise<boolean> {
  const key = signingKey();
  if (!isAdminConfigured() || !key) return false;

  const version = tokenVersion ?? (await activeTokenVersion(user.userId));
  if (version === null) return false;

  const expires = Math.floor(Date.now() / 1000) + TTL_SECONDS;
  const nameB64 = Buffer.from(user.username, "utf8").toString("base64url");
  const value = `${expires}.${user.userId}.${nameB64}.${sign(expires, user.userId, nameB64, version, key)}`;

  const store = await cookies();
  store.set(ADMIN_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL_SECONDS,
  });
  return true;
}

export async function getStaffSession(): Promise<StaffSession | null> {
  const key = signingKey();
  if (!isAdminConfigured() || !key) return null;

  const raw = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!raw) return null;

  const parts = raw.split(".");
  if (parts.length !== 4) return null;
  const [expRaw, userRaw, nameB64, sig] = parts;

  const expires = Number(expRaw);
  const userId = Number(userRaw);
  if (!Number.isInteger(expires) || expires <= Math.floor(Date.now() / 1000)) return null;
  if (!Number.isInteger(userId) || userId <= 0) return null;
  if (!nameB64 || !sig) return null;

  const tokenVersion = await activeTokenVersion(userId);
  if (tokenVersion === null) return null;

  const expected = sign(expires, userId, nameB64, tokenVersion, key);
  if (sig.length !== expected.length) return null;
  if (!timingSafeEqual(Buffer.from(sig, "utf8"), Buffer.from(expected, "utf8"))) return null;

  const username = Buffer.from(nameB64, "base64url").toString("utf8");
  if (!username) return null;
  return { userId, username };
}

export async function isAdminAuthenticated(): Promise<boolean> {
  return (await getStaffSession()) !== null;
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

/** Bootstrap credential check — only used to create the first staff account. */
export function verifyAdminPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!isAdminConfigured() || !expected || !candidate) return false;
  const a = Buffer.from(candidate, "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}
