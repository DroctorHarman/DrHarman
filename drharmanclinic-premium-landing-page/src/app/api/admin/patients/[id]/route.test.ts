import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  authed: true,
  sets: [] as Array<Record<string, unknown>>,
  returned: [{ id: 77, patientRef: "PT-4821", reminderEnabled: false }],
  fail: false,
  audits: [] as Array<Record<string, unknown>>,
}));

vi.mock("@/lib/admin-auth", () => ({
  isAdminAuthenticated: async () => h.authed,
  getStaffSession: async () => (h.authed ? { userId: 7, username: "nurse.ahmed" } : null),
}));

vi.mock("@/db", () => ({
  getDb: () => ({
    insert: () => ({
      values: async (values: Record<string, unknown>) => {
        h.audits.push(values);
      },
    }),
    update: () => {
      const chain = {
        set(values: Record<string, unknown>) {
          h.sets.push(values);
          return chain;
        },
        where() {
          return chain;
        },
        async returning() {
          if (h.fail) throw new Error("database unreachable");
          return h.returned;
        },
      };
      return chain;
    },
  }),
}));

import { PATCH } from "./route";

function patch(id: string, body: unknown) {
  return PATCH(
    new Request(`http://localhost/api/admin/patients/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    { params: Promise.resolve({ id }) },
  );
}

describe("PATCH /api/admin/patients/[id]", () => {
  beforeEach(() => {
    h.authed = true;
    h.sets = [];
    h.fail = false;
    h.audits = [];
    h.returned = [{ id: 77, patientRef: "PT-4821", reminderEnabled: false }];
  });

  it("rejects unauthenticated staff", async () => {
    h.authed = false;
    const res = await patch("77", { reminderEnabled: false });
    expect(res.status).toBe(401);
    expect(h.sets).toHaveLength(0);
  });

  it("rejects malformed ids", async () => {
    for (const id of ["abc", "7x", "0", "-1", ""]) {
      expect((await patch(id, { reminderEnabled: false })).status).toBe(400);
    }
    expect(h.sets).toHaveLength(0);
  });

  it("requires a boolean value", async () => {
    for (const body of [{ reminderEnabled: "false" }, { reminderEnabled: 1 }, {}, null]) {
      expect((await patch("77", body)).status).toBe(400);
    }
    expect(h.sets).toHaveLength(0);
  });

  it("writes only the reminder flag", async () => {
    const res = await patch("77", { reminderEnabled: false });
    expect(res.status).toBe(200);
    expect(h.sets[0]).toEqual({ reminderEnabled: false, updatedAt: expect.any(Date) });
    expect(h.sets[0]).not.toHaveProperty("name");
    expect(h.sets[0]).not.toHaveProperty("phone");
    expect(await res.json()).toEqual({ ok: true, id: 77, reminderEnabled: false });
  });

  it("records an audit entry for the reminder change", async () => {
    await patch("77", { reminderEnabled: false });
    expect(h.audits).toHaveLength(1);
    expect(h.audits[0]).toMatchObject({
      entityType: "patient",
      entityId: 77,
      entityRef: "PT-4821",
      action: "reminder_updated",
      detail: "muted",
    });
  });

  it("returns 404 for an unknown patient", async () => {
    h.returned = [];
    expect((await patch("999", { reminderEnabled: true })).status).toBe(404);
  });

  it("returns 500 without leaking internals", async () => {
    h.fail = true;
    const res = await patch("77", { reminderEnabled: true });
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "server_error" });
  });
});
