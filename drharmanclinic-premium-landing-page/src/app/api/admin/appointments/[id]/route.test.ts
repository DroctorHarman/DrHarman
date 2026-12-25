import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  authed: true,
  sets: [] as Array<Record<string, unknown>>,
  returned: [] as Array<{ id: number; pipelineStage: string }>,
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
    new Request(`http://localhost/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    { params: Promise.resolve({ id }) },
  );
}

describe("PATCH /api/admin/appointments/[id]", () => {
  beforeEach(() => {
    h.authed = true;
    h.sets = [];
    h.returned = [{ id: 12, pipelineStage: "reviewed" }];
    h.fail = false;
  });
    h.audits = [];

  it("rejects unauthenticated staff", async () => {
    h.authed = false;
    const res = await patch("12", { status: "reviewed" });
    expect(res.status).toBe(401);
    expect(h.sets).toHaveLength(0);
  });

  it("rejects malformed ids without touching the database", async () => {
    for (const id of ["abc", "12x", "0", "-3", ""]) {
      const res = await patch(id, { status: "reviewed" });
      expect(res.status).toBe(400);
    }
    expect(h.sets).toHaveLength(0);
  });

  it("rejects unknown or missing stages", async () => {
    for (const body of [{ status: "pending" }, { status: "hacked" }, {}, { status: null }]) {
      const res = await patch("12", body);
      expect(res.status).toBe(400);
    }
    expect(h.sets).toHaveLength(0);
  });

  it("rejects an unparseable body", async () => {
    const res = await patch("12", "{not json");
    expect(res.status).toBe(400);
  });

  it("persists only the pipeline stage", async () => {
    const res = await patch("12", { status: "confirmed" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, id: 12, pipelineStage: "reviewed" });
    expect(h.sets).toHaveLength(1);
    expect(h.sets[0]).toMatchObject({ pipelineStage: "confirmed" });
    expect(h.sets[0]).toHaveProperty("stageUpdatedAt");
    // The public booking status must never be rewritten by the dashboard.
    expect(h.sets[0]).not.toHaveProperty("status");
    expect(res.headers.get("cache-control")).toBe("private, no-store");
  });

  it("returns 404 when the row does not exist", async () => {
    h.returned = [];
    const res = await patch("999", { status: "reviewed" });
    expect(res.status).toBe(404);
  });

  it("returns 500 without leaking database internals", async () => {
    h.fail = true;
    const res = await patch("12", { status: "reviewed" });
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "server_error" });
  });
});
