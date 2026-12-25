-- Session revocation (Phase 25)
-- Idempotent: safe to re-run against an existing database.
--
-- Each staff account carries a session token version. The version is bound into
-- the signed session cookie, so bumping it (on a password reset) immediately
-- invalidates every session previously issued to that account.

ALTER TABLE staff_users
  ADD COLUMN IF NOT EXISTS token_version INTEGER NOT NULL DEFAULT 1;
