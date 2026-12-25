/**
 * Collapses consecutive audit rows about the same thing into one line.
 *
 * The feed is newest-first, so a burst of activity on one entity arrives as a
 * run of adjacent rows. Reading five near-identical lines to learn "stage
 * changed" once is noise; the group keeps the newest row as the headline and
 * counts the rest.
 *
 * Pure and dependency-free: the settings page passes rows in, gets groups out.
 */

export type AuditGroupInput = {
  id: number;
  entityType: string;
  entityRef: string;
  action: string;
  detail?: string | null;
  actor?: string | null;
  createdAt: string;
};

export type AuditGroup<T extends AuditGroupInput = AuditGroupInput> = {
  /** Stable key for React, taken from the newest row in the group. */
  key: string;
  entityType: string;
  entityRef: string;
  /** The newest row — its action, detail, actor and time are the headline. */
  newest: T;
  /** Rows in the group after the newest, oldest-first. */
  older: T[];
  count: number;
};

/**
 * Groups a newest-first list.
 *
 * Two rows belong together when they are adjacent, share entity type and
 * reference, and share an action. A different action (say a stage change then a
 * reminder update) starts a new group, so the feed never hides a change of kind.
 */
export function groupAuditEvents<T extends AuditGroupInput>(events: readonly T[]): AuditGroup<T>[] {
  const groups: AuditGroup<T>[] = [];

  for (const event of events) {
    const current = groups[groups.length - 1];
    if (
      current &&
      current.entityType === event.entityType &&
      current.entityRef === event.entityRef &&
      current.newest.action === event.action
    ) {
      current.older.push(event);
      current.count += 1;
      continue;
    }

    groups.push({
      key: `${event.entityType}:${event.entityRef}:${event.action}:${event.id}`,
      entityType: event.entityType,
      entityRef: event.entityRef,
      newest: event,
      older: [],
      count: 1,
    });
  }

  return groups;
}

/**
 * The "and N more" marker a collapsed group shows next to its headline.
 *
 * Deliberately a count rather than a pluralised action name: the action
 * vocabulary lives in the UI, and guessing plurals ("stage changeds") is worse
 * than stating the number.
 */
export function auditGroupSuffix(count: number): string {
  return count > 1 ? ` · ${count} in total` : "";
}
