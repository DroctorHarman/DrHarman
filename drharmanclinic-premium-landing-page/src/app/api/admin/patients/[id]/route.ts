import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { patients } from "@/db/schema";
import { getStaffSession } from "@/lib/admin-auth";
import { recordAudit } from "@/lib/audit";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

/**
 * Staff-only follow-up reminder toggle.
 *
 * Writes `reminder_enabled` + `updated_at` and nothing else — never the name,
 * phone, condition tags or any clinical field.
 */
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getStaffSession();
  if (!session) {
    return json({ error: "unauthorized" }, 401);
  }

  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    return json({ error: "invalid_id" }, 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_body" }, 400);
  }

  const reminderEnabled =
    typeof body === "object" && body !== null && "reminderEnabled" in body
      ? (body as { reminderEnabled?: unknown }).reminderEnabled
      : undefined;

  if (typeof reminderEnabled !== "boolean") {
    return json({ error: "invalid_value" }, 400);
  }

  try {
    const [row] = await getDb()
      .update(patients)
      .set({ reminderEnabled, updatedAt: new Date() })
      .where(eq(patients.id, Number(id)))
      .returning({ id: patients.id, patientRef: patients.patientRef, reminderEnabled: patients.reminderEnabled });

    if (!row) {
      return json({ error: "not_found" }, 404);
    }

    await recordAudit({
      entityType: "patient",
      entityId: row.id,
      entityRef: row.patientRef,
      action: "reminder_updated",
      detail: row.reminderEnabled ? "enabled" : "muted",
      actor: session.username,
    });

    return json({ ok: true, id: row.id, reminderEnabled: row.reminderEnabled });
  } catch {
    return json({ error: "server_error" }, 500);
  }
}
