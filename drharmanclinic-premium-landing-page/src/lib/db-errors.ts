/**
 * Safe DB failure classification for diagnostics.
 *
 * Maps driver/network error codes to a short reason string that is safe to
 * expose on public endpoints (never the error message — it can contain the
 * connection host or user).
 */

export type DbFailureReason = "unreachable" | "timeout" | "auth" | "unknown";

const codes: Record<string, DbFailureReason> = {
  ECONNREFUSED: "unreachable",
  ENOTFOUND: "unreachable",
  EAI_AGAIN: "unreachable",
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
