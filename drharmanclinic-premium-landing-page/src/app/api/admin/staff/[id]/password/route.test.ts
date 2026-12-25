import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  session: { userId: 7, username: "owner" } as { userId: number; username: string } | null,
  owner: true,
  result: { ok: true, username: "nurse.x" } as
    | { ok: true; username: string }
    | { ok: false; reason: string },
  updateInput: null as { id: number; password: string } | null,
  audits: [] as Array<Record<string, unknown>>,
}));

vi.mock("@/lib/admin-auth", () => ({
  getStaffSession: async () => h.session,
}));

vi.mock("@/lib/staff-users", () => ({
  isOwner: async () => h.owner,
  updateStaffPassword: async (id: number, password: string) => {
    h.updateInput = { id, password };
    return h.result;
  },
}));

vi.mock("@/lib/audit", () => ({
  recordAudit: async (input: Record<string, unknown>) => {
    h.audits.push(input);
  },
}));

import { POST } from "./route";

function reset(id: string, body: unknown) {
  return POST(
    new Request(`http://localhost/api/admin/staff/${id}/password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    { params: Promise.resolve({ id }) },
  );
}

describe("POST /api/admin/staff/[id]/password", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "owner" };
    h.owner = true;
    h.result = { ok: true, username: "nurse.x" };
    h.updateInput = null;
    h.audits = [];
  });

  it("rejects unauthenticated callers", async () => {
    h.session = null;
    expect((await reset("9", { password: "long-enough-pass" })).status).toBe(401);
    expect(h.updateInput).toBeNull();
  });

  it("rejects non-owners without touching the password", async () => {
    h.owner = false;
    const response = await reset("9", { password: "long-enough-pass" });
    expect(response.status).toBe(403);
    expect(h.updateInput).toBeNull();
    expect(h.audits).toEqual([]);
  });

  it("rejects a malformed id", async () => {
    expect((await reset("abc", { password: "long-enough-pass" })).status).toBe(400);
    expect((await reset("0", { password: "long-enough-pass" })).status).toBe(400);
  });

  it("rejects an unparseable body", async () => {
    expect((await reset("9", "{not json")).status).toBe(400);
  });

  it("rejects a missing or non-string password", async () => {
    expect((await reset("9", {})).status).toBe(400);
    expect((await reset("9", { password: 123456789012 })).status).toBe(400);
  });

  it("rejects a password shorter than the minimum", async () => {
    const response = await reset("9", { password: "short" });
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "password_too_short" });
    expect(h.updateInput).toBeNull();
  });

  it("updates the hash for an existing account and audits it", async () => {
    const response = await reset("9", { password: "a-long-enough-pass" });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, id: 9, username: "nurse.x" });
    expect(h.updateInput).toEqual({ id: 9, password: "a-long-enough-pass" });

    expect(h.audits).toHaveLength(1);
    expect(h.audits[0]).toMatchObject({
      entityType: "staff",
      entityId: 9,
      entityRef: "nurse.x",
      action: "password_reset",
      actor: "owner",
      detail: "password replaced; existing sessions revoked",
    });
  });

  it("never writes the password into the audit trail", async () => {
    await reset("9", { password: "a-long-enough-pass" });
    const serialised = JSON.stringify(h.audits);
    expect(serialised).not.toContain("a-long-enough-pass");
  });

  it("returns 404 for a missing account", async () => {
    h.result = { ok: false, reason: "not_found" };
    const response = await reset("9", { password: "a-long-enough-pass" });
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: "not_found" });
    expect(h.audits).toEqual([]);
  });

  it("maps unexpected failures to 500 without leaking details", async () => {
    h.result = { ok: false, reason: "boom" };
    const response = await reset("9", { password: "a-long-enough-pass" });
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "server_error" });
  });
});
