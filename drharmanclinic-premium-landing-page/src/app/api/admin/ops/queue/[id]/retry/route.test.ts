import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  session: { userId: 7, username: "nurse.ahmed" } as { userId: number; username: string } | null,
  updateResult: [] as Array<Record<string, unknown>>,
  existing: null as { status: string } | null,
  sets: [] as Array<Record<string, unknown>>,
  audits: [] as Array<Record<string, unknown>>,
  dbThrows: false,
}));

vi.mock("@/lib/admin-auth", () => ({
  getStaffSession: () => Promise.resolve(h.session),
}));

vi.mock("@/lib/audit", () => ({
  recordAudit: async (input: Record<string, unknown>) => {
    h.audits.push(input);
  },
}));

vi.mock("@/db", () => ({
  getDb: () => {
    if (h.dbThrows) throw new Error("db down");
    const selectChain = {
      from: () => selectChain,
      where: () => selectChain,
      limit: async () => (h.existing ? [h.existing] : []),
    };
    const updateChain = {
      set: (values: Record<string, unknown>) => {
        h.sets.push(values);
        return updateChain;
      },
      where: () => updateChain,
      returning: async () => h.updateResult,
    };
    return { select: () => selectChain, update: () => updateChain };
  },
}));

import { POST } from "./route";

function retry(id: string) {
  return POST(new Request(`http://localhost/api/admin/ops/queue/${id}/retry`, { method: "POST" }), {
    params: Promise.resolve({ id }),
  });
}

describe("POST /api/admin/ops/queue/[id]/retry", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "nurse.ahmed" };
    h.updateResult = [{ id: 4, patientRef: "PT-4821" }];
    h.existing = { status: "failed" };
    h.sets = [];
    h.audits = [];
    h.dbThrows = false;
  });

  it("refuses anonymous callers", async () => {
    h.session = null;
    expect((await retry("4")).status).toBe(401);
    expect(h.sets).toEqual([]);
  });

  it("rejects a malformed id", async () => {
    expect((await retry("abc")).status).toBe(400);
    expect((await retry("0")).status).toBe(400);
  });

  it("re-queues a failed row and audits it", async () => {
    const response = await retry("4");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      ok: true,
      id: 4,
      patientRef: "PT-4821",
      status: "pending",
    });

    expect(h.sets).toEqual([{ status: "pending", attempts: 0, lastError: null }]);
    expect(h.audits).toHaveLength(1);
    expect(h.audits[0]).toMatchObject({
      entityType: "reminder",
      entityId: 4,
      entityRef: "PT-4821",
      action: "reminder_requeued",
      actor: "nurse.ahmed",
    });
  });

  it("refuses a row that is not failed", async () => {
    h.updateResult = [];
    h.existing = { status: "sent" };

    const response = await retry("4");
    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({ error: "not_retryable", status: "sent" });
    expect(h.audits).toEqual([]);
  });

  it("reports a missing row", async () => {
    h.updateResult = [];
    h.existing = null;

    const response = await retry("4");
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: "not_found" });
  });

  it("maps database failures to 500 without leaking details", async () => {
    h.dbThrows = true;
    const response = await retry("4");
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "server_error" });
  });
});
