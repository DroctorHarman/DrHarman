import { describe, expect, it } from "vitest";
import { classifyDbError } from "./db-errors";

describe("classifyDbError", () => {
  it("maps connection-level failures to unreachable", () => {
    expect(classifyDbError({ code: "ECONNREFUSED" })).toBe("unreachable");
    expect(classifyDbError({ code: "ENOTFOUND" })).toBe("unreachable");
    expect(classifyDbError({ cause: { code: "ECONNRESET" } })).toBe("unreachable");
  });

  it("maps timeouts separately", () => {
    expect(classifyDbError({ code: "ETIMEDOUT" })).toBe("timeout");
    expect(classifyDbError({ code: "57014" })).toBe("timeout");
  });

  it("maps auth/permission failures", () => {
    expect(classifyDbError({ code: "28P01" })).toBe("auth");
    expect(classifyDbError({ code: "3D000" })).toBe("auth");
  });

  it("never leaks the error message and defaults to unknown", () => {
    expect(classifyDbError(new Error("connect ECONNREFUSED db.internal.host:5432"))).toBe("unknown");
    expect(classifyDbError(undefined)).toBe("unknown");
  });
});
