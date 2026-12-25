/**
 * Autocomplete values for the audit search box.
 *
 * The trail only shows a dozen rows, so suggesting from what is on screen would
 * offer whatever happened to be recent. This reads the newest slice of the
 * whole trail instead and keeps the values that actually appear in it.
 *
 * Pure, so the de-duplication and caps are unit-testable without a database.
 */

/** How many recent rows are scanned for suggestions. */
export const AUDIT_SUGGESTION_SCAN = 200;

/** How many suggestions of each kind are offered. */
export const AUDIT_SUGGESTION_LIMIT = 20;

export type SuggestionSource = {
  entityRef: string;
  actor: string | null;
};

export type AuditSuggestions = {
  references: string[];
  actors: string[];
};

/**
 * Distinct references and actors, most recent first, each capped.
 *
 * Empty and whitespace-only values are dropped — a datalist entry the user
 * cannot search for is worse than no entry.
 */
export function collectSuggestions(rows: readonly SuggestionSource[]): AuditSuggestions {
  const take = (values: Array<string | null | undefined>): string[] => {
    const seen = new Set<string>();
    const result: string[] = [];
    for (const value of values) {
      const trimmed = (value ?? "").trim();
      if (!trimmed || seen.has(trimmed)) continue;
      seen.add(trimmed);
      result.push(trimmed);
      if (result.length >= AUDIT_SUGGESTION_LIMIT) break;
    }
    return result;
  };

  return {
    references: take(rows.map((row) => row.entityRef)),
    actors: take(rows.map((row) => row.actor)),
  };
}
