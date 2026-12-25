import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  authed: true,
  appointments: [] as Array<{ service: string; pipelineStage: string; createdAt: Date }>,
  cases: [] as Array<{ procedure: string }>,
  fail: false,
}));

vi.mock("@/lib/admin-auth", () => ({
  isAdminAuthenticated: async () => h.authed,
}));

vi.mock("@/db", async () => {
  const schema = await vi.importActual<typeof import("@/db/schema")>("@/db/schema");
  return {
    getDb: () => ({
      select: () => {
        let source: "appointments" | "cases" = "appointments";
        const chain = {
          from(table: unknown) {
            source = table === schema.appointments ? "appointments" : "cases";
            return chain;
          },
          async limit() {
            if (h.fail) throw new Error("database unreachable");
            return source === "appointments" ? h.appointments : h.cases;
          },
        };
        return chain;
      },
    }),
  };
});

import { GET } from "./route";

describe("GET /api/admin/analytics", () => {
  beforeEach(() => {
    h.authed = true;
    h.fail = false;
    h.appointments = [
      { service: "Gallbladder & Bile Duct", pipelineStage: "confirmed", createdAt: new Date() },
      { service: "Gallbladder & Bile Duct", pipelineStage: "new", createdAt: new Date() },
    ];
    h.cases = [{ procedure: "ogd" }, { procedure: "colonoscopy" }];
  });

  it("rejects unauthenticated staff", async () => {
    h.authed = false;
    const res = await GET();
    expect(res.status).toBe(401);
    expect(res.headers.get("cache-control")).toBe("private, no-store");
  });

  it("aggregates the dashboard shape from database rows", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.live).toBe(true);
    expect(body.analytics.conditionDemand).toEqual([
      { condition: "gallbladder", requests: 2, conversion: 50 },
    ]);
    expect(body.analytics.funnel[0].value).toBe(2);
    expect(body.analytics.endoscopy).toEqual({ ogd: 1, colonoscopy: 1 });
    expect(body.analytics.questions).toEqual([]);
    expect(body.analytics.cardTaps).toBe(0);
  });

  it("never returns patient-identifying fields", async () => {
    const res = await GET();
    const raw = JSON.stringify(await res.json());
    expect(raw).not.toMatch(/fullName|phone|notes|patientName/i);
  });

  it("returns 500 without leaking internals", async () => {
    h.fail = true;
    const res = await GET();
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "server_error" });
  });
});
