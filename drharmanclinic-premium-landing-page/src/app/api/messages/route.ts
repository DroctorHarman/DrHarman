import { NextResponse } from "next/server";
import { and, desc, eq, gte } from "drizzle-orm";
import { db } from "@/db";
import { messages } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { looksLikeBot } from "@/lib/validation";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };
const MAX_PER_CONTACT_24H = 5;

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return json({ error: "unauthorized" }, 401);
  }
  try {
    const rows = await db.select().from(messages).orderBy(desc(messages.createdAt)).limit(200);
    return json({ messages: rows });
  } catch {
    return json({ error: "server_error" }, 500);
  }
}

export async function POST(request: Request) {
  try {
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

    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recent = await db
      .select({ id: messages.id })
      .from(messages)
      .where(and(eq(messages.contact, contact.slice(0, 160)), gte(messages.createdAt, since)))
      .limit(MAX_PER_CONTACT_24H);
    if (recent.length >= MAX_PER_CONTACT_24H) {
      return json({ error: "rate_limited" }, 429);
    }

    await db
      .insert(messages)
      .values({ name: name.slice(0, 160), contact: contact.slice(0, 160), body: text.slice(0, 4000) });
    return json({ ok: true }, 201);
  } catch {
    return json({ error: "server_error" }, 500);
  }
}
