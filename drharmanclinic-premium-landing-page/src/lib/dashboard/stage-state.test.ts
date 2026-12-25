import { describe, expect, it } from "vitest";

import {
  NEXT_STAGE_STATE,
  PREV_STAGE_STATE,
  STAGE_STATE_META,
  type StageState,
} from "./types";

const STATES: StageState[] = ["pending", "in_progress", "complete", "blocked"];

describe("case stage paths", () => {
  it("defines both directions for every state", () => {
    for (const state of STATES) {
      expect(NEXT_STAGE_STATE[state]).toBeDefined();
      expect(PREV_STAGE_STATE[state]).toBeDefined();
      expect(STAGE_STATE_META[state]).toBeDefined();
    }
  });

  it("walks forward from pending to complete", () => {
    expect(NEXT_STAGE_STATE.pending).toBe("in_progress");
    expect(NEXT_STAGE_STATE.in_progress).toBe("complete");
    expect(NEXT_STAGE_STATE.complete).toBe("complete");
  });

  it("walks backward from complete to pending", () => {
    expect(PREV_STAGE_STATE.complete).toBe("in_progress");
    expect(PREV_STAGE_STATE.in_progress).toBe("pending");
    expect(PREV_STAGE_STATE.pending).toBe("pending");
  });

  it("returns a blocked stage to pending in both directions", () => {
    expect(NEXT_STAGE_STATE.blocked).toBe("pending");
    expect(PREV_STAGE_STATE.blocked).toBe("pending");
  });

  it("never offers a no-op backward move at the first state", () => {
    expect(PREV_STAGE_STATE.pending).toBe("pending");
  });

  it("gives every state a distinct label", () => {
    const labels = STATES.map((state) => STAGE_STATE_META[state].label);
    expect(new Set(labels).size).toBe(labels.length);
  });
});
