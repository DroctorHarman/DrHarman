# Clinical Operations Dashboard — Architecture & Delivery

**Dr. Harman Saber Nanekeli** · Senior Specialist in General & Laparoscopic Surgery
CMC Private Hospital, Koya Street, Erbil · +964 750 357 7951

A premium, multi-page clinical practice and patient-operations dashboard built inside the existing
Next.js app. It is a **synthetic demo**: every patient, request and case is fictional.

---

## 1. Routes

| Route | Page | Purpose |
|---|---|---|
| `/dashboard` | Clinic overview | Live status, 5 KPIs, weekly volume, procedure mix, endoscopy split, next-session schedule, follow-ups |
| `/appointments` | Booking pipeline | Kanban + list, condition filters, request detail drawer, walk-in logging, CSV export |
| `/procedures` | Case registry | All surgical & endoscopy cases, stage tracking, theatre status |
| `/procedures/[focus]` | Registry filter | `laparoscopic`, `endoscopy`, `bariatric`, `thyroid`, `breast`, `colorectal` |
| `/patients` | Patient directory | Masked IDs/phones, condition tags, follow-ups, endoscopy/biopsy status |
| `/conditions` | Conditions analytics | Demand, funnel, card-tap conversion, common questions |
| `/settings` | Clinic settings | Profile, editable hours, notification rules, theme, data controls |
| `/education` | Alias | 307 → `/conditions` |

The routes live in the `(clinic)` route group, so URLs stay exactly as specified without colliding
with the public `/[lang]` site tree.

---

## 2. File tree

```text
src/app/(clinic)/
  layout.tsx                     # theme boot script, providers, shell, metadata
  loading.tsx                    # route-level skeleton boundary
  dashboard/page.tsx             # overview + schedule + follow-ups
  appointments/page.tsx          # pipeline board/list + filters + export
  procedures/page.tsx            # registry (all)
  procedures/[focus]/page.tsx    # registry (focus, validated)
  patients/page.tsx              # directory + privacy controls
  conditions/page.tsx            # analytics
  settings/page.tsx              # profile, hours, notifications, appearance

src/components/dashboard/
  shell/
    AppShell.tsx                 # skip link, desktop sidebar, mobile drawer, topbar, footer
    Sidebar.tsx                  # collapsible nav, nested procedure links, live hours card
    Topbar.tsx                   # route title, ⌘K search, status pill, theme, notifications, profile
    nav.ts                       # nav model + route metadata
  providers/
    ClinicProvider.tsx           # requests, cases, patients, hours, settings, load state, actions
    ToastProvider.tsx            # accessible toast stack
  theme/
    ThemeProvider.tsx            # persisted light/dark + pre-paint boot script
  ui/
    Button.tsx  Card.tsx  Badge.tsx  Avatar.tsx  KpiCard.tsx  PageHeader.tsx
    Skeleton.tsx                 # KPI/chart/table/list/sidebar skeletons
    EmptyState.tsx               # first-run, filtered, error, complete
    Overlay.tsx                  # Drawer + Dialog with focus trap
    EmergencyBanner.tsx          # ED disclaimer
    ClinicStatusBanner.tsx       # live open/closed + countdown + week strip
    tone.ts                      # static tone → Tailwind class maps
  charts/
    ChartCard.tsx                # card + legend + screen-reader data table
    AppointmentVolumeChart.tsx   # Recharts grouped bars
    DonutChart.tsx               # reusable donut with centre label
    ProcedureMixChart.tsx        # donut + interactive legend
    EndoscopySplitChart.tsx      # OGD vs colonoscopy
    FunnelChart.tsx              # animated confirmation funnel
    RankedBarList.tsx            # condition demand
    Sparkline.tsx                # animated KPI sparkline
  appointments/
    RequestCard.tsx              # draggable pipeline card
    RequestDrawer.tsx            # note, contact actions, stage stepper
    NewRequestDialog.tsx         # validated walk-in/phone request form
  procedures/ProcedureRegistry.tsx
  patients/PatientDrawer.tsx

src/lib/dashboard/
  types.ts                       # domain model + condition/procedure metadata
  clinic-hours.ts                # Iraq-time open/closed engine (pure)
  clinic-hours.test.ts           # 15 timezone/status tests
  format.ts                      # date keys, countdowns, masking, relative time
  mock-data.ts                   # synthetic clinic data + analytics
  mock-data.test.ts              # referential + schedule invariants
  safe-redirect.test.ts          # redirect target hardening
  settings.ts                    # settings + notification types
  storage.ts                     # SSR-safe localStorage helpers
  cx.ts                          # class-name join

src/styles/dashboard-tokens.css  # design tokens (light + clinical dark)
next.config.ts                   # /education redirect, dev preview frame policy
```

---

## 3. Dependencies & install

```bash
cd drharmanclinic-premium-landing-page
npm install
# dashboard-only additions (already saved to package.json):
npm install lucide-react recharts framer-motion
```

| Library | Version | Use |
|---|---|---|
| `next` | 16.2.6 | App Router, route group, metadata |
| `react` / `react-dom` | 19.2.6 | Client providers and views |
| `tailwindcss` | 4.1.17 | `@theme` token bridge, utility classes |
| `recharts` | 3.11.3 | Volume bars + donut charts |
| `lucide-react` | 1.96.0 | Medical/UI icons |
| `framer-motion` | 15.0.3 | Calm entrance, funnel/sparkline, drawer/toast |

Commands:

```bash
npm run dev        # http://localhost:3000/dashboard
npm run lint
npm run typecheck
npm test           # 150 tests
npm run build
```

---

## 4. Design tokens

Defined once in `src/styles/dashboard-tokens.css`. Tailwind v4 emits utilities that reference the
CSS variables, so the dark palette is applied by overriding variables on `<html data-theme="dark">` —
no duplicated `dark:` class strings.

### Light — clinical white

| Token | Value | Token | Value |
|---|---|---|---|
| `dash-bg` | `#F8FAFC` | `dash-ink` | `#0F172A` |
| `dash-surface` | `#FFFFFF` | `dash-ink-2` | `#334155` |
| `dash-surface-2` | `#F8FAFC` | `dash-muted` | `#64748B` |
| `dash-surface-3` | `#F1F5F9` | `dash-faint` | `#94A3B8` |
| `dash-line` | `#E2E8F0` | `dash-line-strong` | `#CBD5E1` |
| `dash-primary` | `#0D9488` | `dash-primary-strong` | `#0F766E` |
| `dash-primary-soft` | `#CCFBF1` | `dash-primary-ink` | `#115E59` |
| `dash-on-primary` | `#FFFFFF` | `dash-sky` | `#0284C7` |
| `dash-indigo` | `#4F46E5` | `dash-emerald` | `#059669` |
| `dash-amber` | `#D97706` | `dash-rose` | `#E11D48` |
| `dash-violet` | `#7C3AED` | `dash-radius-card` | `18px` |

Status colour semantics: **Confirmed** emerald · **Pending** amber · **Urgent/No-show** rose ·
**Endoscopy** sky · **Surgery** indigo.

### Clinical dark — deep surgical slate

| Token | Value | Token | Value |
|---|---|---|---|
| `dash-bg` | `#0B1220` | `dash-ink` | `#F1F5F9` |
| `dash-bg-deep` | `#080E18` | `dash-ink-2` | `#CBD5E1` |
| `dash-surface` | `#111827` | `dash-muted` | `#94A3B8` |
| `dash-surface-2` | `#16202F` | `dash-faint` | `#64748B` |
| `dash-surface-3` | `#1E293B` | `dash-line` | `rgba(255,255,255,0.08)` |
| `dash-primary` | `#2DD4BF` | `dash-line-strong` | `rgba(255,255,255,0.16)` |
| `dash-primary-soft` | `rgba(45,212,191,0.13)` | `dash-primary-ink` | `#99F6E4` |
| `dash-on-primary` | `#04211D` | `dash-sky` | `#38BDF8` |
| `dash-indigo` | `#818CF8` | `dash-emerald` | `#34D399` |
| `dash-amber` | `#FBBF24` | `dash-rose` | `#FB7185` |
| `dash-violet` | `#A78BFA` | `dash-shadow-card` | inset hairline + deep drop |

Typography: Inter Variable for UI, Fraunces Variable for page titles, tabular numerals
(`.dash-tabular`) for every time, count and clinical stat. Touch targets ≥ 44px, visible focus
rings, reduced-motion respected via `MotionConfig reducedMotion="user"` and CSS media queries.

---

## 5. Architecture & state

```
<ClinicLayout>                    (clinic)/layout.tsx
  <script>THEME_BOOT_SCRIPT       pre-paint theme, no flash
  <ThemeProvider>                 light/dark persisted in localStorage
    <ClinicProvider>              requests · schedule · cases · patients · hours · settings
      <ToastProvider>             accessible announcements
        <MotionConfig>            reduced-motion aware
          <AppShell>              sidebar · topbar · skip link · footer
            {children}            page views
```

**ClinicProvider** owns the working state and exposes actions:

- `advanceRequest`, `setRequestStatus`, `addRequest`
- `setCaseStage`, `cycleCaseStage`
- `toggleReminder`
- `setHours`, `saveSettings`, `resetDemo`
- `status` (`loading` → `ready`/`error`), `reload`, shared `now` clock (30s tick)

Persistence is per browser and per clinic day (`savedAt` date key), so a demo never shows stale
dates. Settings, hours and theme survive reloads; changing hours immediately re-computes the live
status banner, sidebar card and KPI labels.

**Mock async layer:** pages start in `loading`, render layout-matched skeletons, then resolve after
~520ms. Demo states are URL-driven:

| URL | State |
|---|---|
| `/dashboard?demo=empty` | first-run empty states |
| `/appointments?demo=error` | error state + retry |
| `/appointments?request=REQ-2041` | deep-link into the request drawer |
| `/patients?patient=PT-4821` | deep-link into the patient drawer |
| `/procedures?case=SG-118` | expand a case row |

---

## 6. Interaction inventory

- **Sidebar** — collapsible desktop rail (persisted), nested procedure links, active indicators,
  mobile drawer with blurred backdrop, Escape to close, `aria-current`.
- **Topbar** — route title, ⌘K/Ctrl-K patient/request/case search, live open/closed pill, theme
  toggle, notification panel (pending requests, follow-ups, consent), profile menu.
