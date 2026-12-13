import { describe, expect, it } from "vitest";
import { checkBodySize, getClientIp } from "./request-guard";

describe("getClientIp", () => {
  it("prefers x-real-ip", () => {
    const h = new Headers({ "x-real-ip": "1.2.3.4", "x-forwarded-for": "9.9.9.9" });
    expect(getClientIp(h)).toBe("1.2.3.4");
  });

  it("uses the LAST x-forwarded-for entry (closest proxy), not the spoofable first", () => {
    const h = new Headers({ "x-forwarded-for": "spoofed, 5.6.7.8" });
    expect(getClientIp(h)).toBe("5.6.7.8");
  });

  it("falls back to unknown", () => {
    expect(getClientIp(new Headers())).toBe("unknown");
  });
});

describe("checkBodySize", () => {
  it("rejects oversized bodies", () => {
    const req = new Request("https://example.com/api", {
      method: "POST",
      headers: { "content-length": "999999", "content-type": "application/json" },
      body: "{}",
    });
    expect(checkBodySize(req)).toBe("body_too_large");
  });

  it("accepts normal JSON", () => {
    const req = new Request("https://example.com/api", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}",
    });
    expect(checkBodySize(req)).toBeNull();
  });
});
