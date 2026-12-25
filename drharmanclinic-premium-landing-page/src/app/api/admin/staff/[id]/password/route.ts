import { NextResponse } from "next/server";

import { getStaffSession } from "@/lib/admin-auth";
import { recordAudit } from "@/lib/audit";
import { staffEventDetail } from "@/lib/staff-events";
import { isOwner, updateStaffPassword } from "@/lib/staff-users";
import { MIN_PASSWORD_LENGTH } from "@/lib/password";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

/**
 * Owner-only password reset — the in-app replacement for
 * `npm run staff -- passwd <username> <password>`.
 *
 * Owners may reset any account, including their own. The new password is
 * scrypt-hashed and written to `staff_users`; it is never echoed back, logged
 * or copied into the audit trail.
 */
export async function POST(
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
  if (typeof fields.password !== "string") {
    return json({ error: "invalid_body" }, 400);
  }
  const password = fields.password;
  if (password.length < MIN_PASSWORD_LENGTH) {
    return json({ error: "password_too_short" }, 400);
  }

  try {
    if (!(await isOwner(session.userId))) {
      return json({ error: "forbidden" }, 403);
    }

    const result = await updateStaffPassword(targetId, password, session.username);
    if (!result.ok) {
      if (result.reason === "not_found") return json({ error: "not_found" }, 404);
      return json({ error: "server_error" }, 500);
    }

    await recordAudit({
      entityType: "staff",
      entityId: targetId,
      entityRef: result.username,
      action: "password_reset",
      detail: staffEventDetail("password_reset"),
      actor: session.username,
    });

    return json({ ok: true, id: targetId, username: result.username });
  } catch (error) {
    if (error instanceof Error && error.message === "password_too_short") {
      return json({ error: "password_too_short" }, 400);
    }
    return json({ error: "server_error" }, 500);
  }
}
