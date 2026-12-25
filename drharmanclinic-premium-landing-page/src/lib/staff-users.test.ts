import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  userRows: [] as Array<{
    id: number;
    username: string;
    passwordHash: string;
    active: boolean;
    role?: string;
    eventsLog?: unknown[];
  }>,
  userCount: 0,
  inserted: [] as Array<Record<string, unknown>>,
  updated: [] as Array<Record<string, unknown>>,
  updateReturning: [{ username: "nurse.x", tokenVersion: 2 }] as Array<Record<string, unknown>>,
  bootstrapPassword: "correct-horse-battery-91",
}));

vi.mock("@/lib/admin-auth", () => ({
  verifyAdminPassword: (candidate: string) => candidate === h.bootstrapPassword,
}));

vi.mock("@/db", () => ({
  getDb: () => {
    const countChain = {
      where: () => ({ limit: async () => h.userRows }),
      then: (resolve: (value: unknown) => unknown) => resolve([{ total: h.userCount }]),
    };
    return {
      select: () => ({ from: () => countChain }),
      insert: () => ({
        values: (values: Record<string, unknown>) => ({
          returning: async () => {
            h.inserted.push(values);
            return [{ id: 1, username: String(values.username) }];
          },
        }),
      }),
      update: () => {
        const chain = {
          set: (values: Record<string, unknown>) => {
            h.updated.push(values);
            return chain;
          },
          where: () => chain,
          returning: async () => h.updateReturning,
        };
        return chain;
      },
    };
  },
}));

import { hashPassword } from "./password";
import {
  authenticateStaff,
  BOOTSTRAP_USERNAME,
  isValidUsername,
  normalizeUsername,
  setStaffActive,
  updateStaffPassword,
} from "./staff-users";

const PASSWORD = "correct-horse-battery-91";

describe("username handling", () => {
  it("trims and lowercases", () => {
    expect(normalizeUsername("  Nurse.Ahmed  ")).toBe("nurse.ahmed");
    expect(normalizeUsername("")).toBe("");
  });

  it("accepts safe usernames only", () => {
    for (const ok of ["admin", "nurse.ahmed", "dr_saber", "user-1"]) {
      expect(isValidUsername(ok)).toBe(true);
    }
    for (const bad of ["ab", "a b", "<script>", "user@example.com", "üser", "x".repeat(61)]) {
      expect(isValidUsername(bad)).toBe(false);
    }
  });
});

describe("authenticateStaff", () => {
  beforeEach(() => {
    h.userRows = [
      {
        id: 7,
        username: "nurse.ahmed",
        passwordHash: hashPassword(PASSWORD),
        active: true,
      },
    ];
    h.userCount = 1;
    h.inserted = [];
  });

  it("returns the staff identity for a valid account", async () => {
    await expect(authenticateStaff(" Nurse.Ahmed ", PASSWORD)).resolves.toEqual({
      userId: 7,
      username: "nurse.ahmed",
    });
  });

  it("rejects a wrong password", async () => {
    await expect(authenticateStaff("nurse.ahmed", "wrong-password-9999")).resolves.toBeNull();
  });

  it("rejects an inactive account", async () => {
    h.userRows = [{ ...h.userRows[0], active: false }];
    await expect(authenticateStaff("nurse.ahmed", PASSWORD)).resolves.toBeNull();
  });

  it("rejects unknown usernames without a database write", async () => {
    h.userRows = [];
    await expect(authenticateStaff("intruder", PASSWORD)).resolves.toBeNull();
    expect(h.inserted).toHaveLength(0);
  });

  it("bootstraps the owner account from ADMIN_PASSWORD on an empty database", async () => {
    h.userRows = [];
    h.userCount = 0;
    await expect(authenticateStaff(BOOTSTRAP_USERNAME, h.bootstrapPassword)).resolves.toEqual({
      userId: 1,
      username: BOOTSTRAP_USERNAME,
    });
    expect(h.inserted).toHaveLength(1);
    expect(h.inserted[0]).toMatchObject({ username: BOOTSTRAP_USERNAME, role: "owner" });
    expect(String(h.inserted[0].passwordHash)).toMatch(/^scrypt\$/);
  });

  it("refuses bootstrap once any account exists", async () => {
    h.userRows = [];
    h.userCount = 3;
    await expect(authenticateStaff(BOOTSTRAP_USERNAME, h.bootstrapPassword)).resolves.toBeNull();
    expect(h.inserted).toHaveLength(0);
  });

  it("refuses bootstrap with the wrong password", async () => {
    h.userRows = [];
    h.userCount = 0;
    await expect(authenticateStaff(BOOTSTRAP_USERNAME, "nope")).resolves.toBeNull();
    expect(h.inserted).toHaveLength(0);
  });

  it("rejects malformed usernames before touching the database", async () => {
    await expect(authenticateStaff("<script>", PASSWORD)).resolves.toBeNull();
    await expect(authenticateStaff("nurse.ahmed", "")).resolves.toBeNull();
  });
});