- **Pipeline** — drag cards between six stages, keyboard-accessible advance buttons, detail drawer
  with stage stepper, call/WhatsApp actions, masked phone reveal, CSV export.
- **Registry** — focus tabs, search, “outstanding only”, expandable case detail, four-stage progress
  tracking (pre-op → consent → theatre → follow-up), CSV export.
- **Directory** — condition and follow-up filters, per-row phone reveal, reminder toggles, patient
  drawer with appointment history and privacy warnings.
- **Settings** — hours editor with validation and live preview, notification switches, theme cards,
  JSON export, confirmed demo reset.

---

## 7. Accessibility & privacy

- Skip link, semantic landmarks, `aria-current`, `aria-expanded`, `aria-pressed`, `role="switch"`.
- Drawer/dialog: focus trap, Escape, scroll lock, focus restoration, `aria-modal`, labelled titles.
- Charts: `role`-safe SVG plus a visually hidden data table (`ChartCard.srTable`).
- Colour is never the only signal — every badge has text and/or an icon.
- WCAG AA text contrast in both themes; solid primary buttons use a dedicated `on-primary` token.
- Emergency disclaimer on `/appointments` (and the ED route): severe pain, heavy bleeding or trouble
  breathing → nearest ED, not a clinic callback.
- IDs masked (`PT-••••-4821`), phones masked (`+964 750 ••• 7951`) with explicit reveal.
- Persistent warnings: no lab results, imaging or full records in chat/notes/dashboard.

---

## 8. 30-minute implementation roadmap

| Time | Work | Delivered |
|---|---|---|
| **0–5 min** | Setup, token file, brand constants, clinic hours engine | `dashboard-tokens.css`, `clinic-hours.ts` + tests |
| **5–12 min** | App shell, sidebar, routing, live status logic | `AppShell`, `Sidebar`, `Topbar`, `ClinicStatusBanner`, `(clinic)/layout.tsx` |
| **12–20 min** | KPIs, charts, pipeline, registry | `KpiCard`, Recharts components, `AppointmentsPage`, `ProcedureRegistry` |
| **20–26 min** | Skeletons, empty states, mock async data | `Skeleton`, `EmptyState`, `ClinicProvider`, demo modes |
| **26–30 min** | Responsive polish, a11y, emergency disclaimer, QA | Mobile cards/drawer, focus management, `lint` + `typecheck` + `test` + `build` |

---

## 9. QA results

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm test` | 693 tests / 73 files pass (timezone, data invariants, redirect hardening, pipeline + case + patient mapping, live analytics aggregation, route guards, audit trail, integration + health status) |
| `npm run build` | Pass — all 7 dashboard routes + nested focus routes compiled |
| Manual HTTP smoke | `/dashboard`, `/appointments`, `/procedures`, `/procedures/endoscopy`, `/patients`, `/conditions`, `/settings` → 200 |
| Auth guard smoke | With `ADMIN_PASSWORD` set: every dashboard route → `307 /admin/login?next=%2Fdashboard`; login page → 200. Without it (local demo): 200 |

---

## 10. Access control (Phase 8)

The dashboard is `noindex` and guarded by the clinic's existing staff session:

- `(clinic)/layout.tsx` calls `isAdminConfigured()` + `isAdminAuthenticated()`.
- If `ADMIN_PASSWORD` (≥ 12 chars) is configured, every dashboard route redirects unauthenticated
  visitors to `/admin/login?next=%2Fdashboard`.
- If it is **not** configured (local/demo), the synthetic workspace stays open so the preview remains
  usable. Set the password in Vercel → Environment Variables for Production & Preview to enforce it.
- `/admin/login` now honours a `next` target through `sanitizeRedirectTarget()` — same-origin paths
  only; absolute URLs, `//host`, backslashes, control characters and `/admin/login` itself are
  rejected. This prevents open redirects after sign-in.
- The dashboard profile menu links to the existing `/admin` operational inbox.

Production checklist: `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (separate cookie-signing secret),
and the dashboard environment variables already used by the public site.

> Route-level protection is not a data-layer guarantee. When real patient data is connected, enforce
> the same session on every API route and server action that reads or writes it.

## 11. Pipeline persistence (Phase 9)

Appointment stages are no longer browser-only when a staff session exists.

**Database**

```sql
-- drizzle/0001_dashboard_pipeline.sql (idempotent)
ALTER TABLE appointments
  ADD COLUMN IF NOT EXISTS pipeline_stage VARCHAR(20) NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS stage_updated_at TIMESTAMP NOT NULL DEFAULT now();
```

`pipeline_stage` is deliberately separate from the public booking `status` column
(`pending`), so the website flow is untouched. Apply with `npm run db:push` or run the SQL.

**Server**

| Endpoint | Auth | Purpose |
|---|---|---|
| `GET /api/appointments` | staff session | Returns clinic rows (already existed) — the dashboard hydrates from this |
| `PATCH /api/admin/appointments/[id]` | staff session | Writes `pipeline_stage` + `stage_updated_at` only |

The PATCH handler validates the id, validates the stage against the six pipeline values,
and returns `401` / `400` / `404` / `500` without leaking database internals.

**Client**

- `ClinicProvider` calls `GET /api/appointments` once the board is ready. On `200` with rows,
  those rows replace the synthetic requests and the page shows *“Live pipeline — stage changes
  are saved to the clinic database.”* On `401`/error/empty, the demo shell stays and the page
  shows *“Demo data — stage changes are stored in this browser only.”*
- `setRequestStatus` / `advanceRequest` update optimistically, PATCH the row, and **roll back**
  with an inline rose alert if the write fails — the board never shows a stage the server
  rejected.
- Synthetic requests (no `dbId`) stay local-only; nothing is sent for them.

**Mapping** (`src/lib/dashboard/pipeline-sync.ts`, pure + unit-tested)

DB rows become dashboard requests via `APT-<id>` references, keyword-mapped service labels
(gallbladder, hernia, colorectal, thyroid, breast, bariatric, OGD/colonoscopy) and an `unsure`
fallback for services the dashboard does not model. Unknown stages degrade to `new`.

**Verification performed**

| Check | Result |
|---|---|
| No session → `PATCH` / `GET /dashboard` | `401` / `307` → `/admin/login?next=%2Fdashboard` |
| Valid session → `PATCH` (no DB in sandbox) | reaches the DB layer, returns `500 server_error` |
| Valid session → invalid stage | `400 invalid_status` (before any DB call) |
| Valid session → `GET /dashboard` | `200` |
| Unit tests | 17 pipeline-mapping tests + 7 route-guard tests pass |

> Not exercised here: a real `UPDATE` against Postgres (no database in this sandbox). The SQL is
> idempotent and the route is verified up to the database boundary.

## 12. Case registry persistence (Phase 10)

The surgical & endoscopy registry now uses the same server-backed pattern as the appointment
pipeline.

**Database** — `drizzle/0002_surgical_cases.sql` (idempotent) creates `surgical_cases` with one
column per stage (`stage_pre_op`, `stage_consent`, `stage_theatre`, `stage_follow_up`), so a stage
change is a single-row `UPDATE` and theatre lists can be queried without JSON parsing.

**Server**

| Endpoint | Auth | Purpose |
|---|---|---|
| `GET /api/admin/cases` | staff session | Registry rows ordered by case date |
| `PATCH /api/admin/cases/[id]` | staff session | Writes one stage column + `updated_at` |

The PATCH body is `{ stage, value }`; both are validated against the four stage keys and four
stage states. `stageUpdate()` is an explicit switch, so no dynamic column index can ever be written.

**Client**

- `ClinicProvider` hydrates `cases` from `GET /api/admin/cases` once ready; on `200` with rows those
  become authoritative and `/procedures` shows *“Live registry — stage changes are saved to the
  clinic database.”*
- `cycleCaseStage` / `setCaseStage` update optimistically, PATCH the row, and **roll back** with an
  inline alert on failure.
- Synthetic cases (no `dbId`) remain local-only.

**Mapping** (`src/lib/dashboard/case-sync.ts`, pure + unit-tested)

Rows become `SG-<n>` cases with validated procedures (`lap_chole`, `hernia_mesh`, `laser_proctology`,
`thyroidectomy`, `breast_surgery`, `sleeve`, `bypass`, `ogd`, `colonoscopy`), a Theatre 1 fallback for
unrecognised rooms, and unknown stages degraded to `pending`. Rows with an unmodelled procedure are
dropped rather than mislabelled.

**Verification performed**

| Check | Result |
|---|---|
| No session → `GET /api/admin/cases`, `PATCH` | `401` / `401` |
| Valid session → valid stage (no DB in sandbox) | reaches the DB layer, returns `500 server_error` |
| Valid session → unknown stage / state | `400 invalid_stage` / `400 invalid_value` |
| Valid session → `/procedures` | `200` |
| Unit tests | 14 case-mapping tests + 7 case route-guard tests pass |

## 13. Patient directory & integration status (Phase 11)

**Database** — `drizzle/0003_patients.sql` (idempotent) creates `patients` with a single
`reminder_enabled` boolean, so the mute/enable toggle is a one-column `UPDATE`. A separate reminders
table was deliberately avoided: reminder history is a scheduling concern, not a directory field.

**Server**

| Endpoint | Auth | Purpose |
|---|---|---|
| `GET /api/admin/patients` | staff session | Directory rows ordered by follow-up date |
| `PATCH /api/admin/patients/[id]` | staff session | Writes `reminder_enabled` + `updated_at` only |
| `GET /api/admin/integrations` | open in demo, staff when configured | Booleans for DB / Telegram / webhook / sign-in / site URL |

The integrations endpoint returns **booleans only** — never tokens, chat ids, webhook URLs or the
connection string. It follows the same rule as the layout guard: readable when no `ADMIN_PASSWORD`
is configured (demo), staff-only once it is.

**Client**

- `ClinicProvider` hydrates `patients` from `GET /api/admin/patients`; `/patients` shows
  *“Live directory — reminder changes are saved to the clinic database.”* or the demo equivalent.
- `toggleReminder` flips optimistically, PATCHes, and rolls back with an inline alert on failure.
- `/settings` renders a **Live integrations** card from the status endpoint, with the environment
  variable name shown for each row (no values).

**Mapping** (`src/lib/dashboard/patient-sync.ts`, pure + unit-tested)

Rows become `PT-####` patients with validated condition tags, endoscopy and biopsy statuses; unknown
tags are dropped rather than rendered, and invalid values degrade to `none`.

