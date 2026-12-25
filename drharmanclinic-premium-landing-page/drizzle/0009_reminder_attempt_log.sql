-- Reminder delivery attempt history (Phase 30)
-- Idempotent: safe to re-run against an existing database.
--
-- Each delivery attempt is appended here (bounded to the most recent few), so the
-- operations page can show *why* a reminder failed across attempts instead of
-- only the latest error.

ALTER TABLE reminder_outbox
  ADD COLUMN IF NOT EXISTS attempts_log JSONB NOT NULL DEFAULT '[]'::jsonb;
