import { describe, expect, it } from "vitest";

import { sanitizeRedirectTarget } from "./safe-redirect";

describe("sanitizeRedirectTarget", () => {
  it("allows same-origin dashboard paths", () => {
    expect(sanitizeRedirectTarget("/dashboard")).toBe("/dashboard");
    expect(sanitizeRedirectTarget("/appointments?status=new")).toBe("/appointments?status=new");
    expect(sanitizeRedirectTarget("/procedures/endoscopy")).toBe("/procedures/endoscopy");
  });

  it("rejects absolute and protocol-relative URLs", () => {
    expect(sanitizeRedirectTarget("https://evil.example")).toBe("/admin");
    expect(sanitizeRedirectTarget("//evil.example")).toBe("/admin");
    expect(sanitizeRedirectTarget("/\\evil.example")).toBe("/admin");
  });

  it("rejects backslashes and control characters", () => {
    expect(sanitizeRedirectTarget("/dashboard\\..\\admin")).toBe("/admin");
    expect(sanitizeRedirectTarget("/dashboard\nSet-Cookie: x")).toBe("/admin");
  });

  it("never redirects back to the sign-in page", () => {
    expect(sanitizeRedirectTarget("/admin/login")).toBe("/admin");
    expect(sanitizeRedirectTarget("/admin/login?error=1")).toBe("/admin");
  });

  it("falls back for empty or relative values", () => {
    expect(sanitizeRedirectTarget(undefined)).toBe("/admin");
    expect(sanitizeRedirectTarget("")).toBe("/admin");
    expect(sanitizeRedirectTarget("dashboard")).toBe("/admin");
    expect(sanitizeRedirectTarget("  ")).toBe("/admin");
  });

  it("supports a custom fallback", () => {
    expect(sanitizeRedirectTarget(null, "/dashboard")).toBe("/dashboard");
  });
});