**Verification performed**

| Check | Result |
|---|---|
| No session → `GET /api/admin/patients`, `PATCH` | `401` / `401` |
| No session → `GET /api/admin/integrations` (auth configured) | `401` |
| Valid session → `PATCH` reminder (no DB in sandbox) | reaches the DB layer, returns `500 server_error` |
| Valid session → non-boolean value | `400 invalid_value` |
| Valid session → `GET /api/admin/integrations` | `200` with five booleans, no secrets |
| Valid session → `/patients`, `/settings` | `200` / `200` |
| Unit tests | 15 patient-mapping tests + 6 reminder route tests + 3 integration-status tests |

## 14. Live analytics aggregation (Phase 12)

The Conditions page now reads the same tables the rest of the dashboard writes to.

**Server** — `GET /api/admin/analytics` (staff session) selects only aggregate columns:
`service`, `pipeline_stage`, `created_at` from `appointments` and `procedure` from
`surgical_cases`. No names, phones or notes are read or returned.

**Aggregation** (`src/lib/dashboard/analytics-aggregate.ts`, pure + unit-tested)

| Output | Source |
|---|---|
| Weekly volume (8 weeks) | `appointments.created_at` bucketed by Iraq calendar week |
| Most-requested conditions | `service` → condition keyword mapping, conversion per condition |
| Confirmation funnel | cumulative from the current stage (request → reviewed → confirmed → completed) |
| Procedure mix | `surgical_cases.procedure` |
| Endoscopy split | OGD vs colonoscopy case counts |

**Honest gaps** — two demo metrics cannot be derived and are returned empty:

- **Common questions** — they live in front-desk notes, not structured tables.
- **Condition-card taps** — no click tracking is wired.

The page renders a labelled note instead of fabricated numbers, hides the card-tap conversion card,
drops the invented deltas (`+18%`, `+2.4 pts`) in live mode, and switches the header badge to
**Live data** / **Demo data**. Division by zero is guarded for the card-tap bars and the OGD share.

**Verification performed**

| Check | Result |
|---|---|
| No session → `GET /api/admin/analytics` | `401` |
| Valid session (no DB in sandbox) | `500 server_error`, no internals leaked |
| Unit tests | 6 aggregation tests (empty, per-condition conversion, cumulative funnel, week bucketing, procedure mix, label alignment) + 4 route tests (auth, shape, no PII, 500) |

## 15. Deploy readiness (Phase 13)

**Health probe** — `GET /api/health` now returns configuration booleans alongside the database
check, so an uptime monitor can confirm the deployment is complete:

```json
{
  "ok": true,
  "db": "up",
  "alerts": { "telegram": true, "webhook": false },
  "config": { "auth": true, "siteUrl": true, "commit": "a1b2c3d" }
}
```

Still secret-free: no tokens, chat ids, webhook URLs or connection string. On failure it returns a
coarse `db` class (never the driver message) and `dbProvider` hint.

**Runbook** — `docs/dashboard/DEPLOYMENT.md` covers:

- Vercel root directory (`drharmanclinic-premium-landing-page`), Node 22
- Required vs optional environment variables
- The three dashboard migrations and their idempotency
- A copy-paste post-deploy checklist (`/api/health`, dashboard 307 → login, anonymous PATCH → 401)
- Rollback and PHI-minimisation notes

**Verification**

| Check | Result |
|---|---|
| `GET /api/health` without `DATABASE_URL` | `500`, `db: "unknown"`, `dbProvider: "unconfigured"`, no connection details |
| `GET /api/health` with a reachable DB | `200`, `ok: true` (covered by unit test) |
| Health payload scan | No `bot<id>:`, URLs, `DATABASE_URL` or `ADMIN_PASSWORD` |

## 16. Audit trail (Phase 14)

Every pipeline, case-stage and reminder change is now recorded.

**Database** — `drizzle/0004_audit_events.sql` (idempotent) creates an append-only
`audit_events` table: `entity_type`, `entity_id`, `entity_ref`, `action`, `detail`, `actor`,
`created_at`. It stores **no clinical content** — never names, phones or notes.

**Server**

| Endpoint | Auth | Purpose |
|---|---|---|
| `GET /api/admin/audit?limit=` | staff session | Recent events, limit clamped to 1–100 |

`recordAudit()` is called after each successful write:

| Route | action | detail |
|---|---|---|
| `PATCH /api/admin/appointments/[id]` | `stage_changed` | `→ confirmed` |
| `PATCH /api/admin/cases/[id]` | `stage_changed` | `consent: → complete` |
| `PATCH /api/admin/patients/[id]` | `reminder_updated` | `enabled` / `muted` |

Audit writes are **best-effort**: a failed insert is logged server-side and never fails the user's
action.

**Client** — `/settings` shows a **Recent activity** card (last 12 events) with relative timestamps.
The actor is `staff` until multi-user authentication exists.

**Verification**

| Check | Result |
|---|---|
| No session → `GET /api/admin/audit` | `401` |
| Valid session (no DB in sandbox) | `500 server_error` |
| Limit clamping | `9999 → 100`, `0 → 1`, `nope → 25` |
| Payload scan | No `notes`, `phone`, `fullName` or `patientName` |
| Unit tests | 3 audit-lib tests, 5 audit-route tests, plus one audit assertion in each of the three PATCH route suites |

## 17. Follow-up reminder scheduler (Phase 15)

Reminders are now actually delivered, not just flagged.

**Database** — `drizzle/0005_reminder_sent.sql` (idempotent) adds `patients.reminder_sent_at`
(timestamp, nullable) plus a composite index on `(reminder_enabled, follow_up_date_key)`.

**Cron route** — `GET /api/cron/follow-ups`

| Aspect | Detail |
|---|---|
| Schedule | `0 7 * * *` UTC = 10:00 Iraq (`vercel.json`) |
| Auth | `Authorization: Bearer $CRON_SECRET` — 503 when unset, 401 on mismatch |
| Selection | `reminder_enabled = true`, follow-up due (≤ today Iraq), and not already reminded for that follow-up |
| Batch | 50 per run, oldest due first |
| Delivery | `notifyFollowUpReminder` → Telegram / webhook, via the delivery outbox (§18) |
| Idempotency | stamps `reminder_sent_at`; re-sends only if a rescheduled follow-up date moved past the stamp |
| Dry run | `?dryRun=1` reports what would be sent without sending or stamping |

Alert payload carries callback essentials only (patient ref, name, phone, due date) — no clinical
notes, matching the existing lead-alert policy.

**Verification**

| Check | Result |
|---|---|
| No `CRON_SECRET` | `503 not_configured` |
| Wrong / missing bearer | `401`, nothing sent |
| Dry run | returns due list, no stamps |
| Send path | `sent: 1`, one `reminder_sent_at` stamp |
| Delivery failure | `failed: 1`, no stamp |
| No one due | `due: 0, sent: 0, failed: 0` |
| Unit tests | 7 cron-route tests + 2 reminder-alert tests |

## 18. Database seed script (Phase 16)

`npm run db:seed` loads the synthetic clinic dataset into Postgres so the live tables are not empty
on day one.

**Mapping** (`src/lib/dashboard/seed-rows.ts`, pure + unit-tested)

| Source | Table | Conflict key |
|---|---|---|
| `createMockClinicData().patients` | `patients` | `patient_ref` |
| `createMockClinicData().cases` | `surgical_cases` | `case_ref` |

**Deliberately not seeded: `appointments`.** That table is the real intake path from the public
booking form; mixing synthetic rows into it would corrupt the clinic's live pipeline. The dashboard
still shows demo requests when nobody is signed in.

**Safety**

- `ON CONFLICT (patient_ref | case_ref) DO NOTHING` — re-running never overwrites or duplicates.
- Runs in a single transaction; any failure rolls back and exits non-zero.
- Requires `DATABASE_URL`; without it the script exits `1` with a clear message.
- Prints inserted/total counts per table.

**Verification**

| Check | Result |
|---|---|
| No `DATABASE_URL` | exits `1`, `[seed] DATABASE_URL is required…` |
| Unit tests | 5 mapping tests (unique refs, field mapping, array copying, stage flattening, allowed enums) |

## 18. Multi-user staff authentication (Phase 17)

The shared password is now a **bootstrap credential**; real access is per-person.

**Database** — `drizzle/0006_staff_users.sql` (idempotent) creates `staff_users`
(`username` unique, `password_hash`, `display_name`, `role`, `active`).

**Passwords** — `src/lib/password.ts`: scrypt with a per-user 16-byte salt, stored as
`scrypt$<salt>$<hash>`. Verification uses `timingSafeEqual` and rejects non-canonical base64, so
appended junk cannot be silently ignored. No new dependencies.

**Sessions** — the signed cookie now carries the identity:

```
<expires>.<userId>.<base64url(username)>.<hmac>
```

The HMAC covers the user id, username and a fingerprint of `ADMIN_PASSWORD`, so:
- changing `ADMIN_PASSWORD` invalidates every session,
- tampering with the user id or username fails verification,
- old two-part cookies from before this phase are rejected (staff sign in again).

**Login flow** — `/admin/login` takes a username and password.

1. Look up the account, verify the scrypt hash, reject inactive accounts.
2. If no account matches and the table is **empty**, accept `ADMIN_PASSWORD` with username
   `admin` and create the owner account.
3. Once any account exists, `ADMIN_PASSWORD` no longer authenticates anyone.

**Staff CLI**

```bash
npm run staff -- list
npm run staff -- add nurse.ahmed <password> "Ahmed (reception)"
npm run staff -- passwd nurse.ahmed <password>
npm run staff -- disable nurse.ahmed
npm run staff -- enable nurse.ahmed
```

**Audit attribution** — the three write routes read `getStaffSession()` and pass the username to
`recordAudit`, so the Settings activity feed shows a person instead of `staff`.

**Verification**

