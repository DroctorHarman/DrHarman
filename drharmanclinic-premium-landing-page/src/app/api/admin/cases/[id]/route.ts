import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { surgicalCases } from "@/db/schema";
import { getStaffSession } from "@/lib/admin-auth";
import { isCaseStageKey, isStageState } from "@/lib/dashboard/case-sync";
import type { CaseStageKey, StageState } from "@/lib/dashboard/types";
import { recordAudit } from "@/lib/audit";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

/** Explicit per-stage update keeps the write type-safe (no dynamic column index). */
function stageUpdate(stage: CaseStageKey, value: StageState, now: Date) {
  switch (stage) {
    case "preOp":
      return { stagePreOp: value, updatedAt: now };
    case "consent":
      return { stageConsent: value, updatedAt: now };
    case "theatre":
      return { stageTheatre: value, updatedAt: now };
    case "followUp":
      return { stageFollowUp: value, updatedAt: now };
  }
}

/**
 * Staff-only single-stage update for the case registry.
 *
 * Writes one stage column + `updated_at`. Never the patient name, notes or
 * procedure — those are clinical fields outside this endpoint's remit.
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

  const fields =
    typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};
  const stage = fields.stage;
  const value = fields.value;

  if (!isCaseStageKey(stage)) {
    return json({ error: "invalid_stage" }, 400);
  }
  if (!isStageState(value)) {
    return json({ error: "invalid_value" }, 400);
  }

  try {
    const [row] = await getDb()
      .update(surgicalCases)
      .set(stageUpdate(stage, value, new Date()))
      .where(eq(surgicalCases.id, Number(id)))
      .returning({
        id: surgicalCases.id,
        caseRef: surgicalCases.caseRef,
        stagePreOp: surgicalCases.stagePreOp,
        stageConsent: surgicalCases.stageConsent,
        stageTheatre: surgicalCases.stageTheatre,
        stageFollowUp: surgicalCases.stageFollowUp,
      });

    if (!row) {
      return json({ error: "not_found" }, 404);
    }

    await recordAudit({
      entityType: "case",
      entityId: row.id,
      entityRef: row.caseRef,
      action: "stage_changed",
      detail: `${stage}: → ${value}`,
      actor: session.username,
    });

    return json({
      ok: true,
      id: row.id,
      stages: {
        preOp: row.stagePreOp,
        consent: row.stageConsent,
        theatre: row.stageTheatre,
        followUp: row.stageFollowUp,
      },
    });
  } catch {
    return json({ error: "server_error" }, 500);
  }
}
