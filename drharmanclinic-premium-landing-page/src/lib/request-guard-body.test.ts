import { describe, expect, it } from "vitest";

import { MAX_JSON_BODY_BYTES, readJsonBody } from "@/lib/request-guard";

function jsonRequest(body: string, headers: Record<string, string> = {}): Request {
  return new Request("https://example.test/api", {
    method: "POST",
    body,
    headers: { "content-type": "application/json", ...headers },
  });
}

describe("readJsonBody (real byte-size enforcement)", () => {
  it("accepts a normal JSON object", async () => {
    const res = await readJsonBody(jsonRequest(JSON.stringify({ name: "Ali", consent: true })));
    expect(res).toEqual({ ok: true, data: { name: "Ali", consent: true } });
  });

  it("rejects an oversized body even WITHOUT a content-length header (chunked)", async () => {
    const big = JSON.stringify({ pad: "x".repeat(MAX_JSON_BODY_BYTES + 100) });
    const req = jsonRequest(big);
    expect(req.headers.get("content-length")).toBeNull(); // header check alone cannot see this
    const res = await readJsonBody(req);
    expect(res).toEqual({ ok: false, error: "body_too_large" });
  });

  it("rejects a lying (too small) content-length header via the real byte count", async () => {
    const big = JSON.stringify({ pad: "x".repeat(MAX_JSON_BODY_BYTES + 100) });
    const req = jsonRequest(big, { "content-length": "10" });
    const res = await readJsonBody(req);
    expect(res).toEqual({ ok: false, error: "body_too_large" });
  });

  it("rejects a non-JSON content type", async () => {
    const req = new Request("https://example.test/api", {
      method: "POST",
      body: "name=ali",
      headers: { "content-type": "application/x-www-form-urlencoded" },
    });
    const res = await readJsonBody(req);
    expect(res).toEqual({ ok: false, error: "invalid_content_type" });
  });

  it("rejects malformed JSON", async () => {
    const res = await readJsonBody(jsonRequest("{not json"));
    expect(res).toEqual({ ok: false, error: "invalid_json" });
  });

  it("rejects JSON arrays and primitives (only objects allowed)", async () => {
    expect(await readJsonBody(jsonRequest("[1,2,3]"))).toEqual({ ok: false, error: "invalid_json" });
    expect(await readJsonBody(jsonRequest('"hello"'))).toEqual({ ok: false, error: "invalid_json" });
    expect(await readJsonBody(jsonRequest("null"))).toEqual({ ok: false, error: "invalid_json" });
  });
});
