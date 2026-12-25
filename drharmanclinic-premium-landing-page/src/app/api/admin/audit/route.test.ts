import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  authed: true,
  limits: [] as number[],
  wheres: [] as Array<Record<string, unknown>>,
  eqValues: [] as unknown[],
  likePatterns: [] as string[],
  offsets: [] as number[],
  events: [
    {
      id: 5,
      entityType: "case",
      entityId: 41,
      entityRef: "SG-201",
      action: "stage_changed",
      detail: "consent: → complete",
      actor: "staff",
      createdAt: new Date("2026-12-24T09:00:00.000Z"),
    },
  ],
  fail: false,
}));

vi.mock("@/lib/admin-auth", () => ({
  isAdminAuthenticated: async () => h.authed,
}));

vi.mock("drizzle-orm", async (importOriginal) => {
  const actual = await importOriginal<typeof import("drizzle-orm")>();
  return {
    ...actual,
    eq: (column: unknown, value: unknown) => {
      h.eqValues.push(value);
      return { column, value };
    },
    ilike: (column: unknown, value: unknown) => {
      h.likePatterns.push(String(value));
      return { column, value };
    },
  };
});

vi.mock("@/db", () => ({
  getDb: () => {
    const chain = {
      where: (clause: Record<string, unknown>) => {
        h.wheres.push(clause);
        return chain;
      },
      limit: (limit: number) => {
        h.limits.push(limit);
        return chain;
      },
      offset: async (offset: number) => {
        h.offsets.push(offset);
        if (h.fail) throw new Error("database unreachable");
        return h.events;
      },
    };
    return {
      select: () => ({
        from: () => ({
          orderBy: () => chain,
        }),
      }),
    };
  },
}));

import { GET } from "./route";

function get(url = "http://localhost/api/admin/audit") {
  return GET(new Request(url));
}

describe("GET /api/admin/audit", () => {
  beforeEach(() => {
    h.authed = true;
    h.limits = [];
    h.wheres = [];
    h.eqValues = [];
    h.likePatterns = [];
    h.offsets = [];
    h.fail = false;
  });

  it("rejects unauthenticated staff", async () => {
    h.authed = false;
    expect((await get()).status).toBe(401);
    expect(h.limits).toHaveLength(0);
  });

  it("returns the recent operational events", async () => {
    const res = await get();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.events).toHaveLength(1);
    expect(body.events[0]).toMatchObject({ entityRef: "SG-201", action: "stage_changed" });
    expect(res.headers.get("cache-control")).toBe("private, no-store");
  });

  it("clamps the requested limit", async () => {
    await get("http://localhost/api/admin/audit?limit=9999");
    await get("http://localhost/api/admin/audit?limit=0");
    await get("http://localhost/api/admin/audit?limit=nope");
    expect(h.limits).toEqual([100, 1, 25]);
  });

  it("never returns clinical fields", async () => {
    const raw = JSON.stringify(await (await get()).json());
    expect(raw).not.toMatch(/notes|phone|fullName|patientName/i);
  });

  it("returns 500 without leaking internals", async () => {
    h.fail = true;
    const res = await get();
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "server_error" });
  });

  it("does not filter the database when no entity is requested", async () => {
    await get();
    expect(h.wheres).toHaveLength(0);
  });

  it("pages back with an offset", async () => {
    await get("http://localhost/api/admin/audit?offset=12");
    expect(h.offsets).toEqual([12]);
  });

  it("ignores a negative or junk offset", async () => {
    await get("http://localhost/api/admin/audit?offset=-5");
    await get("http://localhost/api/admin/audit?offset=nope");
    expect(h.offsets).toEqual([0, 0]);
  });

  it("caps an absurd offset", async () => {
    await get("http://localhost/api/admin/audit?offset=999999");
    expect(h.offsets).toEqual([10_000]);
  });

  it("narrows to a known entity type", async () => {
    await get("http://localhost/api/admin/audit?entity=case");
    expect(h.wheres).toHaveLength(1);
    // `eq()` is spied on so the value reaching the database can be asserted
    // without serialising the (circular) drizzle SQL object.
    expect(h.eqValues).toEqual(["case"]);
  });

  it("ignores an unknown entity type instead of querying with it", async () => {
    await get("http://localhost/api/admin/audit?entity=everything");
    expect(h.wheres).toHaveLength(0);
    expect(h.eqValues).toEqual([]);
  });

  it("searches reference, actor and detail without a filter", async () => {
    await get("http://localhost/api/admin/audit?q=PT-4821");
    expect(h.wheres).toHaveLength(1);
    // The term reaches the database as a LIKE pattern, not raw SQL.
    expect(h.likePatterns).toContain("%PT-4821%");
  });

  it("escapes LIKE wildcards so they cannot match everything", async () => {
    await get("http://localhost/api/admin/audit?q=100%25");
    expect(h.likePatterns).toContain("%100\\%%");
  });

  it("combines a search with the entity filter", async () => {
    await get("http://localhost/api/admin/audit?entity=case&q=SG-201");
    expect(h.wheres).toHaveLength(1);
    expect(h.eqValues).toEqual(["case"]);
    expect(h.likePatterns).toContain("%SG-201%");
  });

  it("ignores an empty search", async () => {
    await get("http://localhost/api/admin/audit?q=%20%20%20");
    expect(h.wheres).toHaveLength(0);
    expect(h.likePatterns).toEqual([]);
  });

  it("caps an over-long search term", async () => {
    await get(`http://localhost/api/admin/audit?q=${"a".repeat(200)}`);
    // One pattern per searched column, all capped to the same length.
    expect(h.likePatterns).toEqual([
      `%${"a".repeat(60)}%`,
      `%${"a".repeat(60)}%`,
      `%${"a".repeat(60)}%`,
    ]);
  });

  it("combines the entity filter with the clamped limit", async () => {
    await get("http://localhost/api/admin/audit?entity=reminder&limit=5000");
    expect(h.limits).toEqual([100]);
    expect(h.wheres).toHaveLength(1);
    expect(h.eqValues).toEqual(["reminder"]);
  });
});
