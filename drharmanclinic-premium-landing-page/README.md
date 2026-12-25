# DrHarman Clinic — Next.js app

## Setup

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev                  # http://localhost:3000 → redirects to /en
```

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes (for API/admin) | Postgres connection string, e.g. `postgresql://user:pass@host:5432/db?sslmode=require` |
| `ADMIN_PASSWORD` | Yes (for /admin + dashboard) | Min 12 chars. Without it, /admin and patient-data APIs deny access (fail-closed) and the dashboard runs in open demo mode. |
| `ADMIN_SESSION_SECRET` | Strongly recommended | Separate cookie-signing secret. If unset, the password itself signs cookies (see `src/lib/admin-auth.ts`). |
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Canonical domain, e.g. `https://drharman.example.com`. Without it, canonicals/sitemap/JSON-LD point at the Vercel URL. |
| `NEXT_PUBLIC_SITE_VARIANT` | No (default `editorial`) | Design variant for the dual-site setup: `editorial` (dr-harman) or `classic` (doctorharmanclinic). Content is identical — design only. |
| `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` | Recommended | Instant lead alerts (logistics only, never PHI). `TELEGRAM_CHAT_ID` may be comma-separated for fan-out. See `docs/atlas-md/phase-1/TELEGRAM-ALERT-SETUP.md`. |
| `LEAD_WEBHOOK_URL` | No | Optional generic JSON webhook relay (Make.com / n8n / GHL) for lead alerts. |
| `PG_POOL_MAX` | No (default 5) | Postgres pool size for the serverless driver. |

## Database

Schema lives in `src/db/schema.ts`. Initial migration: `drizzle/0000_initial.sql`.

```bash
# Create tables from the migration (migrations only — never `drizzle-kit push`
# against production: it diffs live DB state and can silently mutate schema)
psql "$DATABASE_URL" -f drizzle/0000_initial.sql
```

## Commands

```bash
npm run dev        # local dev
npm run build      # production build (passes without a live DB)
npm run lint
npm run typecheck
npm test           # vitest — validation / clinic-hours / dashboard / i18n / request-guard
```

CI (`.github/workflows/ci.yml`) runs lint + typecheck + tests + build on every PR.

## Notes

- Clinic hours: Sat–Wed 16:00–19:30 Asia/Baghdad, Thu/Fri closed (`src/lib/clinic.ts`).
- Appointment submissions are *requests* confirmed by phone — not confirmed slots.
- `/admin` shows patient data; it is `noindex` and excluded in `robots.ts`.

## Clinical operations dashboard (demo)

A premium, multi-page clinic administration dashboard for Dr. Harman Saber Nanekeli, built on the
same Next.js app. **All patient, request and case data is synthetic.**

| Route | Page |
|---|---|
| `/dashboard` | Clinic overview — live status, KPIs, charts, next-session schedule, follow-ups |
| `/appointments` | Booking pipeline — kanban/list, filters, request drawer, walk-in logging, CSV |
| `/procedures` + `/procedures/[focus]` | Surgical & endoscopy registry with stage tracking |
| `/patients` | Privacy-safe directory — masked IDs/phones, follow-ups, endoscopy/biopsy status |
| `/conditions` | Condition & referral analytics (also `/education` → redirect) |
| `/settings` | Profile, editable hours, notifications, theme, data controls |

```bash
npm run dev   # then open http://localhost:3000/dashboard
```

- Demo states: `?demo=empty`, `?demo=error`.
- Deep links: `?request=REQ-2041`, `?patient=PT-4821`, `?case=SG-118`.
- Light + clinical dark themes persist per device; hours changes update the live open/closed banner.
- Access control: set `ADMIN_PASSWORD` (≥ 12 chars) and `ADMIN_SESSION_SECRET`; the dashboard then
  requires the same staff session as `/admin` and returns users to `/dashboard` after sign-in.
  Without a password (local demo), the synthetic workspace stays open.
- Pipeline persistence: apply `drizzle/0001_dashboard_pipeline.sql` (or `npm run db:push`). With a
  staff session, `/appointments` loads real rows from `GET /api/appointments` and saves stage
  changes through `PATCH /api/admin/appointments/[id]` (with rollback on failure). Without a
  session, stage changes remain browser-only.
- Case registry: apply `drizzle/0002_surgical_cases.sql`. `/procedures` hydrates from
  `GET /api/admin/cases` and saves stage changes through `PATCH /api/admin/cases/[id]`
  (`{ stage, value }`), again with rollback on failure.
- Patient directory: apply `drizzle/0003_patients.sql`. `/patients` hydrates from
  `GET /api/admin/patients` and saves reminder toggles through
  `PATCH /api/admin/patients/[id]` (`{ reminderEnabled }`). `/settings` shows live integration
  status (booleans only) from `GET /api/admin/integrations`.
- Analytics: `/conditions` aggregates live volume, demand, funnel and procedure mix from
  `GET /api/admin/analytics`. Question themes and card taps are not tracked, so those panels show a
  labelled note instead of demo numbers.
