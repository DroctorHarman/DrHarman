/**
 * Safe DB failure classification for diagnostics.
 *
 * Maps driver/network error codes to a short reason string that is safe to
 * expose on public endpoints (never the error message — it can contain the
 * connection host or user).
 */

export type DbFailureReason = "unknown-host" | "unreachable" | "timeout" | "auth" | "unknown";

const codes: Record<string, DbFailureReason> = {
  ECONNREFUSED: "unreachable",
  ENOTFOUND: "unknown-host",
  EAI_AGAIN: "unknown-host",
  EHOSTUNREACH: "unreachable",
  ENETUNREACH: "unreachable",
  ECONNRESET: "unreachable",
  ETIMEDOUT: "timeout",
  CONNECT_TIMEOUT: "timeout",
  "57014": "timeout",
  "28P01": "auth",
  "28000": "auth",
  "3D000": "auth",
};

function codeOf(e: unknown): string {
  if (e && typeof e === "object") {
    const err = e as { code?: unknown; cause?: { code?: unknown } };
    if (typeof err.code === "string") return err.code;
    if (typeof err.cause?.code === "string") return err.cause.code;
  }
  return "";
}

export function classifyDbError(e: unknown): DbFailureReason {
  return codes[codeOf(e)] ?? "unknown";
}

/**
 * Which vendor hosts the database, derived server-side from the connection
 * string's hostname. Only this hint string is ever exposed (e.g. "neon") —
 * never the URL, host slug, user or password.
 */
export function dbProviderHint(connectionString: string | undefined): string {
  if (!connectionString) return "unconfigured";
  let host = "";
  try {
    host = new URL(connectionString).hostname.toLowerCase();
  } catch {
    return "unknown";
  }
  if (!host) return "unknown";
  if (host.includes("neon.")) return "neon";
  if (host.includes("supabase.")) return "supabase";
  if (host.endsWith("render.com")) return "render";
  if (host.includes("railway.") || host.endsWith("rlwy.net")) return "railway";
  if (host.includes("vercel")) return "vercel";
  if (host.endsWith("amazonaws.com")) return "rds";
  if (host.endsWith("azure.com")) return "azure";
  if (host.includes("digitalocean")) return "digitalocean";
  if (host.includes("fly.dev") || host.includes("fly.io")) return "fly";
  if (host.includes("googleapis") || host.includes("cloudsql")) return "gcp";
  if (host.includes("heroku")) return "heroku";
  if (host.includes("hetzner") || host.includes("ovh") || host.includes("scaleway")) return "vps";
  if (host.includes("aiven") || host.includes("timescale") || host.includes("cockroach") || host.includes("elephantsql"))
    return "managed";
  if (host === "127.0.0.1" || host === "localhost") return "local";
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) return "ip";
  return "other";
}
