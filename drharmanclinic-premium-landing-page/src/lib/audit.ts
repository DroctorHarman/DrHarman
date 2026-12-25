import { and, desc, eq, ilike, or, type SQL } from "drizzle-orm";

import { getDb } from "@/db";
import { auditEvents } from "@/db/schema";

/**
 * Append-only operational audit trail.
 *
 * Deliberately narrow: records which entity changed, to what, and that a staff
 * session did it. It never copies patient names, phones or clinical notes —
 * those stay in the source tables.
 */

export type AuditEntity = "appointment" | "case" | "patient" | "staff" | "reminder";

export type AuditInput = {
  entityType: AuditEntity;
  entityId: number;
  entityRef: string;
  action: string;
  detail?: string | null;
  actor?: string | null;
};

/** Single-word actor until multi-user auth exists. */
export const STAFF_ACTOR = "staff";

/**
 * Best-effort write: a failed audit insert must never fail the user's action.
 * The error is logged server-side so a broken trail is still visible in logs.
 */
export async function recordAudit(input: AuditInput): Promise<void> {
  try {
    await getDb().insert(auditEvents).values({
      entityType: input.entityType,
      entityId: input.entityId,
      entityRef: input.entityRef,
      action: input.action,
      detail: input.detail ?? null,
      actor: input.actor ?? STAFF_ACTOR,
    });
  } catch (error) {
    console.error("[audit] write failed", error);
  }
}

/** LIKE wildcards in a search term are data, not syntax. */
function escapeLike(term: string): string {
  return term.replace(/[\\%_]/g, (character) => `\\${character}`);
}

/**
 * Most recent operational events, optionally narrowed to one entity type and/or
 * a free-text search across reference, actor and detail.
 *
 * The limit is clamped so a query string can never ask for an unbounded scan,
 * and the search is escaped so `%` cannot turn into "match everything".
 */
export async function listRecentAudit(
  limit = 25,
  entity?: AuditEntity,
  search?: string,
  offset = 0,
) {
  const safeLimit = Math.min(Math.max(Math.trunc(limit), 1), 100);
  const safeOffset = Math.max(Math.trunc(offset), 0);
  const term = (search ?? "").trim();

  const conditions: SQL[] = [];
  if (entity) conditions.push(eq(auditEvents.entityType, entity));
  if (term) {
    const pattern = `%${escapeLike(term)}%`;
    const matches = or(
      ilike(auditEvents.entityRef, pattern),
      ilike(auditEvents.actor, pattern),
      ilike(auditEvents.detail, pattern),
    );
    if (matches) conditions.push(matches);
  }

  const rows = getDb().select().from(auditEvents).orderBy(desc(auditEvents.createdAt));
  if (conditions.length === 0) return rows.limit(safeLimit).offset(safeOffset);
  return rows
    .where(conditions.length === 1 ? conditions[0] : and(...conditions))
    .limit(safeLimit)
    .offset(safeOffset);
}