- Staff accounts: apply `drizzle/0006_staff_users.sql`. Sign in once with username `admin` and
  `ADMIN_PASSWORD` to create the owner, then manage the team in **Settings → Staff accounts** (owners
  only) or with `npm run staff -- add|list|passwd|disable`. Owners can also reset any password
  in-app (**Reset** on each row); the reset is audited, never stores the plaintext, and revokes every
  session already issued to that account. Each account also keeps a bounded history of its changes
  (created, enabled, disabled, password reset) shown under the account row.
- Demo seed: `npm run db:seed` loads the synthetic patient directory and case registry (idempotent,
  never touches `appointments`).
- Operations health at `/ops`: reminder queue depth, delivery failures, unprocessed requests older
  than 24 hours and overdue follow-ups — counts and ages only, no patient detail. The reminder queue
  is paginated (queued / failed / sent) and each row links through to its patient.
- Operations health works offline too: in local/demo mode `/ops` derives its numbers from the
  synthetic clinic dataset and shows a “Demo data” badge instead of an error.
- The operations page shows the clinic's wall clock in Iraq time (GMT+3, no DST) so queue dates are
  unambiguous for staff in other time zones.
- Each staff account keeps its own change history, with the same detail the global audit feed shows
  and a “last change” time in the disclosure summary.
- The clinic overview carries a “Reminders waiting” tile (queued + failed, tone by severity) that
  links through to the operations page where retries happen.
- Staff changes read the same sentence in the global audit feed and in each account's own history —
  one wording, defined once.
- Every date the dashboard shows is an Iraq date: instants are converted to the clinic's calendar day
  before they are labelled, so a late-evening event is never filed under the previous day.
- The Operations nav item shows how many reminders are waiting (queued + failed), from the same number
  the overview tile uses, and names itself for screen readers.
- The audit feed collapses a burst of identical changes on one record into a single line (“N in
  total”) with the earlier rows behind a disclosure.
- The audit trail can be downloaded as CSV for the active filter, timestamped on the clinic's wall
  clock and capped at the newest 100 rows (stated in the confirmation).
- The audit trail can be searched by reference, staff username or detail, on top of the entity filter,
  and the search carries into the CSV export.
- The Appointments badge turns rose and says how many requests are overdue when any have sat past
  24 hours — one number, not two.
- The reminder queue can be downloaded as CSV for the active tab, with each row's attempt history.
- Audit exports are named after the filter and search term that produced them.
- The reminder queue exports as a single CSV covering queued, failed and delivered reminders.
- The Patients badge turns rose and says how many follow-ups have slipped past their date.
- The audit search box suggests the references and usernames that actually appear in the trail.
- The reminder queue can be narrowed by reference or by how long a reminder has been waiting.
- The audit trail pages back through history with “Load older activity”.
- All exports share one CSV writer, so quoting and filenames behave the same everywhere.
- The audit export pages through the whole filtered trail (up to 1000 rows) instead of one page.
- The reminder queue remembers its tab, search and age filter between visits.
- The operations page shows the newest changes next to the queue, linking to the full trail.
- The activity feed remembers its entity filter and search between visits.
- The reminder queue export matches the active search and age filter, and says so in the filename.
- The clinic overview shows the newest changes next to the numbers they explain.
- The reminder queue pulls the reader back into range when sending a reminder shrinks the queue under
  them.
- Every audit row links to the page that owns its record, opening with that reference already filtered.
- A single reminder's full history can be downloaded from its row, without exporting the whole queue.
- Accessibility: `npm test` runs axe-core over all seven routes in both themes plus a WCAG contrast
  check of every design-token pair, so palette or markup regressions fail the build.
- Overview quick actions reach **Operations health** (`/ops`) and **Staff & access** (`/settings`).
- Recent activity on **Settings** can be filtered by entity type (appointments, cases, patients,
  staff, reminders) — the filter is whitelisted before it reaches the database.
- Reminder cron: apply `drizzle/0005_reminder_sent.sql` and `0007_reminder_outbox.sql`, then set
  `CRON_SECRET`. Vercel Cron calls `GET /api/cron/follow-ups` daily (07:00 UTC / 10:00 Iraq);
  `?dryRun=1` previews the batch. Failed alerts are retried from `reminder_outbox` (5 attempts).
- Pipeline board: drag-and-drop for mouse, explicit back/forward buttons for keyboard, and a
  dismissible undo bar after every stage change (server-backed requests are corrected in the
  database too).
- Case registry: each stage tile has explicit Back / forward / Block controls with descriptive
  accessible names, plus a dismissible undo bar after every stage change.
- Audit trail: apply `drizzle/0004_audit_events.sql`. Every pipeline stage, case stage and
  reminder change is appended to `audit_events` (no clinical content) and shown in the Settings
  "Recent activity" card via `GET /api/admin/audit`.
- Deployment: see `docs/dashboard/DEPLOYMENT.md` for Vercel settings, required environment
  variables, the three dashboard migrations and a post-deploy verification checklist.
- Full architecture, token tables and the 30-minute roadmap:
  [`../docs/dashboard/ARCHITECTURE.md`](../docs/dashboard/ARCHITECTURE.md).
