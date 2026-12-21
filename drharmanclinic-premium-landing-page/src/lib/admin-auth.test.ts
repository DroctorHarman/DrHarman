import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => {
  const jar = new Map<string, string>();
  return { jar };
});

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => (h.jar.has(name) ? { name, value: h.jar.get(name)! } : undefined),
    set: (name: string, value: string) => void h.jar.set(name, value),
    delete: (name: string) => void h.jar.delete(name),
  }),
}));

const GOOD_PASSWORD = "correct-horse-battery-91";

async function load() {
  return import("@/lib/admin-auth");
}

describe("admin-auth (fail-closed authentication)", () => {
  beforeEach(() => {
    h.jar.clear();
    vi.stubEnv("ADMIN_PASSWORD", GOOD_PASSWORD);
    vi.stubEnv("ADMIN_SESSION_SECRET", "session-secret-abc123");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
  });

  it("verifies the password with timing-safe comparison, rejects wrong ones", async () => {
    const m = await load();
    expect(m.verifyAdminPassword(GOOD_PASSWORD)).toBe(true);
    expect(m.verifyAdminPassword("wrong-password-9999")).toBe(false);
    expect(m.verifyAdminPassword("")).toBe(false);
    expect(m.verifyAdminPassword("correct-horse-battery-9")).toBe(false); // prefix
  });

  it("fails closed when ADMIN_PASSWORD is missing or shorter than 12 chars", async () => {
    const m = await load();
    vi.stubEnv("ADMIN_PASSWORD", "short");
    expect(m.isAdminConfigured()).toBe(false);
    expect(m.verifyAdminPassword("short")).toBe(false);
    expect(await m.createAdminSession()).toBe(false);

    vi.stubEnv("ADMIN_PASSWORD", "");
    expect(m.isAdminConfigured()).toBe(false);
    expect(await m.createAdminSession()).toBe(false);
  });

  it("creates a session that verifies, and logout clears it", async () => {
    const m = await load();
    expect(await m.createAdminSession()).toBe(true);
    expect(await m.isAdminAuthenticated()).toBe(true);
    await m.clearAdminSession();
    expect(await m.isAdminAuthenticated()).toBe(false);
  });

  it("rejects a tampered signature", async () => {
    const m = await load();
    await m.createAdminSession();
    const raw = h.jar.get(m.ADMIN_COOKIE)!;
    const dot = raw.indexOf(".");
    h.jar.set(m.ADMIN_COOKIE, `${raw.slice(0, dot + 1)}deadbeef`);
    expect(await m.isAdminAuthenticated()).toBe(false);
  });

  it("rejects an expired session", async () => {
    const m = await load();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T10:00:00Z"));
    await m.createAdminSession();
    expect(await m.isAdminAuthenticated()).toBe(true);
    vi.setSystemTime(new Date("2026-01-01T19:00:00Z")); // TTL is 8h
    expect(await m.isAdminAuthenticated()).toBe(false);
  });

  it("changing ADMIN_PASSWORD invalidates existing sessions (fingerprint in signature)", async () => {
    const m = await load();
    await m.createAdminSession();
    expect(await m.isAdminAuthenticated()).toBe(true);
    vi.stubEnv("ADMIN_PASSWORD", "another-good-password-77");
    expect(await m.isAdminAuthenticated()).toBe(false);
    expect(m.verifyAdminPassword("another-good-password-77")).toBe(true);
  });

  it("falls back to signing with ADMIN_PASSWORD when no session secret", async () => {
    vi.stubEnv("ADMIN_SESSION_SECRET", "");
    const m = await load();
    expect(await m.createAdminSession()).toBe(true);
    expect(await m.isAdminAuthenticated()).toBe(true);
  });
});
