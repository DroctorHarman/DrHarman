import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  session: { userId: 7, username: "nurse.ahmed" } as { userId: number; username: string } | null,
  requestRows: [] as unknown[],
  caseRows: [] as unknown[],
  outboxRows: [] as unknown[],
  dbThrows: false,
}));

vi.mock("@/lib/admin-auth", () => ({
  getStaffSession: () => Promise.resolve(h.session),
}));

vi.mock("@/db", () => ({
  getDb: () => {
    if (h.dbThrows) throw new Error("db down");
    const rows = [h.requestRows, h.caseRows, h.outboxRows];
    let index = 0;
    const next = () => rows[index++];
    const builder = () => {
      const chain = {
        from: () => chain,
        orderBy: () => chain,
        limit: () => Promise.resolve(next()),
      };
      return chain;
    };
    return { select: () => builder() };
  },
}));

import { GET } from "./route";

function jsonOf(response: Response) {
  return response.json() as Promise<Record<string, unknown>>;
}

describe("GET /api/admin/ops", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "nurse.ahmed" };
    h.requestRows = [];
    h.caseRows = [];
    h.outboxRows = [];
    h.dbThrows = false;
  });

  it("refuses anonymous callers", async () => {
    h.session = null;
    const response = await GET();
    expect(response.status).toBe(401);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
  });

  it("returns an empty summary for an empty clinic", async () => {
    const response = await GET();
    expect(response.status).toBe(200);
    const body = await jsonOf(response);
    expect(body.queue).toMatchObject({ pending: 0, sent: 0, failed: 0, retryable: 0, exhausted: 0 });
    expect(body.staleRequests).toMatchObject({ count: 0 });
    expect(body.staleCases).toMatchObject({ count: 0 });
    expect(typeof body.generatedAt).toBe("string");
  });

  it("summarises queued reminders, stale requests and stale cases", async () => {
    const old = new Date(Date.now() - 40 * 3_600_000).toISOString();
    h.outboxRows = [
      { status: "pending", attempts: 0, createdAt: old },
      { status: "failed", attempts: 5, createdAt: old },
    ];
    h.requestRows = [{ status: "new", createdAt: old }];
    h.caseRows = [{ followUpDate: "2026-12-01", stageFollowUp: "pending" }];

    const body = await jsonOf(await GET());

    expect(body.queue).toMatchObject({ pending: 1, failed: 1, retryable: 1, exhausted: 1 });
    expect(body.staleRequests).toMatchObject({ count: 1 });
    expect(body.staleCases).toMatchObject({ count: 1 });
  });

  it("never includes patient-identifying fields", async () => {
    h.requestRows = [{ status: "new", createdAt: new Date().toISOString() }];
    const body = await jsonOf(await GET());

    const serialised = JSON.stringify(body);
    expect(serialised).not.toContain("patientName");
    expect(serialised).not.toContain("phone");
    expect(serialised).not.toContain("note");
  });

  it("maps database failures to 500 without leaking details", async () => {
    h.dbThrows = true;
    const response = await GET();
    expect(response.status).toBe(500);
    expect(await jsonOf(response)).toEqual({ error: "server_error" });
  });
});