describe("updateStaffPassword (session revocation)", () => {
  beforeEach(() => {
    h.updated = [];
    h.updateReturning = [{ username: "nurse.x", tokenVersion: 2 }];
  });

  it("replaces the password hash and bumps the session token version", async () => {
    const result = await updateStaffPassword(9, "a-long-enough-pass");

    expect(result).toEqual({ ok: true, username: "nurse.x" });
    expect(h.updated).toHaveLength(1);

    const values = h.updated[0];
    expect(String(values.passwordHash)).toMatch(/^scrypt\$/);
    expect("tokenVersion" in values).toBe(true); // invalidates existing sessions
    const stringValues = Object.values(values).filter(
      (value): value is string => typeof value === "string",
    );
    expect(stringValues.some((value) => value.includes("a-long-enough-pass"))).toBe(false);
  });

  it("refuses a password shorter than the minimum", async () => {
    await expect(updateStaffPassword(9, "short")).rejects.toThrow("password_too_short");
    expect(h.updated).toEqual([]);
  });

  it("refuses a non-positive account id", async () => {
    expect(await updateStaffPassword(0, "a-long-enough-pass")).toEqual({
      ok: false,
      reason: "not_found",
    });
    expect(h.updated).toEqual([]);
  });

  it("reports a missing account", async () => {
    h.updateReturning = [];
    expect(await updateStaffPassword(404, "a-long-enough-pass")).toEqual({
      ok: false,
      reason: "not_found",
    });
  });

  it("records the reset in the account history without the password", async () => {
    h.updated = [];
    await updateStaffPassword(9, "a-long-enough-pass");

    const events = h.updated[0]?.eventsLog as Array<Record<string, unknown>>;
    expect(events).toHaveLength(1);
    expect(events[0]?.action).toBe("password_reset");
    expect(events[0]?.detail).toBe("password replaced; existing sessions revoked");
    expect(String(events[0]?.detail)).not.toContain("a-long-enough-pass");
  });
});

describe("setStaffActive (account history)", () => {
  beforeEach(() => {
    h.updated = [];
    h.userRows = [
      {
        id: 4,
        username: "nurse.x",
        passwordHash: "scrypt$unused",
        active: true,
        role: "staff",
        eventsLog: [{ at: "2026-12-01T08:00:00.000Z", action: "account_created", actor: "system" }],
      },
    ];
    h.userCount = 2;
  });

  it("appends the change with the actor and a detail line", async () => {
    expect(await setStaffActive(4, false, "owner")).toEqual({ ok: true, username: "nurse.x" });

    const events = h.updated[0]?.eventsLog as Array<Record<string, unknown>>;
    expect(events).toHaveLength(2);
    expect(events[1]).toMatchObject({
      action: "account_disabled",
      actor: "owner",
      detail: "access revoked",
    });
  });

  it("labels a re-enable", async () => {
    await setStaffActive(4, true, "owner");

    const events = h.updated[0]?.eventsLog as Array<Record<string, unknown>>;
    expect(events[1]).toMatchObject({ action: "account_enabled", detail: "access restored" });
  });

  it("falls back to a system actor", async () => {
    await setStaffActive(4, false, null);

    const events = h.updated[0]?.eventsLog as Array<Record<string, unknown>>;
    expect(events[1]).toMatchObject({ actor: "system" });
  });
});
