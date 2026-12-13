import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getClientIp } from "@/lib/request-guard";
import {
  createAdminSession,
  isAdminAuthenticated,
  isAdminConfigured,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

// Best-effort per-instance brute-force throttle (defense-in-depth alongside strong password + HTTPS).
// NOTE: in-memory state does not survive across Vercel instances — use Vercel
// Firewall / WAF rate limiting for production-grade protection.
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
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdminAuthenticated()) redirect("/admin");
  const { error } = await searchParams;
  const configured = isAdminConfigured();

  async function login(formData: FormData) {
    "use server";
    if (!isAdminConfigured()) redirect("/admin/login");
    const hdrs = await headers();
    // x-real-ip (Vercel edge) preferred; XFF first entry is spoofable.
    const ip = getClientIp(hdrs);
    const prior = failedByIp.get(ip);
    if (prior && prior.resetAt > Date.now() && prior.count >= MAX_FAILED_ATTEMPTS) {
      redirect("/admin/login?error=rate");
    }

    const password = String(formData.get("password") ?? "");
    if (!verifyAdminPassword(password)) {
      const limited = checkAndRecordFailure(ip);
      await new Promise((r) => setTimeout(r, 400)); // blunt rapid guessing
      redirect(limited ? "/admin/login?error=rate" : "/admin/login?error=1");
    }
    failedByIp.delete(ip);
    if (!(await createAdminSession())) redirect("/admin/login?error=1");
    redirect("/admin");
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-16">
      <div className="rounded-2xl border border-line bg-white p-7 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-pine-700">Staff only</p>
        <h1 className="mt-2 text-2xl font-bold text-ink">Clinic dashboard sign-in</h1>

        {!configured ? (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
            <p className="font-semibold">Admin access is locked until configured.</p>
            <p className="mt-2">
              Set <code className="font-mono font-semibold">ADMIN_PASSWORD</code> (at least 12 characters) — and
              optionally <code className="font-mono font-semibold">ADMIN_SESSION_SECRET</code> — in Vercel →
              Project → Settings → Environment Variables for Production &amp; Preview, then redeploy. Patient data is
              never shown while unset.
            </p>
          </div>
        ) : (
          <form action={login} className="mt-6 space-y-4">
            {error && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                {error === "rate"
                  ? "Too many sign-in attempts. Please wait 10 minutes and try again."
                  : "Incorrect password. Please try again."}
              </p>
            )}
            <div>
              <label htmlFor="admin-password" className="block text-[15px] font-semibold text-ink">
                Admin password
              </label>
              <input
                id="admin-password"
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
          </form>
        )}

        <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-pine-800 underline underline-offset-4">
          ← Back to clinic website
        </Link>
      </div>
    </main>
  );
}
