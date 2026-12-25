-- Operational audit trail (Phase 14)
-- Idempotent: safe to re-run against an existing database.

CREATE TABLE IF NOT EXISTS audit_events (
  id SERIAL PRIMARY KEY,
  entity_type VARCHAR(20) NOT NULL,
  entity_id INTEGER NOT NULL,
  entity_ref VARCHAR(40) NOT NULL,
  action VARCHAR(40) NOT NULL,
  detail TEXT,
  actor VARCHAR(120),
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS audit_events_created_at_idx ON audit_events (created_at DESC);
CREATE INDEX IF NOT EXISTS audit_events_entity_idx ON audit_events (entity_type, entity_id);
