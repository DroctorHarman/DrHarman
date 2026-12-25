import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { getClientIp } from "@/lib/request-guard";
import {
  createAdminSession,
  getStaffSession,
  isAdminConfigured,
} from "@/lib/admin-auth";
import { authenticateStaff, BOOTSTRAP_USERNAME } from "@/lib/staff-users";
import { sanitizeRedirectTarget } from "@/lib/safe-redirect";

export const dynamic = "force-dynamic";

// Best-effort per-instance brute-force throttle (defense-in-depth alongside
// strong passwords + HTTPS). In-memory state does not survive across Vercel
// instances — use Vercel Firewall / WAF rate limiting for production-grade
// protection.
const FAILED_WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 8;
const failedByIp = new Map<string, { count: number; resetAt: number }>();

function checkAndRecordFailure(ip: string): boolean {
  const now = Date.now();
  const entry = failedByIp.get(ip);
  if (!entry || entry.resetAt <= now) {
    failedByIp.set(ip, { count: 1, resetAt: now + FAILED_WINDOW_MS });
  } else {
    entry.count += 1;
    if (entry.count >= MAX_FAILED_ATTEMPTS) return true;
  }
  if (failedByIp.size > 500) {
    for (const [key, val] of failedByIp) {
      if (val.resetAt <= now) failedByIp.delete(key);
    }
  }
  return false;
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;
  const redirectTarget = sanitizeRedirectTarget(next);
  if (await getStaffSession()) redirect(redirectTarget);
  const configured = isAdminConfigured();

  async function login(formData: FormData) {
    "use server";
    if (!isAdminConfigured()) redirect("/admin/login");
    const hdrs = await headers();
    const ip = getClientIp(hdrs);
    const prior = failedByIp.get(ip);
    if (prior && prior.resetAt > Date.now() && prior.count >= MAX_FAILED_ATTEMPTS) {
      redirect(`/admin/login?error=rate&next=${encodeURIComponent(redirectTarget)}`);
    }

    const username = String(formData.get("username") ?? "");
    const password = String(formData.get("password") ?? "");
    const user = await authenticateStaff(username, password);

    if (!user) {
      const limited = checkAndRecordFailure(ip);
      await new Promise((r) => setTimeout(r, 400)); // blunt rapid guessing
      const errorPath = limited ? "/admin/login?error=rate" : "/admin/login?error=1";
      redirect(`${errorPath}&next=${encodeURIComponent(redirectTarget)}`);
    }

    failedByIp.delete(ip);
    if (!(await createAdminSession(user))) {
      redirect(`/admin/login?error=1&next=${encodeURIComponent(redirectTarget)}`);
    }
    redirect(redirectTarget);
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-16">
      <div className="rounded-2xl border border-line bg-white p-7 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-pine-700">Staff only</p>
        <h1 className="mt-2 text-2xl font-bold text-ink">Clinic dashboard sign-in</h1>

        {!configured ? (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
            <p className="font-semibold">Staff access is locked until configured.</p>
            <p className="mt-2">
              Set <code className="font-mono font-semibold">ADMIN_PASSWORD</code> (at least 12
              characters) — and <code className="font-mono font-semibold">ADMIN_SESSION_SECRET</code>{" "}
              — in Vercel → Project → Settings → Environment Variables for Production &amp; Preview,
              then redeploy. Patient data is never shown while unset.
            </p>
          </div>
        ) : (
          <form action={login} className="mt-6 space-y-4">
            <input type="hidden" name="next" value={redirectTarget} />
            {error && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                {error === "rate"
                  ? "Too many sign-in attempts. Please wait 10 minutes and try again."
                  : "Incorrect username or password. Please try again."}
              </p>
            )}
            <div>
              <label htmlFor="staff-username" className="block text-[15px] font-semibold text-ink">
                Username
              </label>
              <input
                id="staff-username"
                name="username"
                required
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                className="mt-1.5 min-h-[52px] w-full rounded-xl border border-line-input bg-white px-4 py-3 text-base text-ink outline-none focus:border-pine-700 focus:ring-2 focus:ring-pine-100"
              />
            </div>
            <div>
              <label htmlFor="staff-password" className="block text-[15px] font-semibold text-ink">
                Password
              </label>
              <input
                id="staff-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="mt-1.5 min-h-[52px] w-full rounded-xl border border-line-input bg-white px-4 py-3 text-base text-ink outline-none focus:border-pine-700 focus:ring-2 focus:ring-pine-100"
              />
            </div>
            <button
              type="submit"
              className="min-h-[52px] w-full rounded-xl bg-pine-800 px-6 py-3 text-base font-semibold text-white hover:bg-pine-900"
            >
              Sign in
            </button>
            <p className="text-xs leading-relaxed text-slate-500">
              First sign-in on a new database: use username{" "}
              <code className="font-mono font-semibold">{BOOTSTRAP_USERNAME}</code> with the
              configured <code className="font-mono">ADMIN_PASSWORD</code>. That creates the owner
              account; further staff are added with{" "}
              <code className="font-mono">npm run staff -- add &lt;username&gt; &lt;password&gt;</code>.
            </p>
          </form>
        )}

        <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-pine-800 underline underline-offset-4">
          ← Back to clinic website
        </Link>
      </div>
    </main>
  );
}
