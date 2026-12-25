import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { appointments } from "@/db/schema";
import { getStaffSession } from "@/lib/admin-auth";
import { isRequestStatus } from "@/lib/dashboard/pipeline-sync";
import { recordAudit } from "@/lib/audit";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

/**
 * Staff-only pipeline stage update for the operations dashboard.
 *
 * Writes `pipeline_stage` only — never the patient's name, phone or notes, and
 * never the public booking `status`. Requires the same admin session as /admin.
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

  const status =
    typeof body === "object" && body !== null && "status" in body
      ? (body as { status?: unknown }).status
      : undefined;

  if (!isRequestStatus(status)) {
    return json({ error: "invalid_status" }, 400);
  }

  try {
    const [row] = await getDb()
      .update(appointments)
      .set({ pipelineStage: status, stageUpdatedAt: new Date() })
      .where(eq(appointments.id, Number(id)))
      .returning({ id: appointments.id, pipelineStage: appointments.pipelineStage });

    if (!row) {
      return json({ error: "not_found" }, 404);
    }

    await recordAudit({
      entityType: "appointment",
      entityId: row.id,
      entityRef: `APT-${row.id}`,
      action: "stage_changed",
      detail: `→ ${row.pipelineStage}`,
      actor: session.username,
    });

    return json({ ok: true, id: row.id, pipelineStage: row.pipelineStage });
  } catch {
    // Same policy as the admin inbox: never leak DB internals to the client.
    return json({ error: "server_error" }, 500);
  }
}
