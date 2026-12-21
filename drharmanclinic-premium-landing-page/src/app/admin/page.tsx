import { desc } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { appointments, messages } from "@/db/schema";
import { clearAdminSession, isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

function formatIraqTime(value: Date | string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Baghdad",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(value));
}

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  async function logout() {
    "use server";
    await clearAdminSession();
    redirect("/admin/login");
  }

  let appts: (typeof appointments.$inferSelect)[] = [];
  let msgs: (typeof messages.$inferSelect)[] = [];
  let dbError = false;
  try {
    appts = await getDb().select().from(appointments).orderBy(desc(appointments.createdAt)).limit(100);
    msgs = await getDb().select().from(messages).orderBy(desc(messages.createdAt)).limit(50);
  } catch (err) {
    // Do not silently swallow: log server-side so a missing migration /
    // wrong DATABASE_URL is visible in Vercel logs, not a blank dashboard.
    console.error("admin dashboard query failed", err);
    dbError = true;
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Clinic dashboard</h1>
          <p className="mt-2 text-slate-600">Confidential appointment requests and messages from the website.</p>
        </div>
        <form action={logout}>
          <button className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-teal-700 hover:text-teal-800">
            Sign out
          </button>
        </form>
      </div>

      {dbError && (
        <div role="alert" className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900">
          <p className="font-semibold">Could not load data — the database is unreachable.</p>
          <p className="mt-1 text-sm">
            This is NOT an empty dashboard: recent requests may exist but cannot be shown here. Check the Telegram
            alerts for new leads and verify the DATABASE_URL configuration in Vercel.
          </p>
        </div>
      )}

      <h2 className="mt-10 text-xl font-semibold">Appointments ({appts.length})</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-start text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              {["Ref", "Name", "Phone", "Service", "Preferred", "Notes", "Received (Iraq)"].map((h) => (
                <th key={h} className="px-4 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {appts.map((a) => (
              <tr key={a.id} className="border-t border-slate-100 align-top">
                <td dir="ltr" className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-pine-800">APT-{1000 + a.id}</td>
                <td className="px-4 py-3 font-medium text-slate-900">{a.fullName}</td>
                <td className="whitespace-nowrap px-4 py-3" dir="ltr">{a.phone}</td>
                <td className="px-4 py-3">{a.service}</td>
                <td dir="ltr" className="whitespace-nowrap px-4 py-3">
                  {[a.preferredDate, a.preferredTime ?? (a.preferredDate ? "Any time" : "")].filter(Boolean).join(" ") || "Any clinic day"}
                </td>
                <td className="max-w-xs px-4 py-3 text-slate-700">{a.notes ?? "—"}</td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-600">{formatIraqTime(a.createdAt)}</td>
              </tr>
            ))}
            {appts.length === 0 && !dbError && (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-600">No requests yet.</td></tr>
            )}
            {appts.length === 0 && dbError && (
              <tr><td colSpan={7} className="px-4 py-8 text-center font-medium text-red-800">Unavailable — database unreachable.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 text-xl font-semibold">Messages ({msgs.length})</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {msgs.map((m) => (
          <div key={m.id} className="rounded-2xl border border-slate-200 p-5">
            <p className="font-semibold text-slate-900">{m.name}</p>
            <p className="text-sm text-pine-700" dir="ltr">{m.contact}</p>
            <p className="mt-2 text-sm text-slate-700">{m.body}</p>
            <p className="mt-3 text-xs text-slate-600">{formatIraqTime(m.createdAt)} (Iraq)</p>
          </div>
        ))}
        {msgs.length === 0 && !dbError && <p className="text-slate-500">No messages yet.</p>}
        {msgs.length === 0 && dbError && <p className="font-medium text-red-800">Unavailable — database unreachable.</p>}
      </div>
    </main>
  );
}
