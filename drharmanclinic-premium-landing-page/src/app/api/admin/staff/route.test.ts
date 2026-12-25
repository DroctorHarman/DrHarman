import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  session: { userId: 7, username: "owner" } as { userId: number; username: string } | null,
  owner: true,
  staff: [
    {
      id: 7,
      username: "owner",
      displayName: "Clinic admin",
      role: "owner",
      active: true,
      createdAt: new Date("2026-12-24T08:00:00Z"),
    },
  ] as Array<Record<string, unknown>>,
  listError: false,
  createError: null as string | null,
  created: { userId: 9, username: "nurse.x" },
  createdInput: null as Record<string, unknown> | null,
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

vi.mock("@/lib/staff-users", async () => {
  const actual =
    await vi.importActual<typeof import("@/lib/staff-users")>("@/lib/staff-users");
  return {
    ...actual,
    isOwner: async () => h.owner,
    listStaff: async () => {
      if (h.listError) throw new Error("database unreachable");
      return h.staff;
    },
    createStaffUser: async (input: Record<string, unknown>) => {
      h.createdInput = input;
      if (h.createError) throw new Error(h.createError);
      return h.created;
    },
  };
});

import { GET, POST } from "./route";

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/admin/staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

describe("GET /api/admin/staff", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "owner" };
    h.owner = true;
    h.listError = false;
  });

  it("rejects unauthenticated callers", async () => {
    h.session = null;
    expect((await GET()).status).toBe(401);
  });

  it("rejects non-owners", async () => {
    h.owner = false;
    expect((await GET()).status).toBe(403);
  });

  it("lists accounts without password hashes", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    const raw = JSON.stringify(await res.json());
    expect(raw).not.toMatch(/passwordHash|scrypt\$/);
    expect(raw).toContain("owner");
    expect(res.headers.get("cache-control")).toBe("private, no-store");
  });

  it("returns 500 without leaking internals", async () => {
    h.listError = true;
    expect((await GET()).status).toBe(500);
  });
});

describe("POST /api/admin/staff", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "owner" };
    h.owner = true;
    h.createError = null;
    h.createdInput = null;
    h.audits = [];
  });

  it("rejects unauthenticated callers and non-owners", async () => {
    h.session = null;
    expect((await post({ username: "a.b", password: "long-enough-pass" })).status).toBe(401);

    h.session = { userId: 7, username: "owner" };
    h.owner = false;
    expect((await post({ username: "a.b", password: "long-enough-pass" })).status).toBe(403);
  });

  it("rejects invalid bodies, roles and short passwords", async () => {
    expect((await post("{bad json")).status).toBe(400);
    expect((await post({ username: "a.b", password: "long-enough-pass", role: "admin" })).status).toBe(400);
    expect((await post({ username: "a.b", password: "short" })).status).toBe(400);
    expect(h.createdInput).toBeNull();
  });

  it("creates an account with a normalised username and chosen role", async () => {
    const res = await post({
      username: "  Nurse.X  ",
      password: "long-enough-pass",
      displayName: "X (reception)",
      role: "staff",
    });
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true, user: { id: 9, username: "nurse.x" } });
    expect(h.createdInput).toMatchObject({ role: "staff", displayName: "X (reception)" });
  });

  it("maps validation and duplicate errors", async () => {
    h.createError = "invalid_username";
    expect((await post({ username: "a b", password: "long-enough-pass" })).status).toBe(400);

    h.createError = "password_too_short";
    expect((await post({ username: "a.b", password: "long-enough-pass" })).status).toBe(400);

    h.createError = "create_failed";
    expect((await post({ username: "a.b", password: "long-enough-pass" })).status).toBe(409);
  });
});

describe("POST /api/admin/staff — audit trail", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "owner" };
    h.owner = true;
    h.createError = null;
    h.audits = [];
  });

  it("records who created the account and never the password", async () => {
    const response = await POST(
      new Request("http://localhost/api/admin/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "Nurse.X",
          password: "a-long-enough-pass",
          displayName: "X (reception)",
          role: "staff",
        }),
      }),
    );
    expect(response.status).toBe(201);

    expect(h.audits).toHaveLength(1);
    expect(h.audits[0]).toMatchObject({
      entityType: "staff",
      entityRef: "nurse.x",
      action: "account_created",
      actor: "owner",
      detail: "role staff",
    });
    expect(JSON.stringify(h.audits)).not.toContain("a-long-enough-pass");
  });


});

describe("GET /api/admin/staff — account history", () => {
  beforeEach(() => {
    h.session = { userId: 7, username: "owner" };
    h.owner = true;
    h.listError = false;
    h.staff = [
      {
        id: 7,
        username: "owner",
        displayName: "Clinic admin",
        role: "owner",
        active: true,
        createdAt: "2026-12-24T08:00:00.000Z",
        events: [
          { at: "2026-12-20T08:00:00.000Z", action: "account_created", actor: "admin" },
          { at: "2026-12-24T08:00:00.000Z", action: "password_reset", actor: "admin" },
        ],
      },
    ];
  });

  it("returns each account's bounded change history", async () => {
    const body = await (await GET()).json();
    expect(body.staff[0].events).toHaveLength(2);
    expect(body.staff[0].events[1].action).toBe("password_reset");
    expect(JSON.stringify(body)).not.toContain("passwordHash");
  });
});
