import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  due: [] as Array<{
    id: number;
    patientRef: string;
    name: string;
    phone: string;
    followUpDateKey: string;
  }>,
  outbox: [] as Array<Record<string, unknown>>,
  enqueued: [] as Array<Record<string, unknown>>,
  updates: [] as Array<Record<string, unknown>>,
  delivered: true,
  fail: false,
}));

vi.mock("@/db", async () => {
  const schema = await vi.importActual<typeof import("@/db/schema")>("@/db/schema");
  return {
    getDb: () => ({
      select: () => ({
        from: (table: unknown) => {
          if (table === schema.patients) {
            return { where: () => ({ orderBy: () => ({ limit: async () => h.due }) }) };
          }
          const chain = {
            limit: async () => h.outbox,
            orderBy: () => ({ limit: async () => h.outbox }),
          };
          return { where: () => chain };
        },
      }),
      insert: () => ({
        values: (values: Record<string, unknown>) => ({
          onConflictDoNothing: async () => {
            if (h.fail) throw new Error("database unreachable");
            h.enqueued.push(values);
          },
        }),
      }),
      update: () => ({
        set: (values: Record<string, unknown>) => ({
          where: async () => {
            if (h.fail) throw new Error("database unreachable");
            h.updates.push(values);
          },
        }),
      }),
    }),
  };
});

vi.mock("@/lib/lead-alert", () => ({
  notifyFollowUpReminder: async () => h.delivered,
}));

import { GET } from "./route";

const SECRET = "cron-secret-abcdefghijklmnop";

function payload(id = 77) {
  return {
    type: "follow_up",
    reference: `FU-${id}`,
    patientRef: "PT-4821",
    fullName: "Hana Test",
    phone: "+9647500000000",
    dueDate: "2026-12-24",
    createdAt: "2026-12-24T07:00:00.000Z",
    source: "dr-harman.vercel.app",
  };
}

function run(query = "") {
  return GET(
    new Request(`http://localhost/api/cron/follow-ups${query}`, {
      headers: { Authorization: `Bearer ${SECRET}` },
    }),
  );
}

describe("GET /api/cron/follow-ups", () => {
  beforeEach(() => {
    h.due = [
      {
        id: 77,
        patientRef: "PT-4821",
        name: "Hana Test",
        phone: "+9647500000000",
        followUpDateKey: "2026-12-24",
      },
    ];
    h.outbox = [
      {
        id: 1,
        patientId: 77,
        patientRef: "PT-4821",
        dueDate: "2026-12-24",
        payload: payload(),
        status: "pending",
        attempts: 0,
        lastError: null,
        createdAt: new Date("2026-12-24T07:00:00Z"),
        sentAt: null,
      },
    ];
    h.enqueued = [];
    h.updates = [];
    h.delivered = true;
    h.fail = false;
    vi.stubEnv("CRON_SECRET", SECRET);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("is not configured when CRON_SECRET is missing", async () => {
    vi.stubEnv("CRON_SECRET", "");
    const res = await run();
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ error: "not_configured" });
  });

  it("rejects a wrong bearer token", async () => {
    const res = await GET(
      new Request("http://localhost/api/cron/follow-ups", {
        headers: { Authorization: "Bearer nope" },
      }),
    );
    expect(res.status).toBe(401);
    expect(h.enqueued).toHaveLength(0);
  });

  it("reports the due list and queue depth in dry-run mode without writing", async () => {
    const res = await run("?dryRun=1");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      ok: true,
      dryRun: true,
      due: 1,
      pending: 1,
      patients: [{ ref: "PT-4821", due: "2026-12-24" }],
    });
    expect(h.enqueued).toHaveLength(0);
    expect(h.updates).toHaveLength(0);
  });

  it("delivers queued reminders and marks them sent", async () => {
    const res = await run();
    expect(await res.json()).toEqual({ ok: true, due: 1, sent: 1, failed: 0 });
    expect(h.updates[0]).toMatchObject({ status: "sent", attempts: 1, lastError: null });
    expect(h.updates[0].sentAt).toBeInstanceOf(Date);
    expect(h.updates[1]).toHaveProperty("reminderSentAt");
  });

  it("keeps a failed delivery queued with an attempt count", async () => {
    h.delivered = false;
    const res = await run();
    expect(await res.json()).toEqual({ ok: false, due: 1, sent: 0, failed: 1 });
    expect(h.updates[0]).toMatchObject({ status: "pending", attempts: 1, lastError: "delivery failed" });
    expect(h.updates[0].sentAt).toBeNull();
    // The patient must not be stamped as reminded.
    expect(h.updates).toHaveLength(1);
  });

  it("fails a permanently invalid payload instead of retrying forever", async () => {
    h.outbox = [{ ...h.outbox[0], payload: { type: "other" } }];
    await run();
    expect(h.updates[0]).toMatchObject({ attempts: 1, lastError: "invalid payload" });
  });

  it("is a no-op when nobody is due and the queue is empty", async () => {
    h.due = [];
    h.outbox = [];
    const res = await run();
    expect(await res.json()).toEqual({ ok: true, due: 0, sent: 0, failed: 0 });
    expect(h.enqueued).toHaveLength(0);
  });

  it("returns 500 without leaking internals", async () => {
    h.fail = true;
    const res = await run();
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "server_error" });
  });
});