| Check | Result |
|---|---|
| Login page | username + password fields render |
| No cookie → `/dashboard` | `307` → sign-in |
| Pre-phase two-part cookie | `307` (rejected) |
| Valid four-part cookie | `200`, staff API reaches the DB layer |
| Tampered user id | `307` |
| Tampered username | rejected (signature mismatch) |
| Unit tests | 5 password tests, 11 session tests, 10 staff-account tests |

## 18. Reminder retry outbox (Phase 18)

Reminders are delivered through an outbox so a Telegram/webhook outage cannot lose one.

**Database** — `drizzle/0007_reminder_outbox.sql` (idempotent) creates `reminder_outbox`
(`patient_id`, `patient_ref`, `due_date`, `payload` JSONB, `status`, `attempts`, `last_error`,
`created_at`, `sent_at`) with a **unique `(patient_id, due_date)`** index.

**Cron flow** (`GET /api/cron/follow-ups`)

1. **Enqueue** every due patient — `ON CONFLICT DO NOTHING`, so re-running the cron is idempotent.
2. **Drain** pending rows (`attempts < 5`), oldest first, delivering each once.

| Outcome | Row state | Patient |
|---|---|---|
| Delivered | `sent`, `sent_at` set, `attempts + 1` | `reminder_sent_at` stamped |
| Delivery failed | `pending`, `attempts + 1`, generic `last_error` | untouched → retried next run |
| 5th failure | `failed` | untouched |
| Invalid payload | `pending` with `last_error: invalid payload` | untouched |

`dryRun=1` performs **no writes at all** — it reports the due list and current queue depth.

**Pure helpers** (`src/lib/reminder-queue.ts`): `parsePayload` (strict), `isRetryable`,
`nextStatus`, `summarise`, `MAX_ATTEMPTS = 5`.

**Verification**

| Check | Result |
|---|---|
| Dry run | reports due list + `pending`, no enqueue, no delivery, no stamps |
| Delivery | outbox `sent`, one `reminder_sent_at` stamp |
| Failure | `pending`, `attempts: 1`, generic error, patient not stamped |
| Invalid payload | `invalid payload` recorded |
| Unit tests | 10 outbox tests (parse, retry policy, status transitions, summary) + 8 cron-route tests |

## 19. Staff management UI (Phase 19)

Owners can now manage accounts inside the dashboard instead of only via the CLI.

**Server**

| Endpoint | Auth | Purpose |
|---|---|---|
| `GET /api/admin/staff` | owner | Account list — never the password hash |
| `POST /api/admin/staff` | owner | Create an account |
| `PATCH /api/admin/staff/[id]` | owner | Enable / disable an account |

Every handler resolves the session with `getStaffSession()` and then checks `isOwner(userId)`,
returning `401` unauthenticated, `403` for staff accounts, and `400` for malformed input.

**Lockout guards**

- You cannot disable the account you are signed in as (`cannot_disable_self`).
- The last active owner can never be disabled (`last_owner` → `409`).

**Client** — `/settings` shows a **Staff accounts** card (visible only to owners; `403` hides it)
with an add-account dialog (username, display name, temporary password, role) and a per-row
enable/disable control.

**Verification**

| Check | Result |
|---|---|
| No session → `GET`/`POST`/`PATCH` | `401` |
| Non-owner | `403`, no database write |
| Invalid id / role / password / body | `400` |
| Duplicate username | `409` |
| Self-disable | `400 cannot_disable_self` |
| Last owner | `409 last_owner` |
| Valid session (no DB in sandbox) | `500 server_error` |
| Unit tests | 8 list/create tests + 6 enable/disable tests |

## 20. Pipeline keyboard moves & undo (Phase 20)

Drag-and-drop stays for mouse users; every stage change now also has a keyboard path and an undo.

**Keyboard**

- Each request card carries a **back** and **forward** control with an explicit destination in its
  accessible name — e.g. *“Move Sara Test back to New”*, *“Move Sara Test to Callback pending”*.
- The forward control is hidden at the terminal stage (`completed`); the back control is hidden at
  the first stage (`new`).
- `PREV_REQUEST_STATUS` (types.ts) defines the reverse path; a no-show returns to New for rebooking,
  and a completed visit can be corrected back to Confirmed.

**Undo**

- All three entry points (drag, card buttons, drawer stepper) go through one `moveRequest` helper.
- After a move, an `role="status"` bar announces the change and offers **Undo**, which restores the
  previous stage — including a server PATCH for live requests, so the database is corrected too.
- The bar is dismissible and replaced by the next move.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **308 tests / 43 files** (added 6 stage-path tests + 5 card interaction tests) |
| `npm run build` | Pass |
| Card tests (jsdom) | both directions render, back/forward call `onMove` with the right stage, first/terminal stages hide the irrelevant control |

## 21. Operations health page (Phase 21)

`/ops` answers “what needs chasing before the next clinic?” from one screen.

**Server** — `GET /api/admin/ops` (staff session required) reads three tables and returns **counts and
ages only**: no names, phones or notes, so the page is safe to leave on a shared clinic screen.

| Source | Rule |
|---|---|
| `reminder_outbox` | queued / sent / failed, retryable vs exhausted, age of the oldest queued row |
| `appointments` | requests still in `new` / `reviewed` / `callback` for more than 24 hours |
| `surgical_cases` | follow-up date already passed while `stage_follow_up` is not `complete` |

**Pure helper** — `src/lib/dashboard/ops-overview.ts` (`buildOpsOverview`) owns the rules so the page
and the tests share one definition. Unknown pipeline stages normalise to `new`; unparseable dates are
ignored rather than counted.

**Client** — four KPI cards (queued, delivered, failed, stale requests), a “What needs attention”
list that links through to the pipeline and case registry, an all-clear state, and skeleton/loading
and error states with retry.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **338 tests / 46 files** (19 helper tests, 5 route tests, 6 component tests) |
| `npm run build` | Pass — `/ops` and `/api/admin/ops` compiled |
| No session → `GET /api/admin/ops` | `401` |
| Valid session (no DB in sandbox) | `500 server_error` |
| `/ops` unauthenticated | `307` → `/admin/login` |
| `/ops` authenticated | `200` (renders the error state) |

## 22. In-app password reset (Phase 22)

Owners can reset any account from **Settings → Staff accounts → Reset**, replacing the CLI-only
`npm run staff -- passwd` flow.

**Server** — `POST /api/admin/staff/[id]/password`

| Input | Result |
|---|---|
| no session | `401` |
| malformed id | `400 invalid_id` |
| unparseable body / non-string password | `400 invalid_body` |
| password shorter than 12 characters | `400 password_too_short` |
| non-owner | `403 forbidden` |
| missing account | `404 not_found` |
| valid | `200 { ok, id, username }` |

The new password is scrypt-hashed in `updateStaffPassword` (`src/lib/staff-users.ts`) and written to
`staff_users`. It is never echoed back, logged, or copied into the audit trail — the audit row records
only *that* a reset happened, by which owner, to which account.

**Audit coverage** — the trail now records every staff-account change: `account_created`,
`account_enabled`, `account_disabled` and `password_reset` (`entity_type = "staff"`), all visible in
**Settings → Recent activity**.

**Client** — each staff row gains a **Reset** action opening a dialog with new-password and confirm
fields; the confirm must match and both must clear the 12-character minimum before the button enables.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **351 tests / 47 files** (10 password-reset route tests, 2 new audit assertions per staff route) |
| `npm run build` | Pass — `/api/admin/staff/[id]/password` compiled |
| No session / non-owner / bad id / short password | `401` / `403` / `400` / `400` |
| Valid owner reset (no DB in sandbox) | `500 server_error` |
| Audit rows contain no plaintext password | asserted by test |

**Known gap:** resetting a password does not revoke sessions already issued for that account —
sessions are signed, stateless cookies with an 8-hour expiry. The CLI remains the break-glass path.

## 23. Case registry keyboard moves (Phase 23)

The four-stage case tracker now has the same explicit, keyboard-operable moves as the appointment
pipeline.

**Stage path** — `NEXT_STAGE_STATE` / `PREV_STAGE_STATE` / `STAGE_STATE_META` (types.ts) define one
source of truth for both directions:

| State | Forward | Backward |
|---|---|---|
| Pending | In progress | — (hidden) |
| In progress | Complete | Pending |
| Complete | — (hidden) | In progress |
| Blocked | Pending | Pending |

**Controls** — each stage tile in the expanded row offers **Back**, a forward button labelled with the
destination state, and **Block / Unblock**. Every control names the patient, the stage and the
destination in its accessible name, e.g. *“Move Sara Test's Theatre back to In progress”*.

**Undo** — all moves go through one `moveStage` handler in `ProcedureRegistry`; a `role="status"` bar
announces the change and offers **Undo**, which restores the previous state through the same provider
path, so live registries receive the correcting PATCH and the audit row too.

**Shared paths** — `ClinicProvider` now imports `NEXT_STAGE_STATE` instead of keeping its own copy, so
the cycle button and the keyboard controls cannot drift apart.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **364 tests / 49 files** (6 stage-path tests, 7 registry interaction tests) |
| `npm run build` | Pass |
| Component tests | forward/back/unblock moves, terminal stage hides forward, undo restores, dismiss works, no-op is impossible |

## 24. Reminder queue drill-down (Phase 24)

`/ops` now lists the reminders behind the counts.

**Server** — `GET /api/admin/ops/queue?status=pending|failed|sent&page=&pageSize=`

- Staff session required (`401` otherwise); responses are `no-store`.
- `parseQueueQuery` clamps the status to the three known tabs, the page to ≥ 1 and the page size to
  `10 | 25 | 50`, so a malformed query can never ask for an unbounded scan.
- Rows carry `id`, `patientRef`, `dueDate`, `status`, `attempts`, a delivery error truncated to 160
  characters, `createdAt` and `sentAt` — **no names, phones or stored payload**.
- Ordering: oldest-first for queued/failed (most overdue at the top), newest-first for sent.

**Client** — `ReminderQueue` on `/ops`:

- Tabs (Queued / Failed / Sent) with live counts from the operations summary.
- Each row links to `/patients?patient=<patientRef>`, which opens that patient's drawer.
- Page-size select, Prev/Next with `Showing 1–10 of 25`, and per-tab empty states plus an
  error-with-retry state.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **393 tests / 51 files** (12 query tests, 8 queue-route tests, 8 component tests) |
