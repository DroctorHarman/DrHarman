-- Dashboard pipeline persistence (Phase 9)
-- Idempotent: safe to re-run against an existing database.
--
-- Adds the clinic pipeline stage used by /appointments without touching the
-- public booking flow's `status` column ("pending" on insert).

ALTER TABLE appointments
  ADD COLUMN IF NOT EXISTS pipeline_stage VARCHAR(20) NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS stage_updated_at TIMESTAMP NOT NULL DEFAULT now();

-- Backfill: rows created before this migration have no explicit stage.
UPDATE appointments
   SET pipeline_stage = CASE
         WHEN status IN ('confirmed', 'completed', 'no_show', 'no-show') THEN status
         WHEN status = 'pending' THEN 'new'
         ELSE 'new'
       END
 WHERE pipeline_stage = 'new'
   AND status IS NOT NULL
   AND status <> 'pending';

CREATE INDEX IF NOT EXISTS appointments_pipeline_stage_idx ON appointments (pipeline_stage);
