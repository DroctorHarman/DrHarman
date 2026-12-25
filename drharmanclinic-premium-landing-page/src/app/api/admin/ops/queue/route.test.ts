import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  session: { userId: 7, username: "nurse.ahmed" } as { userId: number; username: string } | null,
  rows: [] as Array<Record<string, unknown>>,
  total: 0,
  calls: [] as Array<{ status?: unknown; limit?: number; offset?: number }>,
  dbThrows: false,
}));

vi.mock("@/lib/admin-auth", () => ({
  getStaffSession: () => Promise.resolve(h.session),
}));

vi.mock("@/db", () => ({
  getDb: () => {
    if (h.dbThrows) throw new Error("db down");
    const call = { status: undefined as unknown, limit: undefined as number | undefined, offset: undefined as number | undefined };
    h.calls.push(call);

    const where = (status: unknown) => {
      call.status = status;
      return chain;
    };

    const chain = {
      where,
      orderBy: () => chain,
      limit: (value: number) => {
        call.limit = value;
        return chain;
      },
      offset: (value: number) => {
        call.offset = value;
        return Promise.resolve(h.rows);
      },
      then: (resolve: (value: unknown) => void) => resolve([{ total: h.total }]),
    };

    return { select: () => ({ from: () => ({ where }) }) };
  },
}));

vi.mock("drizzle-orm", async () => {
  const actual = await vi.importActual<typeof import("drizzle-orm")>("drizzle-orm");
  return { ...actual, eq: (column: unknown, value: unknown) => ({ column, value }) };
});

import { GET } from "./route";

function get(query = "") {
  return GET(new Request(`http://localhost/api/admin/ops/queue${query}`));
}

describe("GET /api/admin/ops/queue", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "nurse.ahmed" };
    h.rows = [];
    h.total = 0;
    h.calls = [];
    h.dbThrows = false;
  });

  it("refuses anonymous callers", async () => {
    h.session = null;
    const response = await get();
    expect(response.status).toBe(401);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
  });

  it("returns an empty page for an empty queue", async () => {
    const response = await get();
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ status: "pending", page: 1, pageSize: 10, total: 0, rows: [] });
  });

  it("defaults to the queued tab", async () => {
    await get();
    const body = await (await get()).json();
    expect(body.status).toBe("pending");
  });

  it("narrows by reference search", async () => {
    const body = await (await get("?q=PT-4821")).json();
    expect(body.search).toBe("PT-4821");
  });

  it("narrows by age floor", async () => {
    const body = await (await get("?minAgeHours=24")).json();
    expect(body.minAgeHours).toBe(24);
  });

  it("accepts a supported page size and clamps unknown ones", async () => {
    const ok = await (await get("?pageSize=25")).json();
    expect(ok.pageSize).toBe(25);

    const clamped = await (await get("?pageSize=999")).json();
    expect(clamped.pageSize).toBe(10);
  });

  it("maps rows and strips anything patient-identifying", async () => {
    h.total = 1;
    h.rows = [
      {
        id: 4,
        patientRef: "PT-4821",
        dueDate: "2026-12-24",
        status: "pending",
        attempts: 2,
        lastError: "telegram send failed",
        attemptsLog: [
          { at: "2026-12-23T06:00:00.000Z", ok: false, error: "delivery failed" },
          { at: "2026-12-23T06:05:00.000Z", ok: false, error: "delivery failed" },
        ],
        createdAt: new Date("2026-12-23T08:00:00.000Z"),
        sentAt: null,
        payload: { fullName: "Sara Test", phone: "+9647500000000" },
      },
    ];

    const body = await (await get()).json();
    expect(body.rows).toHaveLength(1);
    expect(body.rows[0]).toMatchObject({
      id: 4,
      patientRef: "PT-4821",
      dueDate: "2026-12-24",
      attempts: 2,
      lastError: "telegram send failed",
      sentAt: null,
    });
    expect(body.rows[0].attemptLog).toHaveLength(2);
    expect(body.rows[0].attemptLog[0]).toEqual({
      at: "2026-12-23T06:00:00.000Z",
      ok: false,
      error: "delivery failed",
    });
    expect(body.rows[0].createdAt).toBe("2026-12-23T08:00:00.000Z");

    const serialised = JSON.stringify(body);
    expect(serialised).not.toContain("Sara Test");
    expect(serialised).not.toContain("9647500000000");
    expect(serialised).not.toContain("payload");
  });

  it("drops malformed attempt history instead of returning it", async () => {
    h.rows = [
      {
        id: 7,
        patientRef: "PT-3",
        dueDate: "2026-12-24",
        status: "failed",
        attempts: 5,
        lastError: "delivery failed",
        attemptsLog: [
          { at: "2026-12-23T06:00:00.000Z", ok: false, error: "delivery failed" },
          { at: 5, ok: true, error: null },
          "garbage",
        ],
        createdAt: new Date("2026-12-23T08:00:00.000Z"),
        sentAt: null,
      },
    ];

    const body = await (await get("?status=failed")).json();
    expect(body.rows[0].attemptLog).toHaveLength(1);
    expect(body.rows[0].attemptLog[0].ok).toBe(false);
  });

  it("truncates an over-long delivery error", async () => {
    h.rows = [
      {
        id: 5,
        patientRef: "PT-1",
        dueDate: "2026-12-24",
        status: "failed",
        attempts: 5,
        lastError: "x".repeat(400),
        createdAt: new Date("2026-12-23T08:00:00.000Z"),
        sentAt: null,
      },
    ];

    const body = await (await get("?status=failed")).json();
    expect(body.rows[0].lastError).toHaveLength(160);
    expect(body.rows[0].lastError.endsWith("…")).toBe(true);
  });

  it("serialises the sent timestamp", async () => {
    h.rows = [
      {
        id: 6,
        patientRef: "PT-2",
        dueDate: "2026-12-20",
        status: "sent",
        attempts: 1,
        lastError: null,
        createdAt: new Date("2026-12-19T08:00:00.000Z"),
        sentAt: new Date("2026-12-20T06:00:00.000Z"),
      },
    ];

    const body = await (await get("?status=sent")).json();
    expect(body.rows[0].sentAt).toBe("2026-12-20T06:00:00.000Z");
    expect(body.rows[0].lastError).toBeNull();
  });

  it("maps database failures to 500 without leaking details", async () => {
    h.dbThrows = true;
    const response = await get();
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "server_error" });
  });
});
