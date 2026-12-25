-- Reminder delivery outbox (Phase 18)
-- Idempotent: safe to re-run against an existing database.

CREATE TABLE IF NOT EXISTS reminder_outbox (
  id SERIAL PRIMARY KEY,
  patient_id INTEGER NOT NULL,
  patient_ref VARCHAR(40) NOT NULL,
  due_date VARCHAR(40) NOT NULL,
  payload JSONB NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  sent_at TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS reminder_outbox_patient_due_idx
  ON reminder_outbox (patient_id, due_date);

CREATE INDEX IF NOT EXISTS reminder_outbox_status_idx
  ON reminder_outbox (status, created_at);
