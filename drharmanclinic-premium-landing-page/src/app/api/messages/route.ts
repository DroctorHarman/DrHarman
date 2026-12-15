import { NextResponse } from "next/server";
import { and, desc, eq, gte } from "drizzle-orm";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { looksLikeBot } from "@/lib/validation";
import { checkBodySize, getClientIp, isIpRateLimited } from "@/lib/request-guard";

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
    const bodyError = checkBodySize(request);
    if (bodyError) return json({ error: bodyError }, 413);
    if (isIpRateLimited(getClientIp(request.headers), MAX_PER_IP_HOUR, 60 * 60 * 1000)) {
      return json({ error: "rate_limited" }, 429);
    }
    const body = (await request.json()) as Record<string, unknown>;
    const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

    if (looksLikeBot(body)) {
      return json({ ok: true }, 201);
    }

    const name = str(body.name);
    const contact = str(body.contact);
    const text = str(body.body);
    if (name.length < 2 || !contact || text.length < 2) {
      return json({ error: "missing_fields" }, 400);
    }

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
      // DB unavailable — tell the patient honestly (messages have no alert
      // fallback; the phone/WhatsApp paths are shown with the error).
      return json({ error: "unavailable" }, 503);
    }
    return json({ ok: true }, 201);
  } catch {
    return json({ error: "server_error" }, 500);
  }
}
