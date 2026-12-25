-- Patient directory & follow-up reminders (Phase 11)
-- Idempotent: safe to re-run against an existing database.
--
-- Mirrors `patients` in src/db/schema.ts. Reminder state is a single boolean so
-- the dashboard's mute/enable toggle is a one-column UPDATE.

CREATE TABLE IF NOT EXISTS patients (
  id SERIAL PRIMARY KEY,
  patient_ref VARCHAR(40) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  age INTEGER NOT NULL,
  sex VARCHAR(1) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  conditions JSONB NOT NULL DEFAULT '[]'::jsonb,
  last_visit_date_key VARCHAR(40),
  follow_up_date_key VARCHAR(40),
  endoscopy VARCHAR(20) NOT NULL DEFAULT 'none',
  biopsy VARCHAR(20) NOT NULL DEFAULT 'none',
  reminder_enabled BOOLEAN NOT NULL DEFAULT true,
  notes_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  updated_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS patients_follow_up_idx ON patients (follow_up_date_key);
CREATE INDEX IF NOT EXISTS patients_reminder_idx ON patients (reminder_enabled);
