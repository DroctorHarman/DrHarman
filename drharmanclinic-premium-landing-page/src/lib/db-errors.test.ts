import { describe, expect, it } from "vitest";
import { classifyDbError, dbProviderHint } from "./db-errors";

describe("classifyDbError", () => {
  it("maps connection-level failures to unreachable", () => {
    expect(classifyDbError({ code: "ECONNREFUSED" })).toBe("unreachable");
    expect(classifyDbError({ code: "ENOTFOUND" })).toBe("unknown-host");
    expect(classifyDbError({ cause: { code: "ECONNRESET" } })).toBe("unreachable");
    expect(classifyDbError({ code: "ECONNREFUSED" })).toBe("unreachable");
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

describe("dbProviderHint", () => {
  it("maps known vendor hostnames without exposing the URL", () => {
    expect(dbProviderHint("postgres://u:p@ep-abc.us-east-1.aws.neon.tech/db")).toBe("neon");
    expect(dbProviderHint("postgres://u:p@db.abc.supabase.co:5432/postgres")).toBe("supabase");
    expect(dbProviderHint("postgres://u:p@x.oregon-postgres.render.com/db")).toBe("render");
    expect(dbProviderHint("postgresql://u:p@containers-us-west-1.railway.app/railway")).toBe("railway");
    expect(dbProviderHint("postgres://u:p@localhost:5432/dev")).toBe("local");
    expect(dbProviderHint(undefined)).toBe("unconfigured");
    expect(dbProviderHint("not a url")).toBe("unknown");
    expect(dbProviderHint("postgres://u:p@db.example-host.net/db")).toBe("other");
    expect(dbProviderHint("postgres://u:p@db.postgresql.ondigitalocean.com/db")).toBe("digitalocean");
    expect(dbProviderHint("postgres://u:p@10.1.2.3:5432/db")).toBe("ip");
  });
});