| `npm run build` | Pass — `/api/admin/ops/queue` compiled |
| No session → queue endpoint | `401` |
| Valid session (no DB in sandbox) | `500 server_error` |
| `/ops`, `/patients?patient=…` | `200` |
| Response contains no patient name, phone or payload | asserted by test |

## 25. Session revocation (Phase 25)

A password reset now invalidates every session already issued to that account, instead of waiting out
the 8-hour cookie lifetime.

**Mechanism** — `staff_users.token_version` (migration `0008`) is bound into the session HMAC but is
*not* stored in the cookie:

```
hmac("staff:" + exp + ":" + userId + ":" + nameB64 + ":" + tokenVersion + ":" + pwFingerprint)
```

`getStaffSession()` reads the current version for the cookie's user id and re-signs. A mismatch fails
closed, so bumping the version is an immediate, global sign-out for that account.

**What bumps it**

| Event | Effect |
|---|---|
| Password reset (in-app or CLI `passwd`) | all existing sessions for that account stop verifying |
| Account disabled | `active = false` makes `getStaffSession()` return `null` immediately |

**Fail-closed properties**

- Unknown or inactive account → `null`.
- Unreadable `staff_users` table → `null` (the dashboard cannot run without it anyway).
- Changing `ADMIN_PASSWORD` still invalidates sessions via the existing password fingerprint.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **402 tests / 51 files** (5 new admin-auth tests, 4 new password-reset tests) |
| `npm run build` | Pass |
| Bump version → old cookie rejected | asserted |
| Fresh cookie at new version accepted | asserted |
| Disabled account / DB unreadable → rejected | asserted |
| Reset never stores the plaintext | asserted |

## 26. Accessibility sweep (Phase 26)

Two automated layers now guard the dashboard's WCAG AA claim.

**1. axe-core route sweep** — `src/components/dashboard/a11y.test.tsx`

Every route (`/dashboard`, `/appointments`, `/procedures`, `/patients`, `/conditions`, `/settings`,
`/ops`) is rendered inside the real shell and providers and audited with axe-core **in both themes**.
`color-contrast` is disabled because jsdom does not compute stylesheets — that rule is covered by the
second layer instead.

**2. Token contrast maths** — `src/lib/dashboard/contrast.ts` + `.test.ts`

axe cannot see contrast in jsdom, so the design tokens are parsed straight out of
`src/styles/dashboard-tokens.css`: alpha colours are composited over their real backdrop and the WCAG
ratio is computed for 26 token pairs (body text, secondary text, filled controls, status badges,
non-text indicators).

**Fixes the sweep found**

| Issue | Before | After |
|---|---|---|
| Light `faint` text | `#94a3b8` → **2.56:1** on white | `#5f6f85` → 5.12:1 |
| Light `muted` text | `#64748b` → 4.34:1 on `surface-3` | `#556580` → 5.39:1 |
| Dark `faint` text | `#64748b` → **3.73:1** on `surface` | `#8494a9` → 5.74:1 |
| Filled primary buttons | white on `#0d9488` → **3.74:1** | white on `#0f766e` → 5.47:1 |

`--color-dash-primary` stays `#0d9488` (the specified brand teal) for accents, borders and glows;
filled controls now use `--color-dash-primary-strong` with a `--color-dash-primary-ink` hover.

**Exemption raised here, closed in §29** — endoscopy sky (`#0ea5e9`) was 2.77:1 on white, below the
3:1 UI-component rule, and was the single exempt pair. Phase 29 darkened the token so no pair is
exempt any more.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **423 tests / 53 files** (14 axe route audits, 7 contrast tests) |
| `npm run build` | Pass |
| Harness sanity | a deliberately broken fixture (nameless button, missing `alt`, empty link) is caught |
| All 26 token pairs | meet their minimum in both themes |

## 27. Reminder re-queue (Phase 27)

Failed reminders can now be retried from the operations page instead of waiting for the cron to give
up.

**Server** — `POST /api/admin/ops/queue/[id]/retry`

| Input | Result |
|---|---|
| no session | `401` |
| malformed id | `400 invalid_id` |
| missing row | `404 not_found` |
| row not `failed` | `409 not_retryable` with the current status |
| valid | `200 { ok, id, patientRef, status: "pending" }` |

The update is a **conditional write** — `UPDATE … WHERE id = ? AND status = 'failed'` — so two staff
members clicking at once cannot double-requeue, and an already-sent reminder cannot be resurrected.
On success the row returns to `pending` with `attempts = 0` and a cleared `lastError`, and the next
cron run delivers it.

**Audit** — `entity_type = "reminder"`, action `reminder_requeued`, actor = the signed-in staff
member. It appears in **Settings → Recent activity** as “Reminder re-queued”.

**Client** — failed rows in the `/ops` queue gain a **Re-queue** button (absent on queued and sent
rows). Success toasts that delivery happens on the next reminder run; a refusal surfaces the mapped
reason rather than pretending it worked, and the list plus tab counts refresh afterwards.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **432 tests / 54 files** (6 route tests, 3 new component tests) |
| `npm run build` | Pass — `/api/admin/ops/queue/[id]/retry` compiled |
| No session → retry | `401` |
| Non-failed row | `409 not_retryable`, no audit row |
| Missing row | `404` |
| Component: button only on failed rows, POST fires, refusal reported | asserted |

## 28. Audit feed filters (Phase 28)

**Settings → Recent activity** can now be narrowed to one kind of change.

**Vocabulary** — `src/lib/dashboard/audit-filter.ts` owns the single definition used by the route, the
UI and the tests: `all | appointment | case | patient | staff | reminder`, with labels
(“Appointments”, “Cases”, …). `parseAuditFilter` trims, lower-cases and falls back to `all` for
anything unrecognised, so a crafted query string can never reach the database as a predicate.

**Server** — `GET /api/admin/audit?limit=&entity=`

- `entity` is optional; when absent no `WHERE` clause is added at all.
- `listRecentAudit(limit, entity?)` applies `eq(auditEvents.entityType, entity)` and still clamps the
  limit to 1–100.

**Client** — filter chips above the feed (`aria-pressed`, grouped with an accessible label). Selecting
one refetches, shows “Loading activity…”, and an empty filtered feed says *“No reminders activity
yet.”* rather than the generic empty message. **All** resets it.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **449 tests / 56 files** (8 filter tests, 4 new route tests, 5 settings component tests) |
| `npm run build` | Pass |
| Unfiltered request adds no `WHERE` clause | asserted |
| `entity=case` reaches the database as `"case"` | asserted via a spied `eq()` |
| Unknown entity ignored | asserted |
| Chips refetch, reset, and describe an empty filter | asserted |

## 29. Closing the sky contrast exemption (Phase 29)

Phase 26 left one documented exemption: endoscopy sky (`#0ea5e9`) measured **2.77:1** on white,
below the 3:1 required for graphical objects (WCAG 1.4.11). It was only used for chart series and
progress dots that sit beside a text label, so it was argued to be redundant — but an exemption that
has to be argued for is a maintenance trap.

**Fix** — the light token is now `--color-dash-sky: #0284c7`:

| | on `#FFFFFF` | on `surface-3` |
|---|---|---|
| before `#0ea5e9` | 2.77 | 2.53 |
| after `#0284c7` | **4.10** | **3.74** |

Dark theme keeps `#38bdf8` (8.28:1 on `surface`), so it already cleared the threshold.

**Test change** — `contrast.ts` now exports `EXEMPT_PAIRS` (pairs whose minimum is below 3:1) and the
test asserts it is **empty**. A future exemption has to be added deliberately, with a `note`, rather
than inherited silently. The visibility floor test was tightened from 2.5:1 to 3:1 for every pair.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **450 tests / 56 files** (contrast suite 8 tests; `EXEMPT_PAIRS` empty) |
| `npm run build` | Pass |
| Every token pair ≥ 3:1 in both themes | asserted |

## 30. Reminder attempt history (Phase 30)

A failed reminder now shows *every* attempt, not just the latest error.

**Storage** — `reminder_outbox.attempts_log` (migration `0009`), a bounded JSONB array of
`{ at, ok, error }` entries. The cron appends one entry per attempt, delivered or failed, keeping the
most recent `MAX_ATTEMPT_LOG = 5` so a flapping channel cannot grow the column without limit.

**Pure helpers** — `parseAttemptsLog` (defensive: drops malformed entries, caps the list) and
`appendAttempt` (appends then trims). Both are unit-tested against null, strings, wrong types and
over-long histories.

**Server** — the queue endpoint returns `attemptLog` per row, re-parsed and re-truncated, alongside
the existing `attempts` count and `lastError`.

**Client** — each row with history gets a native `<details>` disclosure: “2 delivery attempts”,
listing timestamp · `delivered` (emerald) or the failure reason (rose). Native disclosure keeps it
keyboard-operable with no extra state.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **461 tests / 56 files** (8 history tests, 2 queue-route tests, 2 component tests) |
| `npm run build` | Pass |
| Malformed history dropped, not rendered | asserted |
| Cap enforced on append and on read | asserted |
| Cron writes the log alongside status/attempts | asserted |

## 31. Per-filter audit empty states (Phase 31)

The audit feed used a single line of muted text when it had nothing to show. It now uses the shared
`EmptyState` component, which distinguishes *why* the list is empty:

| Situation | State |
|---|---|
| Nothing has happened at all | `first-run` — “No activity yet”, explaining what will appear |
| A filter is active and matches nothing | `filtered` — “No reminders activity yet” plus a **Show all activity** button that clears the filter |

Both are `compact` so they sit inside the card without dominating it, and both inherit the component's
tone/icon treatment rather than bespoke markup.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **463 tests / 56 files** (3 new settings tests: first-run state, filtered state, reset from the empty state) |
| `npm run build` | Pass |
| “Show all activity” clears the filter and re-queries unfiltered | asserted |

## 32. Dashboard quick actions (Phase 32)

The overview's quick-action row now reaches the surfaces added since it was written:

| Action | Destination | Hint |
|---|---|---|
| New request | dialog | Walk-in or phone |
| Review pipeline | `/appointments` | *n* awaiting action |
| Theatre list | `/procedures` | *n* surgical cases |
| **Operations health** | `/ops` | Queue & overdue work |
| **Staff & access** | `/settings` | Accounts & audit |
| WhatsApp clinic | external | Patient questions |

