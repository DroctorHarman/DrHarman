import { NextResponse } from "next/server";
import { and, desc, eq, gte } from "drizzle-orm";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { looksLikeBot } from "@/lib/validation";
import { getClientIp, isIpRateLimited, readJsonBody } from "@/lib/request-guard";
import { notifyNewMessage, type LeadMessageAlertPayload } from "@/lib/lead-alert";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };
const MAX_PER_CONTACT_24H = 5;
const MAX_PER_IP_HOUR = 20;

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return json({ error: "unauthorized" }, 401);
  }
  try {
    const rows = await getDb().select().from(messages).orderBy(desc(messages.createdAt)).limit(200);
    return json({ messages: rows });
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

    if (looksLikeBot(body)) {
      // Discards are silent to the client (by design) but visible in server logs.
      console.warn("[guard] contact submission discarded (bot heuristic)", getClientIp(request.headers));
      return json({ ok: true }, 201);
    }

    const name = str(body.name);
    const contact = str(body.contact);
    const text = str(body.body);
    if (name.length < 2 || !contact || text.length < 2) {
      return json({ error: "missing_fields" }, 400);
    }

    const reference = `MSG-X${Date.now().toString(36).toUpperCase()}`;
    const payload: LeadMessageAlertPayload = {
      type: "message",
      reference,
      fullName: name.slice(0, 160),
      contact: contact.slice(0, 160),
      createdAt: new Date().toISOString(),
      source: SITE_URL.replace(/^https?:\/\//, ""),
    };

    try {
      const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const recent = await getDb()
        .select({ id: messages.id })
        .from(messages)
        .where(and(eq(messages.contact, contact.slice(0, 160)), gte(messages.createdAt, since)))
        .limit(MAX_PER_CONTACT_24H);
      if (recent.length >= MAX_PER_CONTACT_24H) {
        return json({ error: "rate_limited" }, 429);
      }
      await getDb()
        .insert(messages)
        .values({ name: name.slice(0, 160), contact: contact.slice(0, 160), body: text.slice(0, 4000) });
    } catch {
      // DB unavailable — degraded path, symmetric with /api/appointments:
      // capture the lead through the alert channels so the clinic can call
      // back. The free-text body NEVER goes to notification relays (PHI rule).
      const alerted = await notifyNewMessage({ ...payload, degraded: true });
      if (!alerted) return json({ error: "unavailable" }, 503);
      return json({ ok: true, reference, fallback: true }, 202);
    }
    return json({ ok: true, reference }, 201);
  } catch {
    return json({ error: "server_error" }, 500);
  }
}
