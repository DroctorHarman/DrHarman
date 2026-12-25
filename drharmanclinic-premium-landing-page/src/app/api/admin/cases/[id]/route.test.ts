import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  authed: true,
  sets: [] as Array<Record<string, unknown>>,
  returned: [
    {
      id: 41,
      caseRef: "SG-201",
      stagePreOp: "complete",
      stageConsent: "in_progress",
      stageTheatre: "pending",
      stageFollowUp: "pending",
    },
  ],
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
    new Request(`http://localhost/api/admin/cases/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    { params: Promise.resolve({ id }) },
  );
}

describe("PATCH /api/admin/cases/[id]", () => {
  beforeEach(() => {
    h.authed = true;
    h.sets = [];
    h.fail = false;
    h.audits = [];
    h.returned = [
      {
        id: 41,
        caseRef: "SG-201",
        stagePreOp: "complete",
        stageConsent: "in_progress",
        stageTheatre: "pending",
        stageFollowUp: "pending",
      },
    ];
  });

  it("rejects unauthenticated staff", async () => {
    h.authed = false;
    const res = await patch("41", { stage: "consent", value: "complete" });
    expect(res.status).toBe(401);
    expect(h.sets).toHaveLength(0);
  });

  it("rejects malformed ids", async () => {
    for (const id of ["abc", "4x", "0", "-1", ""]) {
      expect((await patch(id, { stage: "consent", value: "complete" })).status).toBe(400);
    }
    expect(h.sets).toHaveLength(0);
  });

  it("rejects unknown stages and states", async () => {
    for (const body of [
      { stage: "status", value: "complete" },
      { stage: "consent", value: "done" },
      { stage: "consent" },
      { value: "complete" },
      {},
    ]) {
      expect((await patch("41", body)).status).toBe(400);
    }
    expect(h.sets).toHaveLength(0);
  });

  it("writes exactly one stage column", async () => {
    const res = await patch("41", { stage: "consent", value: "complete" });
    expect(res.status).toBe(200);
    expect(h.sets[0]).toEqual({ stageConsent: "complete", updatedAt: expect.any(Date) });
    expect(h.sets[0]).not.toHaveProperty("stagePreOp");
    expect(h.sets[0]).not.toHaveProperty("patientName");
    expect(res.headers.get("cache-control")).toBe("private, no-store");
  });

  it("records an audit entry for the stage change", async () => {
    await patch("41", { stage: "consent", value: "complete" });
    expect(h.audits).toHaveLength(1);
    expect(h.audits[0]).toMatchObject({
      entityType: "case",
      entityId: 41,
      entityRef: "SG-201",
      action: "stage_changed",
      detail: "consent: → complete",
    });
  });

  it("returns the full stage map after the update", async () => {
    const res = await patch("41", { stage: "theatre", value: "in_progress" });
    expect(await res.json()).toEqual({
      ok: true,
      id: 41,
      stages: { preOp: "complete", consent: "in_progress", theatre: "pending", followUp: "pending" },
    });
  });

  it("returns 404 when the case does not exist", async () => {
    h.returned = [];
    expect((await patch("999", { stage: "consent", value: "complete" })).status).toBe(404);
  });

  it("returns 500 without leaking internals", async () => {
    h.fail = true;
    const res = await patch("41", { stage: "consent", value: "complete" });
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "server_error" });
  });
});
