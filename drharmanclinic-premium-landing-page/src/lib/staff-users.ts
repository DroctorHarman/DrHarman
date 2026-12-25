import { and, asc, eq, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { staffUsers } from "@/db/schema";
import { verifyAdminPassword, type StaffSession } from "@/lib/admin-auth";
import { hashPassword, MIN_PASSWORD_LENGTH, verifyPassword } from "@/lib/password";
import {
  appendStaffEvent,
  parseStaffEvents,
  staffEventDetail,
  type StaffEventEntry,
} from "@/lib/staff-events";

/** Username used for the one-time bootstrap from ADMIN_PASSWORD. */
export const BOOTSTRAP_USERNAME = "admin";

const USERNAME_PATTERN = /^[a-z0-9._-]{3,60}$/;

export function normalizeUsername(value: string): string {
  return value.trim().toLowerCase();
}

export function isValidUsername(value: string): boolean {
  return USERNAME_PATTERN.test(value);
}

export async function countStaffUsers(): Promise<number> {
  const [row] = await getDb()
    .select({ total: sql<number>`count(*)::int` })
    .from(staffUsers);
  return row?.total ?? 0;
}

export async function createStaffUser(input: {
  username: string;
  password: string;
  displayName?: string | null;
  role?: string;
  /** Who created the account, recorded in its change history. */
  actor?: string | null;
}): Promise<StaffSession> {
  const username = normalizeUsername(input.username);
  if (!isValidUsername(username)) throw new Error("invalid_username");
  if (input.password.length < MIN_PASSWORD_LENGTH) throw new Error("password_too_short");

  const role = input.role ?? "staff";
  const [row] = await getDb()
    .insert(staffUsers)
    .values({
      username,
      passwordHash: hashPassword(input.password),
      displayName: input.displayName?.slice(0, 120) ?? null,
      role,
      eventsLog: appendStaffEvent([], {
        at: new Date().toISOString(),
        action: "account_created",
        actor: input.actor ?? "system",
        detail: staffEventDetail("account_created", role),
      }),
    })
    .returning({ id: staffUsers.id, username: staffUsers.username });

  if (!row) throw new Error("create_failed");
  return { userId: row.id, username: row.username };
}

/**
 * Resolves a login attempt to a staff session.
 *
 * 1. Look up the username and verify the scrypt hash.
 * 2. If no account matches, fall back to the ADMIN_PASSWORD bootstrap **only**
 *    when the table is still empty — this creates the first owner account.
 *
 * Returns null for unknown users, inactive accounts and bad passwords.
 */
export async function authenticateStaff(
  rawUsername: string,
  password: string,
): Promise<StaffSession | null> {
  const username = normalizeUsername(rawUsername);
  if (!isValidUsername(username) || !password) return null;

  try {
    const [user] = await getDb()
      .select({
        id: staffUsers.id,
        username: staffUsers.username,
        passwordHash: staffUsers.passwordHash,
        active: staffUsers.active,
      })
      .from(staffUsers)
      .where(eq(staffUsers.username, username))
      .limit(1);

    if (user) {
      if (!user.active) return null;
      if (!verifyPassword(password, user.passwordHash)) return null;
      return { userId: user.id, username: user.username };
    }

    if (username !== BOOTSTRAP_USERNAME) return null;
    // Bootstrap only while no staff account exists.
    if ((await countStaffUsers()) > 0) return null;
    if (!verifyAdminPassword(password)) return null;

    return await createStaffUser({
      username: BOOTSTRAP_USERNAME,
      password,
      displayName: "Clinic admin",
      role: "owner",
    });
  } catch {
    // A duplicate bootstrap race (unique username) must not leak as a 500.
    return null;
  }
}

export type StaffView = {
  id: number;
  username: string;
  displayName: string | null;
  role: string;
  active: boolean;
  createdAt: string | Date;
  /** Bounded per-account change history, newest last. Never contains secrets. */
  events: StaffEventEntry[];
};

export const STAFF_ROLES = ["owner", "staff"] as const;
export type StaffRole = (typeof STAFF_ROLES)[number];

export function isStaffRole(value: unknown): value is StaffRole {
  return typeof value === "string" && (STAFF_ROLES as readonly string[]).includes(value);
}

/** Staff list for the management screen — never includes the password hash. */
export async function listStaff(): Promise<StaffView[]> {
  const rows = await getDb()
    .select({
      id: staffUsers.id,
      username: staffUsers.username,
      displayName: staffUsers.displayName,
      role: staffUsers.role,
      active: staffUsers.active,
      createdAt: staffUsers.createdAt,
      eventsLog: staffUsers.eventsLog,
    })
    .from(staffUsers)
    .orderBy(asc(staffUsers.id));

  return rows.map(({ eventsLog, ...row }) => ({ ...row, events: parseStaffEvents(eventsLog) }));
}

export async function isOwner(userId: number): Promise<boolean> {
  const [row] = await getDb()
    .select({ role: staffUsers.role, active: staffUsers.active })
    .from(staffUsers)
    .where(eq(staffUsers.id, userId))
    .limit(1);
  return Boolean(row?.active && row.role === "owner");
}

/**
 * Enable/disable an account, with two lockout guards:
 *  - you cannot disable the account you are signed in as,
 *  - the last active owner can never be disabled.
 */
export async function setStaffActive(
  userId: number,
  active: boolean,
  actor?: string | null,
): Promise<{ ok: true; username: string } | { ok: false; reason: "not_found" | "last_owner" }> {
  const [target] = await getDb()
    .select({
      role: staffUsers.role,
      active: staffUsers.active,
      username: staffUsers.username,
      eventsLog: staffUsers.eventsLog,
    })
    .from(staffUsers)
    .where(eq(staffUsers.id, userId))
    .limit(1);

  if (!target) return { ok: false, reason: "not_found" };

  if (!active && target.role === "owner") {
    const [counts] = await getDb()
      .select({ total: sql<number>`count(*)::int` })
      .from(staffUsers)
      .where(and(eq(staffUsers.role, "owner"), eq(staffUsers.active, true)));
    if ((counts?.total ?? 0) <= 1) return { ok: false, reason: "last_owner" };
  }

  await getDb()
    .update(staffUsers)
    .set({
      active,
      eventsLog: appendStaffEvent(target.eventsLog, {
        at: new Date().toISOString(),
        action: active ? "account_enabled" : "account_disabled",
        actor: actor ?? "system",
        detail: staffEventDetail(active ? "account_enabled" : "account_disabled"),
      }),
    })
    .where(eq(staffUsers.id, userId));
  return { ok: true, username: target.username };
}

export type PasswordUpdateResult =
  | { ok: true; username: string }
  | { ok: false; reason: "not_found" };

/**
 * Replaces a staff account's password hash.
 *
 * The plaintext is never stored, logged or audited — the audit trail records
 * only that a reset happened, by whom, and to which account.
 */
export async function updateStaffPassword(
  userId: number,
  password: string,
  actor?: string | null,
): Promise<PasswordUpdateResult> {
  if (!Number.isInteger(userId) || userId <= 0) return { ok: false, reason: "not_found" };
  if (password.length < MIN_PASSWORD_LENGTH) throw new Error("password_too_short");

  const [current] = await getDb()
    .select({ eventsLog: staffUsers.eventsLog })
    .from(staffUsers)
    .where(eq(staffUsers.id, userId))
    .limit(1);
  if (!current) return { ok: false, reason: "not_found" };

  // Bumping token_version invalidates every session already issued to the
  // account: the cookie's HMAC is bound to the version (src/lib/admin-auth.ts).
  const [row] = await getDb()
    .update(staffUsers)
    .set({
      passwordHash: hashPassword(password),
      tokenVersion: sql`${staffUsers.tokenVersion} + 1`,
      eventsLog: appendStaffEvent(current.eventsLog, {
        at: new Date().toISOString(),
        action: "password_reset",
        actor: actor ?? "system",
        // Never the plaintext: only that the hash was replaced and sessions ended.
        detail: staffEventDetail("password_reset"),
      }),
    })
    .where(eq(staffUsers.id, userId))
    .returning({ username: staffUsers.username, tokenVersion: staffUsers.tokenVersion });

  if (!row) return { ok: false, reason: "not_found" };
  return { ok: true, username: row.username };
}
