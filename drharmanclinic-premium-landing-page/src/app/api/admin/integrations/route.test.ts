import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  configured: false,
  authed: false,
  channels: { telegram: true, webhook: false },
}));

vi.mock("@/lib/admin-auth", () => ({
  isAdminConfigured: () => h.configured,
  isAdminAuthenticated: async () => h.authed,
}));

vi.mock("@/lib/lead-alert", () => ({
  alertChannelsConfigured: () => h.channels,
}));

import { GET } from "./route";

describe("GET /api/admin/integrations", () => {
  beforeEach(() => {
    h.configured = false;
    h.authed = false;
    h.channels = { telegram: true, webhook: false };
  });

  it("is readable in demo mode (no admin password configured)", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    const body = await res.json();
    expect(Object.keys(body).sort()).toEqual([
      "adminAuth",
      "database",
      "siteUrl",
      "telegram",
      "webhook",
    ]);
    for (const value of Object.values(body)) expect(typeof value).toBe("boolean");
  });

  it("requires the staff session once admin auth is configured", async () => {
    h.configured = true;
    h.authed = false;
    expect((await GET()).status).toBe(401);

    h.authed = true;
    expect((await GET()).status).toBe(200);
  });

  it("reports channel configuration without leaking secrets", async () => {
    const body = await (await GET()).json();
    expect(body.telegram).toBe(true);
    expect(body.webhook).toBe(false);
    expect(JSON.stringify(body)).not.toMatch(/bot[0-9]+:|https?:\/\//i);
  });
});
