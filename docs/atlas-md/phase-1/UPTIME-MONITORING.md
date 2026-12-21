# Uptime & Monitoring Runbook (2026-12-15)

> Silent-outage protection for `https://dr-harman.vercel.app`. A site can score 99 on Lighthouse and still discard every booking when it is down — monitoring catches the class of failure that appearance cannot.

## 1. What runs

**`.github/workflows/uptime.yml`** (GitHub Actions) probes `GET https://dr-harman.vercel.app/api/health` **every 5 minutes** (+ manual `workflow_dispatch`). The check asserts the **response body contains `"ok":true`** — not just HTTP 200, because the handler (`src/app/api/health/route.ts`) returns 500 with `{"ok":false}` on DB failure and a naive status-only check would slip through a hypothetical 200-with-ok:false. The workflow also self-tests its own assertion on every run.

## 2. Alert flow (email + issue)

- **First detection of an outage** (no open alert): the workflow files a **GitHub Issue** labeled `uptime` with the probe time, curl exit code and response body — **and fails the run**, which triggers **GitHub's workflow-failure email** to the repository owner. Detection-to-alert: within ~6 minutes (5-min cadence + run time; GitHub may delay high-frequency schedules under load).
- **Continuing outage:** the workflow keeps failing (Actions tab stays red) but does not re-file issues.
- **Recovery:** the open `uptime` issue is commented + closed automatically.

## 3. Web Analytics — ONE CLICK on your side (verified 2026-12-15)

Project setting `features.webAnalytics` is **FALSE**; `/_vercel/insights/script.js` and the beacon both return 404. No API or connector can flip this — it is a Vercel dashboard toggle:

> **Vercel dashboard → project `dr-harman` → Analytics tab → Enable** (Web Analytics).

The code side is already wired (`<Analytics />` in the root layout + custom events in `src/lib/analytics.ts`), so data starts flowing immediately after the toggle. Exit criterion = `/_vercel/insights/script.js` returns 200.

## 4. Exit criteria status

| Criterion | Status |
|---|---|
| `script.js` returns 200 | ⏳ waiting on the one dashboard click (§3) |
| Breaking the DB alerts within 10 min | ✅ **proven by a real incident** (2026-12-15): the monitor's first run caught a live `{"ok":false}` DB failure and alerted within minutes (issue #48) |

## 4b. Incident 2026-12-15 — DB unreachable in production (issue #48)

The monitor's very first run caught the real thing: `/api/health` returned `{"ok":false,"alerts":{"telegram":true,"webhook":false}}` — the production Postgres connection fails, so booking/message writes were being discarded with 500s. Fix shipped alongside: **degraded booking mode** — when persistence fails, the lead is delivered through the alert channels (Telegram) and the patient is acknowledged (`202 fallback:true`) only if at least one channel captured it; if all sinks fail → `503 unavailable` (never a silent loss). `/api/health` now also reports a coarse `db` failure class (`unreachable`/`timeout`/`auth`/`unknown` — never the driver message). Root-cause remediation = check the database provider project (paused? credentials rotated?) and the `DATABASE_URL` value in the Vercel vault — Dr. Harman's side. Issue #48 auto-closes when the DB recovers.

**To test end-to-end (safe drill):** temporarily point `DATABASE_URL` to an invalid host (Vercel env var) → `/api/health` starts returning `{"ok":false}` + 500 → the next probe files the `uptime` issue and the failure email lands → restore the real `DATABASE_URL` → issue auto-closes. (Dr. Harman runs the drill; never break the DB without restoring it the same session.)

## 5. Second channel (later)

- **Phone/SMS-grade:** UptimeRobot free (5-min checks) on Dr. Harman's own account — check must assert the body contains `"ok":true`. Adds an external vantage point independent of GitHub.
- **Telegram relay** via @DrHarmanClinicBot: possible later through the existing vaulted token path (token stays ONLY in the Vercel vault — standing rule).

## 6. Update (2026-12-21)

- **Both production sites are now monitored** (dr-harman.vercel.app + doctorharmanclinic.vercel.app) — the sister site is equally production per `docs/atlas-md/phase-2/11-DUAL-SITE-OPS.md`.
- **60-day auto-disable:** GitHub disables `schedule` workflows after 60 days of repository inactivity. Any commit re-enables them — this is a quiet-death risk for a silent-outage monitor; keep the repo touched at least monthly (the Friday report workflow already does).
- **Monitor history note:** as of 2026-12-21 the health probe has been failing since 2026-12-15 (`db: unknown-host` — the DATABASE_URL hostname does not resolve). The monitor did its job: this is the open `uptime` issue, not a monitor defect.
