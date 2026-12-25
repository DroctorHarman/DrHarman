/**
 * Post-login redirect targets must stay on this origin.
 *
 * Rejects absolute URLs, protocol-relative `//host`, backslashes, control
 * characters and the sign-in page itself (which would loop).
 */
export function sanitizeRedirectTarget(
  value: string | undefined | null,
  fallback = "/admin",
): string {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (!trimmed.startsWith("/")) return fallback;
  if (trimmed.startsWith("//")) return fallback;
  if (trimmed.includes("\\")) return fallback;
  if (/[\u0000-\u001f\u007f]/.test(trimmed)) return fallback;
  if (trimmed.startsWith("/admin/login")) return fallback;
  return trimmed;
}
