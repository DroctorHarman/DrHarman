# Clinical Operations Dashboard — Deployment Runbook

Applies to the `/dashboard` workspace in `drharmanclinic-premium-landing-page`.

---

## 1. Vercel project settings

| Setting | Value |
|---|---|
| Framework Preset | Next.js |
| **Root Directory** | `drharmanclinic-premium-landing-page` |
| Build Command | `npm run build` (default) |
| Install Command | `npm install` (default) |
| Node.js | 22.x |

The repository root is **not** the app — the Next.js app lives in the subfolder above.

---

## 2. Environment variables

Set each for **Production** and **Preview** (and Development for local).

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | **Yes** | Postgres for appointments, cases, patients |
| `ADMIN_PASSWORD` | **Yes** | Bootstrap credential (≥ 12 chars). Creates the first `admin` account on first login; ignored afterwards. Without it, `/admin` denies access **and** the dashboard runs in open demo mode |
| `ADMIN_SESSION_SECRET` | **Yes** | Signs session cookies separately from the password (enables independent revocation) |
| `NEXT_PUBLIC_SITE_URL` | **Yes** | Canonicals, sitemap, JSON-LD, Open Graph |
| `NEXT_PUBLIC_SITE_VARIANT` | Optional | `editorial` (default) or `classic` |
| `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` | Optional | Instant booking alerts |
| `LEAD_WEBHOOK_URL` | Optional | Make / n8n / GHL relay |
| `PG_POOL_MAX` | Optional | Pool size (default 5) |
| `CRON_SECRET` | **Yes** (for reminders) | Bearer token for `GET /api/cron/follow-ups` |

> Generate secrets with `openssl rand -base64 32`. Never commit `.env.local`.

---

## 3. Database migrations

Apply in order, before the first deploy that uses the dashboard:

```bash
# From drharmanclinic-premium-landing-page/
npm run db:push            # or run the SQL files manually
```

| File | Adds |
|---|---|
| `drizzle/0000_initial.sql` | `appointments`, `messages` (already applied on existing sites) |
| `drizzle/0001_dashboard_pipeline.sql` | `pipeline_stage`, `stage_updated_at` |
| `drizzle/0002_surgical_cases.sql` | `surgical_cases` |
| `drizzle/0003_patients.sql` | `patients` |
| `drizzle/0004_audit_events.sql` | `audit_events` |
| `drizzle/0005_reminder_sent.sql` | `patients.reminder_sent_at` |
| `drizzle/0006_staff_users.sql` | `staff_users` |
| `drizzle/0007_reminder_outbox.sql` | `reminder_outbox` |
| `drizzle/0008_staff_token_version.sql` | `staff_users.token_version` (session revocation) |
| `drizzle/0009_reminder_attempt_log.sql` | `reminder_outbox.attempts_log` (delivery history) |
| `drizzle/0010_staff_event_log.sql` | `staff_users.events_log` (account change history) |

All are **idempotent** (`IF NOT EXISTS` / `ADD COLUMN IF NOT EXISTS`) and safe to re-run.

> **`0008_staff_token_version.sql` is required before deploying this build.** Staff sign-in reads
> `staff_users.token_version` and fails closed if the column is missing — apply the migration first,
> then deploy.

---

### 3.0 Staff accounts

After the first migration and deploy:

1. Sign in at `/admin/login` with username `admin` and the configured `ADMIN_PASSWORD`. This creates
   the owner account and disables the bootstrap path.
2. Add the rest of the team — either in **Settings → Staff accounts** (owner accounts only), or:

```bash
npm run staff -- add nurse.ahmed <password> "Ahmed (reception)"
npm run staff -- list
```

Owners cannot disable themselves, and the last active owner cannot be disabled.

Passwords are reset in-app: **Settings → Staff accounts → Reset**. The CLI remains the break-glass
path when the dashboard itself is unreachable:

```bash
npm run staff -- passwd <username> <password>
```

