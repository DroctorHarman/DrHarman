import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => {
  const jar = new Map<string, string>();
  return { jar, version: 1, active: true, dbThrows: false };
});

vi.mock("@/db", () => ({
  getDb: () => {
    if (h.dbThrows) throw new Error("db down");
    return {
      select: () => ({
        from: () => ({
          where: () => ({
            limit: async () => [{ tokenVersion: h.version, active: h.active }],
          }),
        }),
      }),
    };
  },
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => (h.jar.has(name) ? { name, value: h.jar.get(name)! } : undefined),
    set: (name: string, value: string) => void h.jar.set(name, value),
    delete: (name: string) => void h.jar.delete(name),
  }),
}));

const GOOD_PASSWORD = "correct-horse-battery-91";
const USER = { userId: 7, username: "nurse.ahmed" };

async function load() {
  return import("@/lib/admin-auth");
}

describe("admin-auth (fail-closed staff authentication)", () => {
  beforeEach(() => {
    h.jar.clear();
    h.version = 1;
    h.active = true;
    h.dbThrows = false;
    vi.stubEnv("ADMIN_PASSWORD", GOOD_PASSWORD);
    vi.stubEnv("ADMIN_SESSION_SECRET", "session-secret-abc123");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
  });

  it("verifies the bootstrap password with timing-safe comparison", async () => {
    const m = await load();
    expect(m.verifyAdminPassword(GOOD_PASSWORD)).toBe(true);
    expect(m.verifyAdminPassword("wrong-password-9999")).toBe(false);
    expect(m.verifyAdminPassword("")).toBe(false);
    expect(m.verifyAdminPassword("correct-horse-battery-9")).toBe(false);
  });

  it("fails closed when ADMIN_PASSWORD is missing or too short", async () => {
    const m = await load();
    vi.stubEnv("ADMIN_PASSWORD", "short");
    expect(m.isAdminConfigured()).toBe(false);
    expect(m.verifyAdminPassword("short")).toBe(false);
    expect(await m.createAdminSession(USER)).toBe(false);

    vi.stubEnv("ADMIN_PASSWORD", "");
    expect(m.isAdminConfigured()).toBe(false);
    expect(await m.createAdminSession(USER)).toBe(false);
  });

  it("round-trips the staff identity through a signed cookie", async () => {
    const m = await load();
    expect(await m.createAdminSession(USER)).toBe(true);
    expect(await m.getStaffSession()).toEqual(USER);
    expect(await m.isAdminAuthenticated()).toBe(true);

    await m.clearAdminSession();
    expect(await m.getStaffSession()).toBeNull();
    expect(await m.isAdminAuthenticated()).toBe(false);
  });

  it("encodes a unicode display name safely", async () => {
    const m = await load();
    const user = { userId: 3, username: "د.هێمن" };
    await m.createAdminSession(user);
    expect(await m.getStaffSession()).toEqual(user);
  });

  it("rejects a tampered signature", async () => {
    const m = await load();
    await m.createAdminSession(USER);
    const raw = h.jar.get(m.ADMIN_COOKIE)!;
    h.jar.set(m.ADMIN_COOKIE, `${raw.slice(0, raw.lastIndexOf(".") + 1)}deadbeef`);
    expect(await m.getStaffSession()).toBeNull();
  });

  it("rejects a tampered username", async () => {
    const m = await load();
    await m.createAdminSession(USER);
    const raw = h.jar.get(m.ADMIN_COOKIE)!;
    const parts = raw.split(".");
    parts[2] = Buffer.from("other.user", "utf8").toString("base64url");
    h.jar.set(m.ADMIN_COOKIE, parts.join("."));
    expect(await m.getStaffSession()).toBeNull();
  });

  it("rejects a tampered user id", async () => {
    const m = await load();
    await m.createAdminSession(USER);
    const raw = h.jar.get(m.ADMIN_COOKIE)!;
    const parts = raw.split(".");
    parts[1] = "999";
    h.jar.set(m.ADMIN_COOKIE, parts.join("."));
    expect(await m.getStaffSession()).toBeNull();
  });

  it("rejects malformed cookie values", async () => {
    const m = await load();
    for (const value of ["", "abc", "1.2", "1.2.3", "1.2.3.4.5", "x.y.z.w", "0.0.0.0"]) {
      h.jar.set(m.ADMIN_COOKIE, value);
      expect(await m.getStaffSession()).toBeNull();
    }
  });

  it("rejects an expired session", async () => {
    const m = await load();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T10:00:00Z"));
    await m.createAdminSession(USER);
    expect(await m.isAdminAuthenticated()).toBe(true);
    vi.setSystemTime(new Date("2026-01-01T19:00:00Z")); // TTL is 8h
    expect(await m.isAdminAuthenticated()).toBe(false);
  });

  it("changing ADMIN_PASSWORD invalidates existing sessions", async () => {
    const m = await load();
    await m.createAdminSession(USER);
    expect(await m.isAdminAuthenticated()).toBe(true);
    vi.stubEnv("ADMIN_PASSWORD", "another-good-password-77");
    expect(await m.isAdminAuthenticated()).toBe(false);
    expect(m.verifyAdminPassword("another-good-password-77")).toBe(true);
  });

  it("falls back to signing with ADMIN_PASSWORD when no session secret", async () => {
    vi.stubEnv("ADMIN_SESSION_SECRET", "");
    const m = await load();
    expect(await m.createAdminSession(USER)).toBe(true);
    expect(await m.getStaffSession()).toEqual(USER);
  });

  it("invalidates every session when the token version is bumped", async () => {
    const m = await load();
    await m.createAdminSession(USER);
    expect(await m.getStaffSession()).toEqual(USER);

    h.version = 2; // e.g. a password reset
    expect(await m.getStaffSession()).toBeNull();
    expect(await m.isAdminAuthenticated()).toBe(false);

    // A freshly issued session at the new version works again.
    await m.createAdminSession(USER);
    expect(await m.getStaffSession()).toEqual(USER);
  });

  it("rejects sessions for a disabled account", async () => {
    const m = await load();
    await m.createAdminSession(USER);
    expect(await m.getStaffSession()).toEqual(USER);

    h.active = false;
    expect(await m.getStaffSession()).toBeNull();
  });

  it("fails closed when the account table cannot be read", async () => {
    const m = await load();
    await m.createAdminSession(USER);
    h.dbThrows = true;
    expect(await m.getStaffSession()).toBeNull();
    expect(await m.createAdminSession(USER)).toBe(false);
  });

  it("binds an explicitly supplied token version into the cookie", async () => {
    const m = await load();
    expect(await m.createAdminSession(USER, 7)).toBe(true);
    expect(await m.getStaffSession()).toBeNull(); // stored version is 1, not 7
    h.version = 7;
    expect(await m.getStaffSession()).toEqual(USER);
  });

  it("refuses to sign a session for an unknown account", async () => {
    const m = await load();
    h.dbThrows = true;
    expect(await m.createAdminSession(USER)).toBe(false);
  });
});
