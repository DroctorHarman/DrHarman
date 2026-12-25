"use client";

import Link from "next/link";
import {
  Bell,
  BellRing,
  CalendarClock,
  CheckCircle2,
  Clock,
  RefreshCw,
  TriangleAlert,
} from "lucide-react";

import { Button, ButtonLink } from "@/components/dashboard/ui/Button";
import { Badge } from "@/components/dashboard/ui/Badge";
import { Card, CardBody, CardHeader } from "@/components/dashboard/ui/Card";
import { EmptyState } from "@/components/dashboard/ui/EmptyState";
import { KpiCard } from "@/components/dashboard/ui/KpiCard";
import { PageHeader } from "@/components/dashboard/ui/PageHeader";
import { Skeleton } from "@/components/dashboard/ui/Skeleton";
import { useOpsOverview, type OpsOverviewPayload } from "./useOpsOverview";

export type { OpsOverviewPayload } from "./useOpsOverview";

function formatAge(hours: number | null, unit: "hours" | "days"): string {
  if (hours === null) return "—";
  if (hours < 1) return unit === "hours" ? "under an hour" : "today";
  if (unit === "hours") return hours >= 24 ? `${Math.floor(hours / 24)}d ${hours % 24}h` : `${hours}h`;
  return hours === 1 ? "1 day" : `${hours} days`;
}

