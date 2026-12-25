import { describe, expect, it } from "vitest";

import { hashPassword, MIN_PASSWORD_LENGTH, verifyPassword } from "./password";

const PASSWORD = "correct-horse-battery-91";

describe("hashPassword / verifyPassword", () => {
  it("verifies the original password", () => {
    expect(verifyPassword(PASSWORD, hashPassword(PASSWORD))).toBe(true);
  });

  it("rejects a wrong password", () => {
    const stored = hashPassword(PASSWORD);
    expect(verifyPassword("wrong-password-9999", stored)).toBe(false);
    expect(verifyPassword(PASSWORD.slice(0, -1), stored)).toBe(false);
    expect(verifyPassword("", stored)).toBe(false);
  });

  it("produces a different salt (and hash) every time", () => {
    const a = hashPassword(PASSWORD);
    const b = hashPassword(PASSWORD);
    expect(a).not.toBe(b);
    expect(a.startsWith("scrypt$")).toBe(true);
    expect(a.split("$")).toHaveLength(3);
  });

  it("refuses to hash short passwords", () => {
    expect(() => hashPassword("short")).toThrow("password_too_short");
    expect(() => hashPassword("x".repeat(MIN_PASSWORD_LENGTH - 1))).toThrow();
    expect(() => hashPassword("x".repeat(MIN_PASSWORD_LENGTH))).not.toThrow();
  });

  it("rejects malformed or tampered records without throwing", () => {
    for (const bad of ["", "plaintext", "scrypt$only", "bcrypt$abc$def", "scrypt$!!!$###", "scrypt$aa$bb"]) {
      expect(verifyPassword(PASSWORD, bad)).toBe(false);
    }
    expect(verifyPassword(PASSWORD, `${hashPassword(PASSWORD)}x`)).toBe(false);
  });
});