Both new tiles follow the existing pattern (icon in a tinted square, label plus hint, whole tile is
one link). The staff tile points at `/settings`, where the staff card hides itself for non-owners, so
it is safe to show to every signed-in account.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **464 tests / 56 files** (1 new dashboard test asserting both hrefs) |
| `npm run build` | Pass |
| axe route sweep (all routes, both themes) | still clean |

## 33. Staff account change history (Phase 33)

The reminder attempt log pattern is now applied to staff accounts: each row remembers its own changes.

**Storage** — `staff_users.events_log` (migration `0010`), a bounded JSONB array of
`{ at, action, actor, detail? }` entries, capped at `MAX_STAFF_EVENTS = 10`.

**Pure helpers** — `src/lib/staff-events.ts`: `parseStaffEvents` (defensive read, drops unknown
actions and entries without a timestamp/actor), `appendStaffEvent` (append then trim),
`isStaffEventAction`. Actions are a closed set: `account_created`, `account_enabled`,
`account_disabled`, `password_reset`.

**Wiring** — `createStaffUser`, `setStaffActive` and `updateStaffPassword` each append an entry; the
routes pass `session.username` as the actor, so the history always names a person. `listStaff` maps
the stored log to `events` (newest last) — the password hash is still never selected.

**Client** — each staff row in **Settings → Staff accounts** gets a `<details>` disclosure
(“2 account changes”) listing relative time · action label · actor. Accounts with no history show
nothing.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **480 tests / 57 files** (13 helper tests, 1 route test, 2 settings component tests) |
| `npm run build` | Pass |
| Unknown action / missing actor dropped | asserted |
| Cap enforced on append and on read | asserted |
| Route never returns a password hash | asserted |
| Disclosure renders and hides when empty | asserted |

## 34. Demo data for the operations page (Phase 34)

`/ops` previously showed only an error state in local/demo mode, because both of its endpoints need a
database. It now degrades to synthetic data instead.

**Pure helpers** — `src/lib/dashboard/demo-ops.ts`:

- `demoOutboxRows(now)` — a fixed, deterministic outbox: 2 queued (one 30 h old), 2 failed (both
  exhausted, with attempt logs), 3 delivered.
- `buildDemoOverview({ requests, cases }, now)` — reuses the real `buildOpsOverview`, so the
  stale-request and overdue-follow-up numbers come from the clinic provider's own lists, not from a
  second copy of the rules.
- `filterDemoQueue(rows, filter)` — the same status/page/pageSize semantics as the queue endpoint.

**Client** — both `/ops` components read `syncMode` from `useClinic`. In `"local"` mode they build
the summary and paginate the queue in memory, skip every fetch, disable **Refresh** (with a title
explaining why) and show a **Demo data** badge. In `"server"` mode behaviour is unchanged.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **494 tests / 58 files** (11 demo-ops tests, 4 new component tests) |
| `npm run build` | Pass |
| Demo mode makes zero network calls | asserted |
| Demo mode shows no error state with an unreachable API | asserted |
| Tabs and pagination work locally | asserted |

## 35. Clinic wall clock on the operations page (Phase 35)

`/ops` now states which clock its numbers use, so nobody has to guess whether “24 Dec” is a Baghdad
date or their own.

**Pure helper** — `formatIraqClock(now)` in `clinic-hours.ts` returns `{ time, dateLabel, dateKey,
zoneLabel, timeZone }`, always computed in `Asia/Baghdad` via the existing `getIraqNow`. The zone label
is derived from `IRAQ_UTC_OFFSET_MINUTES`, so it can never drift from the hours engine
(`Iraq time · GMT+3`).

**Component** — `ClinicClock`:

- renders a neutral placeholder on the server and on the hydration pass, then fills in after mount, so
  server HTML and the first client render match (no hydration mismatch);
- ticks every 30 seconds and clears its interval on unmount;
- exposes a machine-readable `<time dateTime="2026-12-24">` alongside the visible label.

