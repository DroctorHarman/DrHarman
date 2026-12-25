import { describe, expect, it } from "vitest";

import {
  NEXT_REQUEST_STATUS,
  PENDING_STATUSES,
  PREV_REQUEST_STATUS,
  REQUEST_STATUSES,
  type RequestStatus,
} from "./types";

describe("pipeline stage paths", () => {
  it("covers every stage in both directions", () => {
    for (const stage of REQUEST_STATUSES) {
      expect(NEXT_REQUEST_STATUS[stage]).toBeDefined();
      expect(PREV_REQUEST_STATUS[stage]).toBeDefined();
    }
  });

  it("moves backwards to the stage that would have advanced into it", () => {
    for (const stage of REQUEST_STATUSES) {
      const next = NEXT_REQUEST_STATUS[stage];
      // A no-show is a branch back to New, not the previous stage of New.
      if (stage === "no_show") continue;
      if (next !== stage) expect(PREV_REQUEST_STATUS[next]).toBe(stage);
    }
  });

  it("never leaves the pipeline stuck in a dead end", () => {
    for (const stage of REQUEST_STATUSES) {
      expect(NEXT_REQUEST_STATUS[stage]).not.toBeUndefined();
      expect(PREV_REQUEST_STATUS[stage]).not.toBeUndefined();
    }
  });

  it("routes a no-show back to New for rebooking", () => {
    expect(PREV_REQUEST_STATUS.no_show).toBe("new");
    expect(NEXT_REQUEST_STATUS.no_show).toBe("new");
  });

  it("treats Completed as terminal forward but correctable backward", () => {
    expect(NEXT_REQUEST_STATUS.completed).toBe("completed");
    expect(PREV_REQUEST_STATUS.completed).toBe("confirmed");
  });

  it("keeps pending stages in the expected order", () => {
    expect(PENDING_STATUSES).toEqual(["new", "reviewed", "callback"]);
  });
});
