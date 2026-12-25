import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  session: { userId: 7, username: "owner" } as { userId: number; username: string } | null,
  owner: true,
  result: { ok: true, username: "nurse.x" } as
    | { ok: true; username: string }
    | { ok: false; reason?: string },
  calls: [] as Array<{ id: number; active: boolean }>,
  audits: [] as Array<Record<string, unknown>>,
}));

vi.mock("@/lib/admin-auth", () => ({
  getStaffSession: async () => h.session,
}));

vi.mock("@/lib/audit", () => ({
  recordAudit: async (input: Record<string, unknown>) => {
    h.audits.push(input);
  },
}));

vi.mock("@/lib/staff-users", () => ({
  isOwner: async () => h.owner,
  setStaffActive: async (id: number, active: boolean) => {
    h.calls.push({ id, active });
    return h.result;
  },
}));

import { PATCH } from "./route";

function patch(id: string, body: unknown) {
  return PATCH(
    new Request(`http://localhost/api/admin/staff/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    { params: Promise.resolve({ id }) },
  );
}

describe("PATCH /api/admin/staff/[id]", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "owner" };
    h.owner = true;
    h.result = { ok: true, username: "nurse.x" };
    h.calls = [];
    h.audits = [];
  });

  it("rejects unauthenticated callers and non-owners", async () => {
    h.session = null;
    expect((await patch("9", { active: false })).status).toBe(401);

    h.session = { userId: 7, username: "owner" };
    h.owner = false;
    expect((await patch("9", { active: false })).status).toBe(403);
    expect(h.calls).toHaveLength(0);
  });

  it("rejects malformed ids and non-boolean values", async () => {
    for (const id of ["abc", "0", "-2", ""]) {
      expect((await patch(id, { active: false })).status).toBe(400);
    }
    expect((await patch("9", { active: "no" })).status).toBe(400);
    expect((await patch("9", {})).status).toBe(400);
    expect((await patch("9", "{bad")).status).toBe(400);
    expect(h.calls).toHaveLength(0);
  });

  it("refuses to disable the signed-in account", async () => {
    const res = await patch("7", { active: false });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "cannot_disable_self" });
    expect(h.calls).toHaveLength(0);
  });

  it("enables or disables another account", async () => {
    const res = await patch("9", { active: false });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, id: 9, active: false });
    expect(h.calls).toEqual([{ id: 9, active: false }]);
  });

  it("surfaces not-found and last-owner guards", async () => {
    h.result = { ok: false, reason: "not_found" };
    expect((await patch("9", { active: false })).status).toBe(404);

    h.result = { ok: false, reason: "last_owner" };
    expect((await patch("9", { active: false })).status).toBe(409);
  });
});

describe("PATCH /api/admin/staff/[id] — audit trail", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "owner" };
    h.owner = true;
    h.result = { ok: true, username: "nurse.x" };
    h.calls = [];
    h.audits = [];
  });

  it("records who enabled and disabled an account", async () => {
    await patch("9", { active: false });
    await patch("9", { active: true });

    expect(h.audits.map((entry) => entry.action)).toEqual(["account_disabled", "account_enabled"]);
    expect(h.audits[0]).toMatchObject({ entityType: "staff", entityId: 9, entityRef: "nurse.x" });
    // The feed and the per-account history must read the same sentence.
    expect(h.audits[0]?.detail).toBe("access revoked");
    expect(h.audits[1]?.detail).toBe("access restored");
  });

  it("does not audit a refused change", async () => {
    h.owner = false;
    await patch("9", { active: false });
    expect(h.audits).toEqual([]);
  });
});