Failed reminders can be re-queued from **Operations → Reminder queue → Failed → Re-queue**, which
resets the row to `pending` with `attempts = 0`; the next cron run delivers it. Each row expands to
show the last five delivery attempts (`reminder_outbox.attempts_log`).

A reset bumps the account's `token_version` (`drizzle/0008_staff_token_version.sql`), which is bound
into the signed cookie — every session already issued to that account stops verifying immediately.
Disabling an account has the same effect.

Passwords must be ≥ 12 characters and are stored as scrypt hashes. Disable a leaver with
`npm run staff -- disable <username>`.

> Existing sessions are invalidated when `ADMIN_PASSWORD` or `ADMIN_SESSION_SECRET` changes, and
> sessions issued before the multi-user change must sign in again.

### 3.1 Optional demo seed

On a fresh database the registry tables are empty. Load the synthetic dataset:

```bash
npm run db:seed
```

Idempotent (`ON CONFLICT DO NOTHING`). It seeds **patients** and **surgical_cases** only — never
`appointments`, which is the real intake path. Re-running is safe.

## 4. Post-deploy verification

```bash
BASE=https://your-domain.vercel.app

# 1. Uptime probe — expect {"ok":true,"db":"up",...}
curl -s "$BASE/api/health"

# 2. Dashboard must redirect to sign-in (auth configured)
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" "$BASE/dashboard"
# 307 -> https://your-domain.vercel.app/admin/login?next=%2Fdashboard

# 3. Staff API must reject anonymous calls
curl -s -o /dev/null -w "%{http_code}\n" -X PATCH \
  -H "Content-Type: application/json" -d '{"status":"confirmed"}' \
  "$BASE/api/admin/appointments/1"
# 401

# 4. Integration status (staff-only once ADMIN_PASSWORD is set)
curl -s -o /dev/null -w "%{http_code}\n" "$BASE/api/admin/integrations"
# 401

# 5. Sign in at /admin/login, then /dashboard loads the workspace.
```

`GET /api/health` returns booleans only — `alerts`, `config.auth`, `config.siteUrl` and an optional
short commit SHA. It never exposes tokens or the connection string.

---

## 5. Operating notes

- **Fail-closed by design.** Set `ADMIN_PASSWORD` in every deployed environment. Leaving it unset
  makes `/admin` deny access *and* leaves the dashboard open as a demo — acceptable locally, not in
  production.
- **No indexing.** The dashboard route group sets `robots: noindex, nofollow, nocache`.
- **PHI minimisation.** Lead alerts carry logistics only (name, phone, service, slot, language) —
  never symptom notes. The dashboard writes only pipeline stages, case stages and reminder flags;
  clinical documents stay in the hospital record system.
- **Rollback.** Revert the Vercel deployment; the schema additions are additive and safe to leave in
  place. `pipeline_stage` defaults to `new`, `surgical_cases`/`patients` are new tables.
- **Reminder queue.** Failed alerts stay in `reminder_outbox` and retry on the next cron run
  (5 attempts, then `failed`). Inspect with
  `SELECT status, count(*) FROM reminder_outbox GROUP BY status;`.
- **Reminder cron.** `vercel.json` schedules `GET /api/cron/follow-ups` daily at 07:00 UTC
  (10:00 Iraq). Set `CRON_SECRET`; Vercel passes it as the bearer token. Test safely with:
  `curl -H "Authorization: Bearer $CRON_SECRET" "$BASE/api/cron/follow-ups?dryRun=1"`.
- **Rate limiting** for admin login is per-instance in memory — add Vercel Firewall rules for
  production-grade protection.

---

## 6. Known follow-ups

- Question themes and condition-card taps are not tracked, so those analytics panels stay blank in
  live mode.
- Reminder delivery is a stored flag only; no scheduler sends the messages yet.
- The dashboard has no audit log of who changed a stage — worth adding before multi-staff use.
