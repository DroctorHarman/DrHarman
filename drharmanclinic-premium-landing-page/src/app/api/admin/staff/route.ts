import { NextResponse } from "next/server";

import { getStaffSession } from "@/lib/admin-auth";
import { recordAudit } from "@/lib/audit";
import {
  createStaffUser,
  isOwner,
  isStaffRole,
  listStaff,
} from "@/lib/staff-users";
import { MIN_PASSWORD_LENGTH } from "@/lib/password";
import { staffEventDetail } from "@/lib/staff-events";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

/** Owner-only staff directory (no password hashes). */
export async function GET() {
  const session = await getStaffSession();
  if (!session) return json({ error: "unauthorized" }, 401);

  try {
    if (!(await isOwner(session.userId))) {
      return json({ error: "forbidden" }, 403);
    }
    return json({ staff: await listStaff() });
  } catch {
    return json({ error: "server_error" }, 500);
  }
}

/** Owner-only account creation. */
export async function POST(request: Request) {
  const session = await getStaffSession();
  if (!session) return json({ error: "unauthorized" }, 401);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_body" }, 400);
  }

  const fields = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const username = typeof fields.username === "string" ? fields.username : "";
  const password = typeof fields.password === "string" ? fields.password : "";
  const displayName = typeof fields.displayName === "string" ? fields.displayName : null;
  const role = fields.role === undefined ? "staff" : fields.role;

  if (!isStaffRole(role)) {
    return json({ error: "invalid_role" }, 400);
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return json({ error: "password_too_short" }, 400);
  }

  try {
    if (!(await isOwner(session.userId))) {
      return json({ error: "forbidden" }, 403);
    }

    const user = await createStaffUser({
      username,
      password,
      displayName: displayName ? displayName.slice(0, 120) : null,
      role,
      actor: session.username,
    });

    await recordAudit({
      entityType: "staff",
      entityId: user.userId,
      entityRef: user.username,
      action: "account_created",
      detail: staffEventDetail("account_created", role),
      actor: session.username,
    });

    return json({ ok: true, user: { id: user.userId, username: user.username } }, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : "create_failed";
    if (message === "invalid_username") return json({ error: "invalid_username" }, 400);
    if (message === "password_too_short") return json({ error: "password_too_short" }, 400);
    // Unique-username violation and anything else surface as a conflict.
    return json({ error: "create_failed" }, 409);
  }
}
