/**
 * Human wording for audit actions.
 *
 * The activity feed, the operations page's recent-activity card and the
 * per-account history all render the same actions; one map keeps them reading
 * the same. Anything not in the map falls back to the raw action name, so a new
 * action degrades to something readable rather than nothing.
 */

export const AUDIT_ACTION_LABELS: Record<string, string> = {
  stage_changed: "Stage changed",
  reminder_updated: "Reminder updated",
  account_created: "Account created",
  account_enabled: "Account enabled",
  account_disabled: "Account disabled",
  password_reset: "Password reset",
  reminder_requeued: "Reminder re-queued",
};

export function auditActionLabel(action: string): string {
  return AUDIT_ACTION_LABELS[action] ?? action;
}