export function OperationsOverview() {
  const { data, demo, loading, error: errored, reload } = useOpsOverview();

  const allClear =
    data !== null &&
    data.queue.pending === 0 &&
    data.queue.failed === 0 &&
    data.staleRequests.count === 0 &&
    data.staleCases.count === 0;

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operations"
        title="Operations health"
        description="Reminder delivery, unprocessed requests and overdue follow-ups — counts and ages only."
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void reload()}
            disabled={loading || demo}
            title={demo ? "Demo data — derived from the local clinic dataset" : undefined}
          >
            <RefreshCw className="size-3.5" aria-hidden />
            {loading ? "Refreshing…" : "Refresh"}
          </Button>
        }
        meta={
          <>
            {demo ? <Badge tone="slate">Demo data</Badge> : null}
            {data ? (
            <span className="text-[11px] text-dash-faint" suppressHydrationWarning>
              Updated {new Date(data.generatedAt).toLocaleTimeString("en-GB", { timeZone: "Asia/Baghdad" })}
            </span>
            ) : null}
          </>
        }
      />

      {errored ? (
        <EmptyState
          variant="error"
          title="Operations summary unavailable"
          description="The reminder queue could not be read. Check the database connection and refresh."
          action={
            <Button onClick={() => void reload()}>
              <RefreshCw className="size-3.5" aria-hidden />
              Retry
            </Button>
          }
        />
      ) : loading ? (
        <div className="space-y-5" aria-busy="true">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <Skeleton key={index} className="h-[92px] rounded-dash-card" />
            ))}
          </div>
          <Skeleton className="h-[220px] rounded-dash-card" />
        </div>
      ) : data ? (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <KpiCard
              label="Queued reminders"
              value={String(data.queue.pending)}
              icon={Bell}
              tone={data.queue.pending > 0 ? "amber" : "emerald"}
              caption={
                data.queue.oldestPendingHours === null
                  ? "Nothing waiting"
                  : `Oldest ${formatAge(data.queue.oldestPendingHours, "hours")} old`
              }
            />
            <KpiCard
              label="Delivered"
              value={String(data.queue.sent)}
              icon={CheckCircle2}
              tone="emerald"
              caption="Sent successfully"
            />
            <KpiCard
              label="Failed"
              value={String(data.queue.failed)}
              icon={TriangleAlert}
              tone={data.queue.failed > 0 ? "rose" : "slate"}
              caption={
                data.queue.failed > 0
                  ? `${data.queue.exhausted} exhausted after 5 attempts`
                  : "No delivery failures"
              }
            />
            <KpiCard
              label="Stale requests"
              value={String(data.staleRequests.count)}
              icon={Clock}
              tone={data.staleRequests.count > 0 ? "amber" : "slate"}
              caption={
                data.staleRequests.count > 0
                  ? `Oldest ${formatAge(data.staleRequests.oldestHours, "hours")}`
                  : "All requests processed"
              }
            />
          </div>

          <Card>
            <CardHeader
              title="What needs attention"
              subtitle="Work through these before the next clinic"
              icon={BellRing}
              tone="primary"
            />
            <CardBody>
              {allClear ? (
                <EmptyState
                  variant="complete"
                  compact
                  title="All clear"
                  description="No queued reminders, no unprocessed requests and no overdue follow-ups."
                />
              ) : (
                <ul className="space-y-2">
                  {data.queue.failed > 0 ? (
                    <li className="flex items-start gap-2.5 rounded-xl border border-dash-rose/30 bg-dash-rose-soft px-3 py-2.5">
                      <TriangleAlert className="mt-0.5 size-4 shrink-0 text-dash-rose-ink" aria-hidden />
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-dash-rose-ink">
                          {data.queue.failed} reminder{data.queue.failed === 1 ? "" : "s"} failed to deliver
                        </p>
                        <p className="text-[11px] text-dash-muted">
                          {data.queue.exhausted} exhausted after 5 attempts and{" "}
                          {data.queue.failed - data.queue.exhausted} still retrying. Re-send manually from the
                          reminder queue.
                        </p>
                      </div>
                    </li>
                  ) : null}

                  {data.queue.pending > 0 ? (
                    <li className="flex items-start gap-2.5 rounded-xl border border-dash-amber/30 bg-dash-amber-soft px-3 py-2.5">
                      <Bell className="mt-0.5 size-4 shrink-0 text-dash-amber-ink" aria-hidden />
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-dash-amber-ink">
                          {data.queue.pending} reminder{data.queue.pending === 1 ? "" : "s"} waiting to send
                        </p>
                        <p className="text-[11px] text-dash-muted">
                          {data.queue.retryable} eligible for retry · oldest{" "}
                          {formatAge(data.queue.oldestPendingHours, "hours")}
                        </p>
                      </div>
                    </li>
                  ) : null}

                  {data.staleRequests.count > 0 ? (
                    <li className="flex items-start gap-2.5 rounded-xl border border-dash-line bg-dash-surface-2 px-3 py-2.5">
                      <Clock className="mt-0.5 size-4 shrink-0 text-dash-ink-2" aria-hidden />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-semibold text-dash-ink">
                          {data.staleRequests.count} request{data.staleRequests.count === 1 ? "" : "s"} unprocessed
                          for over 24 hours
                        </p>
                        <p className="text-[11px] text-dash-muted">
                          Oldest {formatAge(data.staleRequests.oldestHours, "hours")} ·{" "}
                          <Link href="/appointments" className="font-semibold text-dash-primary-ink underline underline-offset-2">
                            Open the pipeline
                          </Link>
                        </p>
                      </div>
                    </li>
                  ) : null}

                  {data.staleCases.count > 0 ? (
                    <li className="flex items-start gap-2.5 rounded-xl border border-dash-line bg-dash-surface-2 px-3 py-2.5">
                      <CalendarClock className="mt-0.5 size-4 shrink-0 text-dash-ink-2" aria-hidden />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-semibold text-dash-ink">
                          {data.staleCases.count} overdue follow-up{data.staleCases.count === 1 ? "" : "s"}
                        </p>
                        <p className="text-[11px] text-dash-muted">
                          Oldest {formatAge(data.staleCases.oldestDays, "days")} past its date ·{" "}
                          <Link href="/procedures" className="font-semibold text-dash-primary-ink underline underline-offset-2">
                            Open the case registry
                          </Link>
                        </p>
                      </div>
                    </li>
                  ) : null}
                </ul>
              )}
            </CardBody>
          </Card>

          <div className="grid gap-3 sm:grid-cols-2">
            <ButtonLink href="/appointments" variant="secondary">
              <Clock className="size-3.5" aria-hidden />
              Appointment pipeline
            </ButtonLink>
            <ButtonLink href="/procedures" variant="secondary">
              <CalendarClock className="size-3.5" aria-hidden />
              Case registry
            </ButtonLink>
          </div>
        </>
      ) : null}
    </div>
  );
}
