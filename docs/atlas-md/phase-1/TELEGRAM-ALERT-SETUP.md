# TELEGRAM LEAD-ALERT SETUP — 4 minutes, one time

Dr. Harman chose **Telegram** as the instant booking-alert channel (2026-12-13),
bot name **`DrHarmanClinicBot`**, running from his account (07503577951).
The code is already live: the moment the two environment variables below exist,
every appointment request arrives in Telegram within seconds. Patient symptom
notes are **never** sent (PHI-minimized: name, phone, service, preferred slot only).

## 1) Create the bot (Telegram app, 2 minutes)

1. Open Telegram **on your phone (the account on 07503577951)** → search **@BotFather** → start a chat.
2. Send `/newbot` → display name: `Dr Harman Clinic`.
3. Username: **`DrHarmanClinicBot`** (his exact choice — if taken, BotFather will ask for another; report back).
4. BotFather replies with the **bot token** — looks like `7912345678:AAF...xyz`.
   This token is a password: keep it only in Vercel, never in chats/screenshots.

## 2) Get your chat ID (2 minutes)

1. In **your own Telegram (07503577951)**, search **@DrHarmanClinicBot** → press **Start**.
   (You can later add the same bot to a clinic group; the private chat is the default.)
2. Send any message to the bot (e.g., `hello`).
3. Open this URL in any browser (replace `<TOKEN>`):
   `https://api.telegram.org/bot<TOKEN>/getUpdates`
4. Find `"chat":{"id":123456789` — that number is `TELEGRAM_CHAT_ID`
   (for groups it looks like `-100...`).

## 3) Add the two secrets in Vercel (1 minute)

Vercel dashboard → project `dr-harman` → **Settings → Environment Variables**:

| Key | Value |
|---|---|
| `TELEGRAM_BOT_TOKEN` | the token from BotFather |
| `TELEGRAM_CHAT_ID` | the chat id from getUpdates |

Select **Production** (and Preview if you want test alerts). Save.

*(Alternatively the `vercel env add` CLI — but set the values directly in Vercel;
never paste them into chat or commit them to git. `.env.example` documents the keys.)*

## 4) Verify (30 seconds)

Redeploy or wait for the next deploy, then open
`https://dr-harman.vercel.app/api/health` — it reports
`"alerts":{"telegram":true,...}` once both variables are set. Submit a test
booking on the site (any name/phone) and the alert should arrive in Telegram
within seconds. The test booking can be deleted from `/admin`.

## Message format (what you'll receive)

```
New appointment request — dr-harman.vercel.app
Ref: APT-1042
Name: ...
Phone: ...
Service: Weight-Loss Surgery
Preferred: 2026-12-16 18:00
Language: ku
Open /admin to manage.
```

## Optional second channel

`LEAD_WEBHOOK_URL` (any Make/n8n/GHL webhook) can be set **in addition** —
both channels fire independently. Telegram remains the primary.
