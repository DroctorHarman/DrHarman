-- Staff account change history (Phase 33)
-- Idempotent: safe to re-run against an existing database.
--
-- A bounded per-account log of account changes (created, enabled, disabled,
-- password reset) so the staff card can show an account's history without
-- scanning the global audit trail.

ALTER TABLE staff_users
  ADD COLUMN IF NOT EXISTS events_log JSONB NOT NULL DEFAULT '[]'::jsonb;
