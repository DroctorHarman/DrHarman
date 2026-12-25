-- Surgical & endoscopy case registry (Phase 10)
-- Idempotent: safe to re-run against an existing database.
--
-- Mirrors `surgicalCases` in src/db/schema.ts. Stages are four narrow columns so
-- a stage change is a single-row UPDATE.

CREATE TABLE IF NOT EXISTS surgical_cases (
  id SERIAL PRIMARY KEY,
  case_ref VARCHAR(40) NOT NULL UNIQUE,
  patient_id VARCHAR(40) NOT NULL,
  patient_name VARCHAR(160) NOT NULL,
  procedure VARCHAR(40) NOT NULL,
  case_date VARCHAR(40) NOT NULL,
  case_time VARCHAR(20),
  theatre_room VARCHAR(40) NOT NULL,
  stage_pre_op VARCHAR(20) NOT NULL DEFAULT 'pending',
  stage_consent VARCHAR(20) NOT NULL DEFAULT 'pending',
  stage_theatre VARCHAR(20) NOT NULL DEFAULT 'pending',
  stage_follow_up VARCHAR(20) NOT NULL DEFAULT 'pending',
  follow_up_date VARCHAR(40),
  notes TEXT,
  anaesthetist VARCHAR(120),
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  updated_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS surgical_cases_case_date_idx ON surgical_cases (case_date);
CREATE INDEX IF NOT EXISTS surgical_cases_theatre_idx ON surgical_cases (theatre_room, case_date);
