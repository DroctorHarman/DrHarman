# Dual-Site Operations — dr-harman + doctorharmanclinic

Standing rule (2026-12-20): **"Anything we change, should be changed in both sites."**
Satisfied by architecture — ONE content layer in this repo, TWO designs:

| Site | Vercel project | Design variant | Content |
|---|---|---|---|
| dr-harman.vercel.app | `prj_IEjrICf2l3cRUbA32cX3I6e88xH6` | `editorial` (ZRD Fraunces/pine — default) | identical, word-for-word |
| doctorharmanclinic.vercel.app | `prj_Qb52ifOLxQh3sKV6rx4kFxvbxs8r` | `classic` (Georgia/navy/steel) | identical, word-for-word |

Both projects: git `DroctorHarman/DrHarman`, root directory `drharmanclinic-premium-landing-page`, production branch `main`. Every merge to `main` deploys BOTH.

## How it works
- `NEXT_PUBLIC_SITE_VARIANT` (editorial | classic) → `<html data-variant>` → `globals.css` classic token layer. Never fork content per site.
- `NEXT_PUBLIC_SITE_URL` per site → canonicals, sitemap, JSON-LD, OG URLs (seo.ts).
- Lead source labels (appointments API + Telegram alerts) identify the originating site.

## Environment variables

**doctorharmanclinic (set 2026-12-20):**
- `NEXT_PUBLIC_SITE_VARIANT=classic` ✓
- `NEXT_PUBLIC_SITE_URL=https://doctorharmanclinic.vercel.app` ✓

**Secrets — action required (Dr. Harman, ~2 min, Vercel dashboard):**
The Vercel API cannot read back masked secret values, so copy these 6 keys from
project `dr-harman` → project `doctorharmanclinic` (Settings → Environment
Variables), keeping the values identical — especially `DATABASE_URL` (both sites
must share ONE appointment database) and the `TELEGRAM_*` pair (sister-site leads
must reach the same Telegram):

1. `DATABASE_URL`
2. `ADMIN_PASSWORD`
3. `ADMIN_SESSION_SECRET`
4. `TELEGRAM_BOT_TOKEN`
5. `TELEGRAM_CHAT_ID`
6. `DoctorHarman`

After saving, click **Redeploy** on the latest doctorharmanclinic deployment.

## Known nits
- Sister project node version defaults to 26.x (dr-harman = 24.x) — harmless; both build clean.
- Sister `NEXT_PUBLIC_*` vars target production only (PR previews of the sister project fall back to the dr-harman URL in canonicals — cosmetic).
- Two sites with identical content: Google will pick one canonical. `canonical` on both points at their own URL; watch Search Console after both are indexed.

## Deployment log
- 2026-12-20: first doctorharmanclinic deployment ERRORED — build requires `DATABASE_URL` to exist (lazy init; proven by CI dummy env). Placeholder set (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`, the CI dummy — safe, connects nowhere). Booking/admin stay fail-closed until the real 6 secrets are copied (checklist above).
