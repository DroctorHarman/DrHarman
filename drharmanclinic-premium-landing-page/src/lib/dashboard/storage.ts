/**
 * Tiny, SSR-safe localStorage helpers for dashboard preferences and the
 * persisted clinic state (hours, request pipeline, case stages).
 */

export const STORAGE_KEYS = {
  theme: "drharman.dashboard.theme",
  sidebar: "drharman.dashboard.sidebar",
  state: "drharman.dashboard.state.v1",
  settings: "drharman.dashboard.settings.v1",
  queueView: "drharman.dashboard.queue-view.v1",
  auditView: "drharman.dashboard.audit-view.v1",
} as const;

export function readString(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeString(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage can be blocked in private mode — preferences are non-critical */
  }
}

export function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota / privacy-mode failures */
  }
}

export function removeKey(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
