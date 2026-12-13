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
| `ADMIN_PASSWORD` | Yes (for /admin) | Min 12 chars. Without it, /admin and patient-data APIs deny access (fail-closed). |
| `ADMIN_SESSION_SECRET` | Strongly recommended | Separate cookie-signing secret. If unset, the password itself signs cookies (see `src/lib/admin-auth.ts`). |
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Canonical domain, e.g. `https://drharman.example.com`. Without it, canonicals/sitemap/JSON-LD point at the Vercel URL. |

## Database

Schema lives in `src/db/schema.ts`. Initial migration: `drizzle/0000_initial.sql`.

```bash
# Create tables from the migration (or: npx drizzle-kit push)
psql "$DATABASE_URL" -f drizzle/0000_initial.sql
```

## Commands

```bash
npm run dev        # local dev
npm run build      # production build (passes without a live DB)
npm run lint
npm run typecheck
npm test           # vitest — validation / clinic-hours / i18n / request-guard
```

CI (`.github/workflows/ci.yml`) runs lint + typecheck + tests + build on every PR.

## Notes

- Clinic hours: Sat–Wed 16:00–19:30 Asia/Baghdad, Thu/Fri closed (`src/lib/clinic.ts`).
- Appointment submissions are *requests* confirmed by phone — not confirmed slots.
- `/admin` shows patient data; it is `noindex` and excluded in `robots.ts`.
