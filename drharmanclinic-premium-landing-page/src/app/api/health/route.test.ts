import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  configured: false,
  channels: { telegram: false, webhook: false },
  fail: false,
}));

vi.mock("@/db", () => ({
  getDb: () => ({
    execute: async () => {
      if (h.fail) throw new Error("connect ECONNREFUSED 10.0.0.5:5432");
    },
  }),
}));

vi.mock("@/lib/admin-auth", () => ({
  isAdminConfigured: () => h.configured,
}));

vi.mock("@/lib/lead-alert", () => ({
  alertChannelsConfigured: () => h.channels,
}));

import { GET } from "./route";

describe("GET /api/health", () => {
  beforeEach(() => {
    h.configured = false;
    h.fail = false;
    h.channels = { telegram: false, webhook: false };
  });

  it("reports ok when the database answers", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.db).toBe("up");
    expect(body.alerts).toEqual({ telegram: false, webhook: false });
    expect(body.config.auth).toBe(false);
  });

  it("reports a coarse db failure class without leaking connection details", async () => {
    h.fail = true;
    const res = await GET();
    expect(res.status).toBe(500);
    const raw = JSON.stringify(await res.json());
    expect(raw).toContain('"ok":false');
    expect(raw).not.toMatch(/ECONNREFUSED|10\.0\.0\.5|postgres:\/\//);
  });

  it("never exposes secrets", async () => {
    h.configured = true;
    h.channels = { telegram: true, webhook: true };
    const raw = JSON.stringify(await (await GET()).json());
    expect(raw).not.toMatch(/bot\d+:|https?:\/\/|DATABASE_URL|ADMIN_PASSWORD/);
  });
});
