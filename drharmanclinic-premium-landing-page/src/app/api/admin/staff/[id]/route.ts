import { NextResponse } from "next/server";

import { getStaffSession } from "@/lib/admin-auth";
import { recordAudit } from "@/lib/audit";
import { staffEventDetail } from "@/lib/staff-events";
import { isOwner, setStaffActive } from "@/lib/staff-users";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

/**
 * Owner-only enable/disable.
 *
 * Guards live in `setStaffActive`: an owner cannot disable themselves, and the
 * last active owner can never be disabled.
 */
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getStaffSession();
  if (!session) return json({ error: "unauthorized" }, 401);

  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    return json({ error: "invalid_id" }, 400);
  }
  const targetId = Number(id);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_body" }, 400);
  }

  const fields = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  if (typeof fields.active !== "boolean") {
    return json({ error: "invalid_value" }, 400);
  }
  const active = fields.active;

  try {
    if (!(await isOwner(session.userId))) {
      return json({ error: "forbidden" }, 403);
    }
    if (!active && targetId === session.userId) {
      return json({ error: "cannot_disable_self" }, 400);
    }

    const result = await setStaffActive(targetId, active, session.username);
    if (!result.ok) {
      if (result.reason === "not_found") return json({ error: "not_found" }, 404);
      if (result.reason === "last_owner") return json({ error: "last_owner" }, 409);
      return json({ error: "server_error" }, 500);
    }

    await recordAudit({
      entityType: "staff",
      entityId: targetId,
      entityRef: result.username,
      action: active ? "account_enabled" : "account_disabled",
      detail: staffEventDetail(active ? "account_enabled" : "account_disabled"),
      actor: session.username,
    });

    return json({ ok: true, id: targetId, active });
  } catch {
    return json({ error: "server_error" }, 500);
  }
}
