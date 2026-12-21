import { NextResponse, after } from "next/server";
import { and, desc, eq, gte, or } from "drizzle-orm";
import { getDb } from "@/db";
import { appointments } from "@/db/schema";
import { getClinicDayForDate, isClinicOpenOn } from "@/lib/clinic";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { notifyNewAppointment } from "@/lib/lead-alert";
import { SITE_URL } from "@/lib/seo";
import { getClientIp, isIpRateLimited, readJsonBody } from "@/lib/request-guard";
import {
  ANY_TIME,
  canonicalServiceLabel,
  isBookingServiceKey,
  isPastDate,
  looksLikeBot,
  normalizePhone,
  TIME_SLOTS,
  todayInIraq,
} from "@/lib/validation";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };
const MAX_PER_PHONE_24H = 3;
const MAX_PER_IP_HOUR = 20;
const MAX_BOOKING_HORIZON_DAYS = 90;

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return json({ error: "unauthorized" }, 401);
  }
  try {
    const rows = await getDb().select().from(appointments).orderBy(desc(appointments.createdAt)).limit(200);
    return json({ appointments: rows });
  } catch {
    return json({ error: "server_error" }, 500);
  }
}

export async function POST(request: Request) {
  try {
    const parsed = await readJsonBody(request);
    if (!parsed.ok) return json({ error: parsed.error }, parsed.error === "body_too_large" ? 413 : 400);
    if (isIpRateLimited(getClientIp(request.headers), MAX_PER_IP_HOUR, 60 * 60 * 1000)) {
      return json({ error: "rate_limited" }, 429);
    }
    const body = parsed.data;
    const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

    // Honeypot / sub-2.5s bot submissions: acknowledge without persisting anything.
    // Discards are silent to the client (by design) but visible in server logs.
    if (looksLikeBot(body)) {
      console.warn("[guard] appointment submission discarded (bot heuristic)", getClientIp(request.headers));
      return json({ ok: true, reference: null }, 201);
    }

    const fullName = str(body.fullName);
    const rawPhone = str(body.phone);
    const phone = normalizePhone(rawPhone);
    const serviceKey = str(body.serviceKey);

    if (fullName.length < 2 || !rawPhone || !serviceKey) {
      return json({ error: "missing_fields" }, 400);
    }
    if (!phone) {
      return json({ error: "invalid_phone" }, 400);
    }
    if (!isBookingServiceKey(serviceKey)) {
      return json({ error: "invalid_service" }, 400);
    }
    if (body.consent !== true) {
      return json({ error: "consent_required" }, 400);
    }

    const preferredDate = str(body.preferredDate);
    if (preferredDate) {
      if (!getClinicDayForDate(preferredDate)) {
        return json({ error: "invalid_date" }, 400);
      }
      if (isPastDate(preferredDate)) {
        return json({ error: "past_date" }, 400);
      }
      // Booking horizon: requests are confirmed by phone, so far-future
      // dates are almost certainly mistakes/abuse. 90 days is generous.
      const horizonDate = new Date(`${todayInIraq()}T00:00:00Z`);
      horizonDate.setUTCDate(horizonDate.getUTCDate() + MAX_BOOKING_HORIZON_DAYS);
      const horizon = horizonDate.toISOString().slice(0, 10);
      if (preferredDate > horizon) {
        return json({ error: "invalid_date" }, 400);
      }
      if (!isClinicOpenOn(preferredDate)) {
        return json({ error: "closed_day" }, 400);
      }
    }

    const rawTime = str(body.preferredTime);
    const preferredTime =
      !rawTime || rawTime === ANY_TIME
        ? ANY_TIME
        : (TIME_SLOTS as readonly string[]).includes(rawTime)
          ? rawTime
          : null;
    if (preferredTime === null) {
      return json({ error: "invalid_time" }, 400);
    }

    const language = ["en", "ar", "ku"].includes(str(body.language)) ? str(body.language) : "en";

    // DB persistence + lightweight abuse guard (max 3 requests per phone in
    // 24h; check-then-insert is not atomic — staff triage covers duplicates).
    // A DB outage must NOT discard the request: when persistence fails we fall
    // back to delivering the lead through the alert channels below.
    let reference: string | null = null;
    try {
      const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const recent = await getDb()
        .select({ id: appointments.id })
        .from(appointments)
        .where(
          and(
            or(eq(appointments.phone, phone), eq(appointments.phone, rawPhone.slice(0, 40))),
            gte(appointments.createdAt, since),
          ),
        )
        .limit(MAX_PER_PHONE_24H);
      if (recent.length >= MAX_PER_PHONE_24H) {
        return json({ error: "rate_limited" }, 429);
      }
      const [row] = await getDb()
        .insert(appointments)
        .values({
          fullName: fullName.slice(0, 160),
          phone: phone.slice(0, 40),
          city: null,
          service: canonicalServiceLabel(serviceKey).slice(0, 120),
          preferredDate: preferredDate || null,
          preferredTime: preferredTime === ANY_TIME ? null : preferredTime,
          notes: str(body.notes).slice(0, 1000) || null,
          language,
        })
        .returning({ id: appointments.id });
      reference = `APT-${1000 + row.id}`;
    } catch {
      reference = null;
    }

    const payload = {
      type: "appointment" as const,
      reference: reference ?? `APT-X${Date.now().toString(36).toUpperCase()}`,
      fullName: fullName.slice(0, 160),
      phone: phone.slice(0, 40),
      service: canonicalServiceLabel(serviceKey).slice(0, 120),
      preferredDate: preferredDate || null,
      preferredTime: preferredTime === ANY_TIME ? null : preferredTime,
      language,
      createdAt: new Date().toISOString(),
      source: SITE_URL.replace(/^https?:\/\//, ""),
    };
    const summary = {
      serviceKey,
      phone,
      preferredDate: preferredDate || null,
      preferredTime,
    };

    if (reference) {
      // Speed-to-lead: alert the clinic instantly (LEAD_WEBHOOK_URL → Make/n8n/GHL
      // → WhatsApp/SMS/callback task). Runs after the response is flushed; never
      // blocks or fails the booking. Logistics only — symptom notes stay out.
      after(() => notifyNewAppointment(payload));
      return json({ ok: true, reference, summary }, 201);
    }

    // Degraded mode (DB down): deliver the lead through the alert channels NOW
    // and acknowledge the patient only if at least one channel captured it.
    const alerted = await notifyNewAppointment(payload);
    if (!alerted) {
      return json({ error: "unavailable" }, 503);
    }
    return json({ ok: true, reference: payload.reference, summary, fallback: true }, 202);
  } catch {
    return json({ error: "server_error" }, 500);
  }
}
