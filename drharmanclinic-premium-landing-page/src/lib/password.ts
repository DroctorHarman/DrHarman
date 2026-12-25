import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * Password hashing for staff accounts.
 *
 * scrypt with a per-user random salt — no new dependencies, and far cheaper to
 * verify than to brute-force. Stored format: `scrypt$<salt b64>$<hash b64>`.
 */

const KEY_LENGTH = 32;
const SALT_BYTES = 16;
const SCHEME = "scrypt";

export const MIN_PASSWORD_LENGTH = 12;

export function hashPassword(password: string): string {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error("password_too_short");
  }
  const salt = randomBytes(SALT_BYTES);
  const derived = scryptSync(password, salt, KEY_LENGTH);
  return `${SCHEME}$${salt.toString("base64")}$${derived.toString("base64")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  if (typeof password !== "string" || typeof stored !== "string") return false;
  const [scheme, saltB64, hashB64] = stored.split("$");
  if (scheme !== SCHEME || !saltB64 || !hashB64) return false;

  const salt = Buffer.from(saltB64, "base64");
  const expected = Buffer.from(hashB64, "base64");
  if (salt.length === 0 || expected.length !== KEY_LENGTH) return false;
  // Reject non-canonical base64 (trailing junk decodes to the same bytes).
  if (expected.toString("base64") !== hashB64) return false;

  const actual = scryptSync(password, salt, KEY_LENGTH);
  if (actual.length !== expected.length) return false;
  return timingSafeEqual(actual, expected);
}