**Placement** — a strip above the summary: *“Clinic time · Thu 24 Dec · 21:14 · Iraq time · GMT+3”*
plus the note that reminder dates and follow-up days use the Iraq calendar (GMT+3, no DST).

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` | Pass |
| `npm test` | **506 tests / 60 files** (7 clock-helper tests, 5 component tests) |
| `npm run build` | Pass |
| Server markup contains no `<time>` and shows the placeholder | asserted via `renderToStaticMarkup` |
| Date rolls over at Iraq midnight (21:30Z → 00:30 next day) | asserted |
| Interval keeps ticking and is cleared on unmount | asserted |

## 36. Staff account history reaches parity with the audit feed (Phase 36)

The global audit feed already records every staff change (`entityType: "staff"`), and each account
carries its own bounded `events_log`. The per-account view was thinner than the feed it mirrors, so
this phase closed the gap.

**Pure helper** — `latestStaffEvent(events)` in `staff-events.ts` returns the newest entry (or `null`),
so the UI never has to know that `parseStaffEvents` keeps entries oldest-first.

**Recorded detail** — `staff-users.ts` now writes a `detail` line on every entry, matching the feed:

| Action | Detail |
|---|---|
| `account_created` | `role <role>` |
| `account_enabled` | `access restored` |
| `account_disabled` | `access revoked` |
| `password_reset` | `password replaced; existing sessions revoked` |

The password-reset detail is a fixed sentence — the plaintext is never stored, logged or echoed, and
a test asserts the submitted password cannot appear in the recorded detail.

**UI** — the per-account disclosure is now its own `AccountHistory` component:

- summary reads **“N account changes · last <relative time>”**, so a recently touched account is
  visible without opening it;
- each row renders time · action · actor · **detail**, the same fields the global feed shows.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **514 tests / 60 files** (3 `latestStaffEvent` tests, 4 new `staff-users` tests, 1 new settings test) |
| Password never appears in the recorded detail | asserted |
| Summary shows the last change time; hidden when history is empty | asserted |

## 37. Reminder queue on the overview (Phase 37)

The clinic overview showed appointments, procedures and follow-ups but not the reminder queue — the
one thing that fails silently. It now carries a **Reminders waiting** tile.

**Shared hook** — `useOpsOverview()` (`src/components/dashboard/ops/useOpsOverview.ts`) owns the
"where do these numbers come from" decision that `OperationsOverview` used to make inline:

- `local` (demo) derives the summary from the provider's synthetic clinic data and makes **no request**;
- `server` fetches `/api/admin/ops`, and a non-OK response becomes an `error` flag rather than a throw.

It returns `{ data, loading, error, demo, reload }`. `OperationsOverview` was refactored onto it (no
behaviour change — its 8 tests still pass), and `OpsOverviewPayload` is re-exported from the
component so existing imports keep working.

**Tile** — `ReminderKpi`:

- value = `queue.pending + queue.failed`;
- caption `N failed · M queued`, or `M queued · S delivered`, or **Nothing waiting**;
- tone turns rose when anything failed, amber when only queued, emerald when clear;
- links to `/ops`, where the retry action lives. Counts only — no names, phones or notes.

The KPI grid went from five to six columns (`xl:grid-cols-6`).

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **519 tests / 61 files** (5 new `ReminderKpi` tests, 1 new dashboard assertion) |
| Demo mode derives the queue with zero network calls | asserted |
| Tile links to `/ops` from the overview | asserted |
| API failure degrades to “—” / “Reminder queue unavailable” | asserted |

## 38. One wording for staff changes, on both surfaces (Phase 38)

Phase 36 gave the per-account history a detail line; the global audit feed had its own, differently
worded one. Two sentences for the same event is a drift waiting to happen, so the wording now lives in
one place.

**Single source** — `staffEventDetail(action, role?)` in `staff-events.ts`:

| Action | Detail |
|---|---|
| `account_created` | `role <role>` (`null` when the role is unknown) |
| `account_enabled` | `access restored` |
| `account_disabled` | `access revoked` |
| `password_reset` | `password replaced; existing sessions revoked` |

Both surfaces call it:

- `staff-users.ts` — when it appends to `events_log`;
- the three staff routes — when they call `recordAudit`, so the feed row and the account row read
  identically.

The feed previously embedded the actor in the detail (`by owner <name>`, `password replaced by owner
<name>`); that is gone, because the audit row already has an `actor` column. No information is lost,
and the actor is no longer duplicated.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **524 tests / 61 files** (6 new `staffEventDetail` tests, 3 route assertions pinned to the shared wording) |
| Role is ignored for anything but creation | asserted |
| Password never appears in the detail | asserted |

## 39. Every displayed date is an Iraq date (Phase 39)

Auditing the `/ops` surfaces for timezone correctness found one real bug: `formatRelativeTime` fell
back to `isoTimestamp.slice(0, 10)` for events older than a week — the **UTC** calendar day, which is
the wrong day for anything after 21:00 UTC (00:00 in Baghdad).

**Fix** — `formatRelativeTime` now converts the instant to the clinic's calendar day first, via a new
exported helper `iraqDateKeyOf(instant)` (null for an unreadable instant, which keeps the previous
fallback). `formatDateKey` still formats date *keys* in UTC, which is correct: a key is already a
calendar label and must not be shifted again.

Already correct, and left alone: `ClinicClock` (Iraq wall clock), `ReminderQueue.formatWhen`
(`timeZone: "Asia/Baghdad"`), `OperationsOverview`'s “Updated” time, and the date-key arithmetic in
`validation.ts` / `appointments/route.ts` (keys, not instants).

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **531 tests / 62 files** (6 new `format` tests, 1 new settings integration test) |
| 21:30Z on 5 Jan renders as **6 Jan** in the audit feed, never “5 Jan” | asserted at component level |
| Recent events still read “30 min ago” / “4 h ago” / “Yesterday” | asserted |
| Future instants never render a negative age | asserted |

## 40. Reminder badge in the sidebar (Phase 40)

The reminder count lived only on `/ops` and the overview tile, so a clinician on `/appointments` had
no signal that anything was failing to send. The **Operations health** nav item now carries the same
count.

**One definition** — `remindersWaiting(queue)` in `useOpsOverview.ts` is the single place that decides
"waiting" = `pending + failed`. Both `ReminderKpi` and the sidebar call it, so the tile and the badge
can never disagree.

**Nav** — `nav.ts` gains a `"reminders"` badge kind on `/ops`, plus `NAV_BADGE_LABELS`: a function per
badge kind that names it for assistive tech. The visible chip is a bare number, which reads as noise
out of context; the label carries the meaning (`4 reminders waiting`, `2 pending confirmations`,
`1 follow-up due within 7 days`). All three badge kinds are now labelled, not just the new one.

**Sidebar** — reads the count from `useOpsOverview()`, so it works in both modes: the database in
`server` mode, the synthetic outbox in `local` mode, with no extra request in demo mode.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **537 tests / 63 files** (6 new `Sidebar` tests) |
| Badge = queued + failed, hidden when the queue is clear | asserted |
| Demo mode derives the badge with zero network calls | asserted |
| Badge label is pluralised and present for all three kinds | asserted |

## 41. Collapsing a burst of audit activity (Phase 41)

The audit feed is newest-first, so a run of stage changes on one request arrives as a run of
near-identical lines. Reading five of them to learn "stage changed" once is noise.

**Pure grouping** — `groupAuditEvents(events)` in `src/lib/dashboard/audit-group.ts`:

- two rows belong together only when they are **adjacent**, share entity type *and* reference, and
  share an action;
- a different action on the same entity starts a new group, so a change of kind is never hidden;
- a run broken by another entity does **not** re-merge later (`A A B A` stays three groups);
- the newest row is the headline; the rest are returned oldest-first as `older`.

`auditGroupSuffix(count)` returns ` · N in total` for a collapsed run and `""` otherwise. It is a
count rather than a pluralised action name on purpose: the action vocabulary lives in the UI, and
guessing plurals ("stage changeds") is worse than stating the number.

**UI** — `AuditRow` renders the headline plus a **Show N earlier** / **Hide earlier changes**
disclosure (`aria-expanded`), listing the older rows with their own detail lines. The expansion is
reset whenever the feed is refetched or the filter changes, so a stale open group can never point at
rows that are no longer there.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **552 tests / 64 files** (13 `audit-group` tests, 2 new settings tests) |
| A 3-row burst renders one line headed by the newest row | asserted |
| Older rows are hidden until the disclosure is opened | asserted |
| Different actions on the same entity stay separate lines | asserted |
| Non-adjacent same-entity rows do not re-merge | asserted |

## 42. Exporting the audit trail (Phase 42)

The trail could be read but not taken anywhere — no way to hand a week of changes to an owner or keep
a copy outside the database. The **Recent activity** card now has an **Export CSV** button.

**Pure builder** — `src/lib/dashboard/audit-export.ts`:

- `auditCsv(rows)` — header `When (Iraq time), Entity, Reference, Action, Detail, Actor`; every cell
  quoted with inner quotes doubled, so a comma or newline in a detail line can never split a row;
- timestamps go through `formatIraqStamp()` (new, in `clinic-hours.ts`) → `YYYY-MM-DD HH:MM` on the
  clinic's wall clock, so a spreadsheet opened in another time zone does not silently re-date the
  trail; an unreadable instant writes an empty cell rather than a wrong date;
- `auditExportFilename(dateKey)` → `audit-trail-2026-12-24.csv`, named after the clinic's day;
- `AUDIT_EXPORT_LIMIT = 100` — the endpoint's own cap.

**Export is not the screen** — the feed shows 12 rows for legibility, so the button refetches the same
endpoint at `limit=100` with the *current filter* applied. The toast says how many rows were written
and adds `(newest 100 only)` when the cap was hit: a partial file that claims to be complete is worse
than none. An empty filter reports “Nothing to export” instead of writing a header-only file.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **562 tests / 65 files** (9 `audit-export` tests, 1 new settings test) |
| CSV is header + one line per event, every cell quoted | asserted |
| 21:30Z on 24 Dec exports as `2026-12-25 00:30` | asserted |
| Quotes and commas inside a detail line stay inside the cell | asserted |
| Export honours the active filter and asks for `limit=100` | asserted |
| Blob is downloaded and its object URL revoked | asserted |

## 43. Searching the audit trail (Phase 43)

The feed could be narrowed by entity type only, so "everything that happened to PT-4821" meant
scrolling. It now has a search box.

**Parsing** — `parseAuditQuery(value)` in `audit-filter.ts`: trims, collapses internal whitespace and
caps at `MAX_AUDIT_QUERY_LENGTH = 60`, so a pasted novel cannot become an unbounded scan. Empty means
"no search".

**Repository** — `listRecentAudit(limit, entity?, search?)` builds its predicate from a conditions
array, so entity and search compose rather than overwrite each other:

- search matches `entityRef`, `actor` **or** `detail` via `ilike`;
- `%` and `_` in the term are escaped, so a wildcard cannot turn into "match everything";
- no conditions → no `WHERE`, exactly as before.

**Route** — `GET /api/admin/audit?q=<term>`; unknown or blank values add no predicate.

**UI** — a labelled `type="search"` input above the filter chips, debounced 250 ms so a keystroke is
not a request. The search applies to the export too. A search that matches nothing gets its own empty
state — *No activity matches “…”* with a **Clear search** button — rather than being mistaken for an
empty filter.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **573 tests / 65 files** (5 route tests, 4 `parseAuditQuery` tests, 2 settings tests) |
| Search composes with the entity filter | asserted |
| `%` and `_` are escaped, not passed as wildcards | asserted |
| Term is capped at 60 characters | asserted |
| Blank search adds no predicate | asserted |
| Typing refetches with `q=`, and Clear search removes it | asserted |

## 44. Overdue requests, queue export, named exports (Phase 44)

Three increments in one pass.

### 44a. Overdue requests in the sidebar badge

The Appointments chip already counted pending requests; a request sitting past 24 h is a subset of
that, so a second chip would have double-counted the same work. Instead the one chip turns rose and
says how much of it is overdue.

- `countStaleRequests(rows, now)` extracted from `buildOpsOverview` and exported, so the sidebar badge
  and the operations summary cannot disagree about what "overdue" means;
- `NAV_BADGE_LABELS` now takes a context object (`{ count, overdue }`) rather than a bare number, so
  the pending label reads *“12 pending confirmations, 3 overdue”*;
- the chip is rose (`bg-dash-rose-soft text-dash-rose-ink`) only when something is overdue.

### 44b. Exporting the reminder queue

`src/lib/dashboard/queue-export.ts` — the same pure-builder shape as the audit export:

- `queueCsv(rows)` — header `Queued (Iraq time), Reference, Due, Status, Attempts, Last error,
  Attempt log, Delivered (Iraq time)`, every cell quoted;
- `formatAttemptLog(attempts)` — `2026-12-24 10:00 failed: Telegram timeout; 2026-12-24 11:30
  delivered`, so a failure can be chased without opening the dashboard;
- `queueExportFilename(dateKey, status)` → `reminder-queue-2026-12-24-failed.csv`;
- `QUEUE_EXPORT_PAGE_SIZE = 50` — the endpoint's largest page, so an export is one request.

The button sits in the queue card header next to **Refresh**, exports the **whole active tab** (not
the page on screen), and in demo mode builds the file from the synthetic outbox with no request.
Counts, references and delivery state only — no names, phones or message payload.

### 44c. Named audit exports

`auditExportFilename(dateKey, { filter, search })` now carries what narrowed the export:
`audit-trail-2026-12-24-case-pt-4821.csv`. The term is slugified (lowercase, punctuation to dashes,
capped at 32 characters) so it is safe in a filename, and the `all` filter is omitted.

### Also fixed

`formatIraqStamp(null)` used to return `1970-01-01 03:00` — `new Date(null)` is the epoch, not
"unknown". It now returns `null` for nullish input, so an empty cell is written instead of a
ninety-year-old date.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **595 tests / 66 files** |
| Badge turns rose and names the overdue count; neutral when none | asserted |
| A confirmed request is never counted as overdue | asserted |
| Queue export asks for `pageSize=50` on the active tab | asserted |
| Queue export carries the attempt log, on the clinic's clock | asserted |
| Demo queue exports with zero network calls | asserted |
| Audit filename includes filter and slugified term | asserted |
| No name/phone/note field in either CSV | asserted |

## 45. Whole-queue export, overdue follow-ups, search suggestions (Phase 45)

Three increments in one pass.

### 45a. One export for the whole queue

The queue export used to cover only the tab on screen. It now writes **pending, failed and sent in one
file** — one request per tab at the endpoint's largest page size, concatenated in tab order. The tab
is already a column, so combining them loses nothing and the file can be filtered in a spreadsheet.

- filename `reminder-queue-2026-12-24-all.csv`;
- the toast reports the row count and adds `(newest 50 per tab)` when any tab hit the cap;
- demo mode still builds the file from the synthetic outbox with no request.

### 45b. Overdue follow-ups in the sidebar badge

The Patients chip counted follow-ups due within seven days; a date that has already passed is a
subset of that, so — exactly as with the pending badge — the one chip turns rose and says how many
have slipped.

- `followUpAgeDays()` and `isOverdueFollowUp()` extracted from `buildOpsOverview` and exported, so the
  badge and the operations summary share one comparison;
- `NAV_BADGE_LABELS.followups` gained the same `overdue` context: *“2 follow-ups due within 7 days,
  1 overdue”*.

### 45c. Search suggestions

Suggesting from the twelve rows on screen would offer whatever happened to be recent, so the values
come from the trail itself.

- `GET /api/admin/audit/suggestions` — staff-only, reads the newest `AUDIT_SUGGESTION_SCAN = 200`
  rows and returns the distinct references and actors that appear in them, each capped at
  `AUDIT_SUGGESTION_LIMIT = 20`;
- `collectSuggestions(rows)` is pure and unit-tested: most-recent-first, de-duplicated, blanks
  dropped, each list capped independently;
- the search input is backed by a `<datalist>`, so the browser offers them inline.

A native `<datalist>` input exposes the ARIA role **combobox**, not searchbox — the component tests
were updated to match, which is the role a screen reader actually announces.

If the suggestions endpoint fails, the search still works; suggestions are a convenience.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **605 tests / 67 files** |
| Queue export requests all three tabs at `pageSize=50` | asserted |
| Demo queue export writes 7 rows (2+2+3) with zero network calls | asserted |
| Follow-up badge rose + names the overdue count; neutral when none | asserted |
| `collectSuggestions` de-duplicates, drops blanks, caps both lists | asserted |
| Suggestions render as `<option>` values from the whole trail | asserted |
| Search still works when suggestions fail | asserted |

## 46. One CSV writer, queue filters, audit paging (Phase 46)

> The offered "export the pipeline" step was already done — appointments, patients and the procedure
> registry all export. The real gap underneath it was that each carried its own copy of the CSV
> quoting rule.

### 46a. One CSV writer

Five places quoted cells by hand. A fix in one — escaping a formula-leading cell, say — would silently
miss the others. `src/lib/dashboard/csv.ts` is now the only copy:

- `csvCell(value)` — quote, double inner quotes, empty for nullish;
- `csvDocument(header, rows)` — header plus one line per row;
- `slugify(value)` / `csvFilename(prefix, dateKey, parts)` — the filename rule the audit and queue
  exports already shared, now in one place.

`audit-export.ts` and `queue-export.ts` delegate to it, and the three page-level exports (appointments,
patients, procedures) call `csvDocument` instead of an inline `map`/`join`. The appointments export
also stopped slicing the UTC date for its filename — it now uses the clinic's day, like the others.

### 46b. Narrowing the reminder queue

`GET /api/admin/ops/queue?q=&minAgeHours=`:

- `q` matches `patientRef` with `ilike`, escaped so `%` is data, capped at 60 characters;
- `minAgeHours` keeps only rows queued at least that long ago, capped at 30 days;
- both compose with the tab, and the endpoint echoes them back so the client can show what is in force.

The queue card gains a reference search box and an age select (1 h / 6 h / 24 h / 72 h), each
resetting the page. Demo mode applies the same three predicates in `filterDemoQueue`, so local and
server behaviour cannot drift.

### 46c. Paging back through the audit trail

The feed was capped at twelve rows with no way further back. `GET /api/admin/audit?offset=` now pages
(clamped to 10 000), and the settings feed appends older pages behind **Load older activity**, which
disappears once a short page means the trail has run out. Changing the filter or search resets the
offset, so a stale page can never be appended to a different result set.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **636 tests / 68 files** |
| Only one copy of the quoting rule remains in `src` | asserted by grep |
| `csvDocument` writes header + rows, empty for no rows | asserted |
| `csvFilename` drops blank parts and slugifies each | asserted |
| Queue `q` and `minAgeHours` are trimmed, capped and echoed | asserted |
| Demo queue filters by reference and age with zero network calls | asserted |
| Audit offset is clamped; paging appends and stops on a short page | asserted |

## 47. Whole-trail export, saved queue view, activity on /ops (Phase 47)

Three increments in one pass.

### 47a. Exporting the whole trail

The audit export took one 100-row page. It now pages through the endpoint 100 rows at a time until the
trail runs out, up to `AUDIT_EXPORT_MAX_ROWS = 1000`, and writes one file. The confirmation says how
many rows were written and adds `(capped at 1000)` when the ceiling truncated them — a partial file
that claims to be complete is worse than none.

### 47b. Remembered queue view

The queue's tab, reference search and age floor are stored under
`drharman.dashboard.queue-view.v1`, so a clinician who always works the failed tab does not re-select
it every visit.

`parseQueueView(value)` validates the stored value field by field — a hand-edited or stale entry falls
back per field rather than discarding the whole view or rendering a broken queue. The view is restored
in an effect after mount, never in a state initializer: the server cannot read `localStorage`, so
reading it during render would mismatch hydration.

### 47c. Recent activity on the operations page

The trail now sits next to the queue it explains. `RecentActivity` shows the newest six events
(reference · action · detail · actor · relative time) with a **Full trail** link to Settings, where the
filters, search, grouping, paging and export live. It degrades to a quiet sentence when the database is
not connected.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **652 tests / 70 files** |
| Export requests offsets 0, 100, 200 and stops on a short page | asserted |
| Saved view survives an unmount/remount and is sent as query params | asserted |
| A corrupted saved view falls back per field | asserted |
| `RecentActivity` asks for `limit=6` and links to `/settings` | asserted |
| Empty and unavailable trail states | asserted |

## 48. Saved audit view, filtered queue export, activity everywhere (Phase 48)

Three increments in one pass.

### 48a. Remembered audit view

The activity feed now remembers its entity filter and search under
`drharman.dashboard.audit-view.v1`, mirroring the queue's saved view. `parseAuditView(value)` validates
field by field — reusing `parseAuditFilter` and `parseAuditQuery`, so a saved value goes through
exactly the same rules as a URL parameter — and a corrupted entry falls back per field. Restored in an
effect after mount, never during render, for the same hydration reason as the queue.

### 48b. The queue export follows the filters

Exporting used to write the whole queue regardless of what was on screen. It now sends the active
reference search and age floor with every per-tab request, so the file matches the reader's view, and
the filename carries them: `reminder-queue-2026-12-24-all-pt-4821-24h.csv`. The confirmation adds
“(matching your filters)” when either is set.

### 48c. Recent activity on the dashboard

The compact trail from `/ops` now also sits at the foot of the clinic overview, so the first screen a
clinician opens answers "what changed while I was away" without a detour. Same component, same six-row
glance, same **Full trail** link to Settings.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **663 tests / 71 files** |
| Saved filter and search are restored and sent as query params | asserted |
| A corrupted saved audit view falls back per field | asserted |
| Queue export sends `q` and `minAgeHours` on all three tabs | asserted |
| Filtered export filename carries the filters | asserted |
| Dashboard renders the trail and links to `/settings` | asserted |

## 49. Hardening pass (Phase 49)

No new features — a read-through of everything shipped so far, looking for dead code, duplication and
gaps in coverage.

**Dead export found and revived.** `clampQueuePage(page, total, pageSize)` had seven tests and **zero**
production callers. It belongs in the queue: sending a reminder shrinks the queue under the reader, and
without clamping the page number can point past the end and render an empty table with no way back. The
component now clamps after every load, and a test drives the shrink-then-strand case.

**Duplication found and removed.** `ACTION_LABEL` existed twice — once in the settings feed and once in
the operations page's recent-activity card. It is now `auditActionLabel()` in
`src/lib/dashboard/audit-labels.ts`, with a test that every recorded action has a label and that an
unknown action degrades to its raw name rather than nothing.

**Coverage gaps closed.** Five extracted helpers had no direct tests, only incidental coverage through
their callers:

| Helper | What the direct test pins |
|---|---|
| `formatIraqStamp` | `YYYY-MM-DD HH:MM`, zero padding, Iraq midnight rollover, and `null` for nullish input (the `new Date(null)` trap) |
| `remindersWaiting` | queued + failed, delivered ignored — the tile and the badge cannot disagree |
| `countStaleRequests` | pending-only, threshold, oldest age, unreadable timestamp |
| `followUpAgeDays` / `isOverdueFollowUp` | positive means passed; overdue only once the date has gone |
| `paginateDemoRows` | slicing, total, past-the-end |

**Checked and clean:** no `TODO`/`FIXME`/`console.log` in production code; the migration table in
`DEPLOYMENT.md` matches `drizzle/`; the token table above matches `npm test`.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **682 tests / 72 files** |
| No production caller missing for any exported helper | asserted by grep across `src` |
| Only one copy of the audit action map remains | asserted |
| Stale page number is clamped back into range | asserted |

## 50. Deep links and per-row export (Phase 50)

### 50a. Every audit row links to its subject

The trail names entities by reference but carries no row id, so the link is a search: each destination
page reads `?q=` and opens with that reference already in its filter.

`entityHref(entityType, entityRef)` in `entity-link.ts`:

| Entity | Destination |
|---|---|
| `appointment` | `/appointments?q=<ref>` |
| `patient` | `/patients?q=<ref>` |
| `case` | `/procedures?q=<ref>` |
| `reminder` | `/ops` |
| `staff` | `/settings` |
| anything else | `null` — no link is rendered |

`entityType` comes from the database and is untrusted, so an unrecognised type renders plain text rather
than a link to a page that does not exist. Links carry an accessible name
(`Open PT-4821 in the patient directory`), because the visible text is only the reference.

Wired into the settings feed, the operations recent-activity card and the dashboard's copy of it.

**A real bug found on the way:** the queue row already linked to `/patients?patient=<ref>`, but no page
reads a `patient` parameter — the link had never worked. It now goes through `entityHref` like
everything else.

### 50b. One reminder's history, on its own

Each queue row gains a download button that writes just that reminder — the row plus every attempt — as
`reminder-queue-2026-12-24-pt-4821.csv`. Useful when a single delivery needs chasing and exporting the
whole queue would bury it.

### 50c. `?q=` on the destination pages

Appointments, patients and the procedure registry each read `?q=` **after mount**, not with
`useSearchParams`. Those pages are statically rendered, and `useSearchParams` would force a Suspense
boundary around them for a filter that is only ever seeded from a link.

**Verification**

| Check | Result |
|---|---|
| `typecheck` / `lint` / `build` | Pass |
| `npm test` | **693 tests / 73 files** |
| `entityHref` maps every known type, encodes the reference, returns null otherwise | asserted |
| Feed and queue rows render the link with an accessible name | asserted |
| The old `?patient=` link is gone | asserted |
| Per-row export writes header + one row, named after the reference | asserted |

## 51. Known limitations / next steps

- Authentication is enforced only when `ADMIN_PASSWORD` is configured; the local demo intentionally
  runs open. Set it in every deployed environment.
- Appointment pipeline, case registry, patient directory and Conditions analytics are server-backed.
  Question themes and condition-card taps are not tracked anywhere yet, so those two demo panels are
  intentionally blank in live mode.
- Real Telegram/webhook alerts already fire from the public booking flow (`src/lib/lead-alert.ts`).
  Dashboard-created walk-ins stay local so demo actions never page the clinic.
- State persists in `localStorage`; a production build should use the existing Postgres/Drizzle
  schema and server actions.
- Notifications and reminders are simulated; connect the existing Telegram lead-alert pipeline for
  real delivery.
- Recharts renders client-side only; charts are wrapped in skeletons to avoid layout shift.
- `/admin` remains the operational inbox for real website requests; this dashboard is the design and
  workflow prototype for the clinic operations product.
