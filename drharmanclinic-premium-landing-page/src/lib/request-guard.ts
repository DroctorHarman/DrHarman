/**
 * Shared guards for public POST endpoints.
 *
 * These are defense-in-depth only: in-memory state is per serverless
 * instance, so they blunt casual abuse but are NOT a substitute for
 * Vercel Firewall / Upstash / DB-backed rate limiting in production.
 */

export const MAX_JSON_BODY_BYTES = 32 * 1024;

/** Returns an error string, or null when the request body is acceptable. */
export function checkBodySize(request: Request): string | null {
  const contentLength = request.headers.get("content-length");
  if (contentLength) {
    const n = Number(contentLength);
    if (Number.isFinite(n) && n > MAX_JSON_BODY_BYTES) return "body_too_large";
  }
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType && !contentType.includes("application/json")) return "invalid_content_type";
  return null;
}

export type ParsedJsonBody =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; error: "body_too_large" | "invalid_content_type" | "invalid_json" };

/**
 * Read and parse a JSON request body with a REAL size check.
 *
 * `checkBodySize` alone trusts the Content-Length header — a chunked request
 * without one, or a lying one, bypasses it. This reads the actual body first
 * (cheap pre-check via the header when present) and enforces
 * MAX_JSON_BODY_BYTES on the decoded byte length.
 */
export async function readJsonBody(request: Request): Promise<ParsedJsonBody> {
  const headerError = checkBodySize(request);
  if (headerError === "invalid_content_type" || headerError === "body_too_large") {
    return { ok: false, error: headerError };
  }
  let text: string;
  try {
    text = await request.text();
  } catch {
    return { ok: false, error: "invalid_json" };
  }
  if (new TextEncoder().encode(text).length > MAX_JSON_BODY_BYTES) {
    return { ok: false, error: "body_too_large" };
  }
  try {
    const data: unknown = JSON.parse(text);
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { ok: false, error: "invalid_json" };
    }
    return { ok: true, data: data as Record<string, unknown> };
  } catch {
    return { ok: false, error: "invalid_json" };
  }
}

/**
 * Best-effort client IP.
 * Prefer `x-real-ip` (set by Vercel's edge, not client-controlled).
 * For `x-forwarded-for`, the FIRST entry is client-spoofable — the LAST
 * entry is the one appended by the closest trusted proxy, so use that.
 */
export function getClientIp(headers: Headers): string {
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length) return parts[parts.length - 1].slice(0, 64);
  }
  return "unknown";
}

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

/** Returns true when the IP has exceeded `max` requests in `windowMs`. */
export function isIpRateLimited(ip: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = buckets.get(ip);
  if (entry && entry.resetAt > now) {
    entry.count += 1;
    return entry.count > max;
  }
  buckets.set(ip, { count: 1, resetAt: now + windowMs });
  // Opportunistic cleanup so the map cannot grow unbounded.
  if (buckets.size > 1000) {
    for (const [key, val] of buckets) {
      if (val.resetAt <= now) buckets.delete(key);
    }
  }
  return false;
}
