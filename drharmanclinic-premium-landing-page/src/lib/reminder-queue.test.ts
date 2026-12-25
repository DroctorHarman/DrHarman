import { describe, expect, it } from "vitest";

import {
  MAX_ATTEMPTS,
  MAX_ATTEMPT_LOG,
  appendAttempt,
  isRetryable,
  nextStatus,
  parseAttemptsLog,
  parsePayload,
  summarise,
} from "./reminder-queue";

const PAYLOAD = {
  type: "follow_up",
  reference: "FU-77",
  patientRef: "PT-4821",
  fullName: "Hana Test",
  phone: "+9647500000000",
  dueDate: "2026-12-24",
  createdAt: "2026-12-24T07:00:00.000Z",
  source: "dr-harman.vercel.app",
};

describe("parsePayload", () => {
  it("parses a well-formed payload", () => {
    expect(parsePayload(PAYLOAD)).toEqual(PAYLOAD);
  });

  it("defaults optional fields", () => {
    const { createdAt, source, ...minimal } = PAYLOAD;
    expect(parsePayload(minimal)).toMatchObject({
      reference: "FU-77",
      source: "clinic",
    });
    expect(typeof parsePayload(minimal)?.createdAt).toBe("string");
  });

  it("rejects malformed or incomplete payloads", () => {
    expect(parsePayload(null)).toBeNull();
    expect(parsePayload("nope")).toBeNull();
    expect(parsePayload({})).toBeNull();
    expect(parsePayload({ ...PAYLOAD, type: "appointment" })).toBeNull();
    for (const key of ["reference", "patientRef", "fullName", "phone", "dueDate"] as const) {
      expect(parsePayload({ ...PAYLOAD, [key]: "" })).toBeNull();
      expect(parsePayload({ ...PAYLOAD, [key]: 42 })).toBeNull();
    }
  });
});

describe("retry policy", () => {
  it("retries pending rows below the attempt ceiling", () => {
    expect(MAX_ATTEMPTS).toBe(5);
    expect(isRetryable({ status: "pending", attempts: 0 })).toBe(true);
    expect(isRetryable({ status: "pending", attempts: 4 })).toBe(true);
    expect(isRetryable({ status: "pending", attempts: 5 })).toBe(false);
    expect(isRetryable({ status: "sent", attempts: 0 })).toBe(false);
    expect(isRetryable({ status: "failed", attempts: 0 })).toBe(false);
  });

  it("marks a delivered reminder as sent", () => {
    expect(nextStatus(true, 0)).toBe("sent");
    expect(nextStatus(true, 4)).toBe("sent");
  });

  it("keeps retrying until the ceiling, then fails", () => {
    expect(nextStatus(false, 0)).toBe("pending");
    expect(nextStatus(false, 3)).toBe("pending");
    expect(nextStatus(false, 4)).toBe("failed");
  });
});

describe("summarise", () => {
  it("counts each state", () => {
    expect(
      summarise([{ status: "pending" }, { status: "sent" }, { status: "failed" }, { status: "sent" }]),
    ).toEqual({ pending: 1, sent: 2, failed: 1 });
  });

  it("handles an empty queue", () => {
    expect(summarise([])).toEqual({ pending: 0, sent: 0, failed: 0 });
  });
});

describe("attempt history", () => {
  const FIRST = { at: "2026-12-24T06:00:00.000Z", ok: false, error: "delivery failed" };
  const SECOND = { at: "2026-12-24T06:05:00.000Z", ok: true, error: null };

  it("parses a well-formed history", () => {
    expect(parseAttemptsLog([FIRST, SECOND])).toEqual([FIRST, SECOND]);
  });

  it("returns an empty list for anything that is not an array", () => {
    for (const value of [null, undefined, "nope", 42, {}]) {
      expect(parseAttemptsLog(value)).toEqual([]);
    }
  });

  it("drops malformed entries instead of rendering them", () => {
    const value = [
      FIRST,
      { at: 5, ok: true, error: null },
      { at: "2026-12-24T06:00:00.000Z", ok: "yes", error: null },
      { at: "2026-12-24T06:00:00.000Z", ok: true, error: 7 },
      "garbage",
    ];
    expect(parseAttemptsLog(value)).toEqual([FIRST]);
  });

  it("caps the history to the most recent entries", () => {
    const many = Array.from({ length: 9 }, (_, index) => ({
      at: `2026-12-24T06:0${index}:00.000Z`,
      ok: false,
      error: `failure ${index}`,
    }));

    const parsed = parseAttemptsLog(many);
    expect(parsed).toHaveLength(MAX_ATTEMPT_LOG);
    expect(parsed.at(-1)).toEqual(many.at(-1));
  });

  it("appends to an existing history", () => {
    expect(appendAttempt([FIRST], SECOND)).toEqual([FIRST, SECOND]);
  });

  it("starts a history when there is none", () => {
    expect(appendAttempt(null, FIRST)).toEqual([FIRST]);
    expect(appendAttempt("not json", FIRST)).toEqual([FIRST]);
  });

  it("keeps the newest entries when appending past the cap", () => {
    const existing = Array.from({ length: MAX_ATTEMPT_LOG }, (_, index) => ({
      at: `2026-12-24T06:0${index}:00.000Z`,
      ok: false,
      error: `failure ${index}`,
    }));

    const result = appendAttempt(existing, SECOND);
    expect(result).toHaveLength(MAX_ATTEMPT_LOG);
    expect(result.at(-1)).toEqual(SECOND);
    expect(result[0]).toEqual(existing[1]);
  });

  it("honours a custom cap", () => {
    expect(appendAttempt([FIRST, SECOND], { at: "2026-12-24T06:10:00.000Z", ok: false, error: "x" }, 2)).toHaveLength(2);
  });
});
