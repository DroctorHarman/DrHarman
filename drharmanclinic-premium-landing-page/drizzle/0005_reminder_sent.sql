-- Follow-up reminder scheduling (Phase 15)
-- Idempotent: safe to re-run against an existing database.

ALTER TABLE patients
  ADD COLUMN IF NOT EXISTS reminder_sent_at TIMESTAMP;

CREATE INDEX IF NOT EXISTS patients_reminder_due_idx
  ON patients (reminder_enabled, follow_up_date_key);
