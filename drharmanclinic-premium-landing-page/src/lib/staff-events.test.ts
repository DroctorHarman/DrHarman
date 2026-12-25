import { describe, expect, it } from "vitest";

import {
  appendStaffEvent,
  latestStaffEvent,
  isStaffEventAction,
  MAX_STAFF_EVENTS,
  parseStaffEvents,
  staffEventDetail,
  STAFF_EVENT_ACTIONS,
  type StaffEventEntry,
} from "./staff-events";

const CREATED: StaffEventEntry = {
  at: "2026-12-20T08:00:00.000Z",
  action: "account_created",
  actor: "admin",
  detail: "role staff",
};
const RESET: StaffEventEntry = {
  at: "2026-12-24T09:00:00.000Z",
  action: "password_reset",
  actor: "admin",
};

describe("parseStaffEvents", () => {
  it("reads a well-formed history", () => {
    expect(parseStaffEvents([CREATED, RESET])).toEqual([CREATED, RESET]);
  });

  it("returns an empty list for anything that is not an array", () => {
    for (const value of [null, undefined, "nope", 7, {}]) {
      expect(parseStaffEvents(value)).toEqual([]);
    }
  });

  it("drops entries with an unknown action", () => {
    expect(parseStaffEvents([{ ...RESET, action: "deleted_everything" }])).toEqual([]);
  });

  it("drops entries missing a timestamp or actor", () => {
    expect(parseStaffEvents([{ ...RESET, at: "" }])).toEqual([]);
    expect(parseStaffEvents([{ ...RESET, actor: "" }])).toEqual([]);
    expect(parseStaffEvents([{ ...RESET, at: 5 }])).toEqual([]);
  });

  it("accepts a null detail", () => {
    expect(parseStaffEvents([{ ...RESET, detail: null }])).toEqual([{ ...RESET, detail: null }]);
  });

  it("caps the history to the most recent entries", () => {
    const many: StaffEventEntry[] = Array.from({ length: 14 }, (_, index) => ({
      at: `2026-12-2${index % 9}T09:00:00.000Z`,
      action: "account_enabled",
      actor: "admin",
    }));

    const parsed = parseStaffEvents(many);
    expect(parsed).toHaveLength(MAX_STAFF_EVENTS);
    expect(parsed.at(-1)).toEqual(many.at(-1));
  });
});

describe("appendStaffEvent", () => {
  it("appends to an existing history", () => {
    expect(appendStaffEvent([CREATED], RESET)).toEqual([CREATED, RESET]);
  });

  it("starts a history when there is none", () => {
    expect(appendStaffEvent(null, CREATED)).toEqual([CREATED]);
    expect(appendStaffEvent("not json", CREATED)).toEqual([CREATED]);
  });

  it("keeps the newest entries when appending past the cap", () => {
    const existing: StaffEventEntry[] = Array.from({ length: MAX_STAFF_EVENTS }, (_, index) => ({
      at: `2026-12-20T0${index}:00:00.000Z`,
      action: "account_enabled",
      actor: "admin",
    }));

    const result = appendStaffEvent(existing, RESET);
    expect(result).toHaveLength(MAX_STAFF_EVENTS);
    expect(result.at(-1)).toEqual(RESET);
  });

  it("ignores a malformed entry rather than storing it", () => {
    const result = appendStaffEvent([CREATED], { at: "x", action: "nope", actor: "y" } as never);
    expect(result).toEqual([CREATED]);
  });

  it("honours a custom cap", () => {
    const three = [CREATED, RESET, { ...RESET, at: "2026-12-25T09:00:00.000Z" }];
    expect(appendStaffEvent(three, CREATED, 2)).toHaveLength(2);
  });
});

describe("isStaffEventAction", () => {
  it("accepts every declared action", () => {
    for (const action of STAFF_EVENT_ACTIONS) {
      expect(isStaffEventAction(action)).toBe(true);
    }
  });

  it("rejects anything else", () => {
    expect(isStaffEventAction("stage_changed")).toBe(false);
    expect(isStaffEventAction(null)).toBe(false);
    expect(isStaffEventAction(7)).toBe(false);
  });
});

describe("latestStaffEvent", () => {
  const older: StaffEventEntry = { at: "2026-12-20T08:00:00.000Z", action: "account_created", actor: "system" };
  const newer: StaffEventEntry = { at: "2026-12-24T08:00:00.000Z", action: "password_reset", actor: "owner" };

  it("returns the newest entry", () => {
    expect(latestStaffEvent([older, newer])).toBe(newer);
  });

  it("returns null for an empty history", () => {
    expect(latestStaffEvent([])).toBeNull();
  });

  it("returns the only entry", () => {
    expect(latestStaffEvent([older])).toBe(older);
  });
});

describe("staffEventDetail", () => {
  it("names the role for an account created with one", () => {
    expect(staffEventDetail("account_created", "staff")).toBe("role staff");
  });

  it("has no detail when the role is unknown", () => {
    expect(staffEventDetail("account_created")).toBeNull();
    expect(staffEventDetail("account_created", null)).toBeNull();
  });

  it("uses one fixed sentence per remaining action", () => {
    expect(staffEventDetail("account_enabled")).toBe("access restored");
    expect(staffEventDetail("account_disabled")).toBe("access revoked");
    expect(staffEventDetail("password_reset")).toBe(
      "password replaced; existing sessions revoked",
    );
  });

  it("ignores the role for anything but creation", () => {
    // The actor keeps its own field; only creation names a role.
    expect(staffEventDetail("account_enabled", "owner")).toBe("access restored");
    expect(staffEventDetail("account_disabled", "owner")).toBe("access revoked");
    expect(staffEventDetail("password_reset", "owner")).toBe(
      "password replaced; existing sessions revoked",
    );
  });

  it("covers every declared action", () => {
    for (const action of STAFF_EVENT_ACTIONS) {
      expect(staffEventDetail(action, "staff")).not.toBeUndefined();
    }
  });
});
