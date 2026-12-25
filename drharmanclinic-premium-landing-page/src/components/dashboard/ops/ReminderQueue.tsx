"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Download,
  RefreshCw,
  RotateCcw,
  Search,
  TriangleAlert,
} from "lucide-react";

import { Button } from "@/components/dashboard/ui/Button";
import { useToast } from "@/components/dashboard/providers/ToastProvider";
import { useClinic } from "@/components/dashboard/providers/ClinicProvider";
import { demoOutboxRows, filterDemoQueue, paginateDemoRows } from "@/lib/dashboard/demo-ops";
import { Card, CardBody, CardHeader } from "@/components/dashboard/ui/Card";
import { EmptyState } from "@/components/dashboard/ui/EmptyState";
import { Skeleton } from "@/components/dashboard/ui/Skeleton";
import { cx } from "@/lib/dashboard/cx";
import {
  QUEUE_AGE_OPTIONS,
  QUEUE_PAGE_SIZES,
  clampQueuePage,
  type QueuePageSize,
  type QueueStatus,
} from "@/lib/dashboard/ops-overview";
import {
  QUEUE_EXPORT_PAGE_SIZE,
  queueCsv,
  queueExportFilename,
  type QueueExportRow,
} from "@/lib/dashboard/queue-export";
import { getIraqNow } from "@/lib/dashboard/clinic-hours";
import { entityHref, entityLinkLabel } from "@/lib/dashboard/entity-link";
import { DEFAULT_QUEUE_VIEW, parseQueueView } from "@/lib/dashboard/queue-view";
import { STORAGE_KEYS, readJson, writeJson } from "@/lib/dashboard/storage";

type AttemptEntry = { at: string; ok: boolean; error: string | null };

type QueueRow = {
  id: number;
  patientRef: string;
  dueDate: string;
  status: string;
  attempts: number;
  lastError: string | null;
  attemptLog: AttemptEntry[];
  createdAt: string;
  sentAt: string | null;
};

type QueuePayload = {
  status: QueueStatus;
  page: number;
  pageSize: QueuePageSize;
  total: number;
  rows: QueueRow[];
  search?: string;
  minAgeHours?: number | null;
};

const TABS: Array<{ key: QueueStatus; label: string }> = [
  { key: "pending", label: "Queued" },
  { key: "failed", label: "Failed" },
  { key: "sent", label: "Sent" },
];

const TAB_EMPTY: Record<QueueStatus, { title: string; description: string }> = {
  pending: {
    title: "Nothing queued",
    description: "Every follow-up reminder has been delivered or has not fallen due yet.",
  },
  failed: {
    title: "No delivery failures",
    description: "Reminders are reaching the alert channel without errors.",
  },
  sent: {
    title: "Nothing delivered yet",
    description: "Sent reminders will be listed here with the time they went out.",
  },
};

/** Every tab, in the order the queue shows them. */
const EXPORT_TABS: QueueStatus[] = ["pending", "failed", "sent"];

function toExportRow(row: QueueRow): QueueExportRow {
  return {
    patientRef: row.patientRef,
    dueDate: row.dueDate,
    status: row.status,
    attempts: row.attempts,
    lastError: row.lastError,
    attemptLog: row.attemptLog,
    createdAt: row.createdAt,
    sentAt: row.sentAt,
  };
}

function formatWhen(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-GB", {
    timeZone: "Asia/Baghdad",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const RETRY_ERROR: Record<string, string> = {
  not_found: "That reminder no longer exists.",
  not_retryable: "Only failed reminders can be re-queued.",
  server_error: "The reminder could not be re-queued. Try again.",
};

export function ReminderQueue() {
  const { toast } = useToast();
  const { syncMode, now } = useClinic();
  const [retrying, setRetrying] = useState<number | null>(null);
  const [exporting, setExporting] = useState(false);
  // Reference search and an age floor, so a long queue can be narrowed.
  const [search, setSearch] = useState(DEFAULT_QUEUE_VIEW.search);
  const [minAgeHours, setMinAgeHours] = useState<number | null>(DEFAULT_QUEUE_VIEW.minAgeHours);
  const [status, setStatus] = useState<QueueStatus>("pending");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<QueuePageSize>(QUEUE_PAGE_SIZES[0]);
  const [data, setData] = useState<QueuePayload | "loading" | "error">("loading");
  const [counts, setCounts] = useState<Partial<Record<QueueStatus, number>>>({});

  const loadCounts = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/ops", { cache: "no-store" });
      if (!response.ok) return;
      const payload = (await response.json()) as {
        queue: { pending: number; failed: number; sent: number };
      };
      setCounts({
        pending: payload.queue.pending,
        failed: payload.queue.failed,
        sent: payload.queue.sent,
      });
    } catch {
      // Counts are a nicety; the tabs still work without them.
    }
  }, []);

  const load = useCallback(async () => {
    // Local/demo mode has no database: paginate the synthetic outbox instead.
    if (syncMode === "local") {
      const all = filterDemoQueue(demoOutboxRows(now), {
        status,
        search,
        minAgeHours,
        page: 1,
        pageSize: Number.MAX_SAFE_INTEGER,
      });
      const slice = paginateDemoRows(all.rows, { page, pageSize });
      setData({
        status,
        page,
        pageSize,
        total: slice.total,
        rows: slice.rows.map((row) => ({
          id: row.id,
          patientRef: row.patientRef,
          dueDate: row.dueDate,
          status: row.status,
          attempts: row.attempts,
          lastError: row.lastError,
          attemptLog: row.attemptLog,
          createdAt: row.createdAt,
          sentAt: row.sentAt,
        })),
      });
      return;
    }

    setData("loading");
    try {
      const params = new URLSearchParams({ status, page: String(page), pageSize: String(pageSize) });
      if (search.trim()) params.set("q", search.trim());
      if (minAgeHours !== null) params.set("minAgeHours", String(minAgeHours));
      const response = await fetch(`/api/admin/ops/queue?${params.toString()}`, { cache: "no-store" });
      if (!response.ok) {
        setData("error");
        return;
      }
      setData((await response.json()) as QueuePayload);
    } catch {
      setData("error");
    }
  }, [minAgeHours, now, page, pageSize, search, status, syncMode]);

  // Restore the remembered view after mount, never during render: the server
  // cannot read localStorage, so reading it in the initializer would mismatch
  // hydration.
  useEffect(() => {
    const saved = parseQueueView(readJson<unknown>(STORAGE_KEYS.queueView, null));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus(saved.status);
    setSearch(saved.search);
    setMinAgeHours(saved.minAgeHours);
  }, []);

  // Persist whatever the reader is looking at now.
  useEffect(() => {
    writeJson(STORAGE_KEYS.queueView, { status, search, minAgeHours });
  }, [minAgeHours, search, status]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  useEffect(() => {
    if (syncMode === "local") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadCounts();
  }, [loadCounts, syncMode]);

  const payload = data === "loading" || data === "error" ? null : data;
  const lastPage = payload ? Math.max(1, Math.ceil(payload.total / payload.pageSize)) : 1;
  const firstRow = payload && payload.total > 0 ? (payload.page - 1) * payload.pageSize + 1 : 0;
  const lastRow = payload ? Math.min(payload.total, firstRow + payload.rows.length - 1) : 0;

  // Sending a reminder shrinks the queue under the reader. Without this the page
  // number can point past the end and render an empty table with no way back.
  useEffect(() => {
    if (!payload) return;
    const clamped = clampQueuePage(page, payload.total, payload.pageSize);
    if (clamped === page) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(clamped);
  }, [page, payload]);

  const retryRow = async (row: QueueRow) => {
    setRetrying(row.id);
    try {
      const response = await fetch(`/api/admin/ops/queue/${row.id}/retry`, { method: "POST" });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        toast({
          title: "Could not re-queue",
          description: RETRY_ERROR[data.error ?? ""] ?? "Try again.",
          tone: "warning",
        });
        return;
      }
      toast({
        title: "Reminder re-queued",
        description: `${row.patientRef} · delivered on the next reminder run`,
        tone: "success",
      });
      await load();
      await loadCounts();
    } catch {
      toast({
        title: "Could not re-queue",
        description: "Check the connection and try again.",
        tone: "warning",
      });
    } finally {
      setRetrying(null);
    }
  };

  /**
   * Downloads the whole queue — pending, failed and sent — as one file.
   *
   * One request per tab at the endpoint's largest page size; the attempt
   * history travels with each row so a failure can be chased without the
   * dashboard. The tab is a column, so nothing is lost by combining them.
   */
  const exportQueue = async () => {
    setExporting(true);
    try {
      const trimmedSearch = search.trim();
      const perTab = await Promise.all(
        EXPORT_TABS.map(async (tab) => {
          if (syncMode === "local") {
            const demo = filterDemoQueue(demoOutboxRows(now), {
              status: tab,
              search: trimmedSearch,
              minAgeHours,
              page: 1,
              pageSize: 100,
            });
            return demo.rows.map(toExportRow);
          }
          const params = new URLSearchParams({
            status: tab,
            page: "1",
            pageSize: String(QUEUE_EXPORT_PAGE_SIZE),
          });
          // The file matches what the reader is looking at, not the whole queue.
          if (trimmedSearch) params.set("q", trimmedSearch);
          if (minAgeHours !== null) params.set("minAgeHours", String(minAgeHours));
          const response = await fetch(`/api/admin/ops/queue?${params.toString()}`, {
            cache: "no-store",
          });
          if (!response.ok) throw new Error("export_failed");
          const payload = (await response.json()) as { rows?: QueueRow[] };
          return (payload.rows ?? []).map(toExportRow);
        }),
      );

      const rows = perTab.flat();
      if (rows.length === 0) {
        toast({ title: "Nothing to export", description: "The queue is empty.", tone: "info" });
        return;
      }

      const blob = new Blob([queueCsv(rows)], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = queueExportFilename(getIraqNow(now).dateKey, "all", [
        trimmedSearch || null,
        minAgeHours !== null ? `${minAgeHours}h` : null,
      ]);
      anchor.click();
      URL.revokeObjectURL(url);

      const capped = perTab.some((tabRows) => tabRows.length >= QUEUE_EXPORT_PAGE_SIZE);
      const filtered = Boolean(trimmedSearch) || minAgeHours !== null;
      toast({
        title: "Export ready",
        description: `${rows.length} reminder${rows.length === 1 ? "" : "s"} across ${
          EXPORT_TABS.length
        } tabs exported${filtered ? " (matching your filters)" : ""}${
          capped ? ` (newest ${QUEUE_EXPORT_PAGE_SIZE} per tab)` : ""
        }. Store the file securely.`,
        tone: "success",
      });
    } catch {
      toast({
        title: "Export failed",
        description: "The queue could not be read. Try again in a moment.",
        tone: "warning",
      });
    } finally {
      setExporting(false);
    }
  };

  /**
   * Downloads one reminder's full history.
   *
   * Useful when a single delivery needs chasing: the row plus every attempt,
   * without exporting the whole queue.
   */
  const exportRow = (row: QueueRow) => {
    const blob = new Blob([queueCsv([toExportRow(row)])], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = queueExportFilename(getIraqNow(now).dateKey, row.patientRef);
    anchor.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Export ready",
      description: `${row.patientRef} · ${row.attemptLog.length} attempt${
        row.attemptLog.length === 1 ? "" : "s"
      } exported.`,
      tone: "success",
    });
  };

  const changeTab = (next: QueueStatus) => {
    if (next === status) return;
    setStatus(next);
    setPage(1);
  };

  /** Any filter change starts the reader at the first page again. */
  const changeSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const changeAge = (value: string) => {
    setMinAgeHours(value ? Number(value) : null);
    setPage(1);
  };

  return (
    <Card>
      <CardHeader
        title="Reminder queue"
        subtitle="Queued, failed and delivered follow-up reminders"
        icon={Bell}
        tone="sky"
        action={
          <div className="flex items-center gap-1.5">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void exportQueue()}
              disabled={exporting || data === "loading"}
              title="Download the whole queue as CSV, with attempt history"
            >
              <Download className="size-3.5" aria-hidden />
              {exporting ? "Exporting…" : "Export CSV"}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => void load()} disabled={data === "loading"}>
              <RefreshCw className="size-3.5" aria-hidden />
              Refresh
            </Button>
          </div>
        }
      />
      <CardBody className="space-y-3">
        <div className="flex flex-wrap items-end gap-2">
          <div className="min-w-[180px] flex-1">
            <label htmlFor="queue-search" className="sr-only">
              Search the reminder queue by reference
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-dash-faint"
                aria-hidden
              />
              <input
                id="queue-search"
                type="search"
                value={search}
                onChange={(event) => changeSearch(event.target.value)}
                placeholder="Search reference"
                className="h-9 w-full rounded-dash-control border border-dash-line bg-dash-surface pl-9 pr-3 text-[12px] text-dash-ink placeholder:text-dash-faint transition-colors focus:border-dash-primary/60 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary"
              />
            </div>
          </div>
          <div>
            <label htmlFor="queue-age" className="sr-only">
              Show only reminders queued for at least
            </label>
            <select
              id="queue-age"
              value={minAgeHours === null ? "" : String(minAgeHours)}
              onChange={(event) => changeAge(event.target.value)}
              className="h-9 rounded-dash-control border border-dash-line bg-dash-surface px-2.5 text-[12px] text-dash-ink transition-colors focus:border-dash-primary/60 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary"
            >
              <option value="">Any age</option>
              {QUEUE_AGE_OPTIONS.map((hours) => (
                <option key={hours} value={hours}>
                  Queued {hours}h+ ago
                </option>
              ))}
            </select>
          </div>
        </div>
        <div role="tablist" aria-label="Reminder queue views" className="flex flex-wrap gap-1.5">
          {TABS.map((tab) => {
            const active = tab.key === status;
            const count = counts[tab.key];
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => changeTab(tab.key)}
                className={cx(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  active
                    ? "border-dash-primary/40 bg-dash-primary-soft text-dash-primary-ink"
                    : "border-dash-line bg-dash-surface text-dash-muted hover:text-dash-ink",
                )}
              >
                {tab.label}
                {count !== undefined ? (
                  <span className="dash-tabular rounded-full bg-dash-surface px-1.5 text-[9.5px] text-dash-ink-2">
                    {count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {data === "loading" ? (
          <div className="space-y-2" aria-busy="true">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-11 rounded-xl" />
            ))}
          </div>
        ) : data === "error" ? (
          <EmptyState
            variant="error"
            compact
            title="Queue unavailable"
            description="The reminder queue could not be read. Check the database connection and retry."
            action={
              <Button size="sm" onClick={() => void load()}>
                <RefreshCw className="size-3.5" aria-hidden />
                Retry
              </Button>
            }
          />
        ) : payload && payload.rows.length === 0 ? (
          <EmptyState variant="complete" compact title={TAB_EMPTY[status].title} description={TAB_EMPTY[status].description} />
        ) : payload ? (
          <>
            <ul className="divide-y divide-dash-line">
              {payload.rows.map((row) => (
                <li key={row.id} className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 py-2.5 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-[12px] font-semibold text-dash-ink">
                      <Link
                        href={entityHref("patient", row.patientRef) ?? "/patients"}
                        aria-label={entityLinkLabel("patient", row.patientRef)}
                        className="underline underline-offset-2 hover:text-dash-primary-ink"
                      >
                        {row.patientRef}
                      </Link>
                      <span className="dash-tabular font-normal text-dash-faint">· due {row.dueDate}</span>
                    </p>
                    {row.lastError ? (
                      <p className="mt-0.5 flex items-start gap-1 text-[10.5px] leading-relaxed text-dash-rose-ink">
                        <TriangleAlert className="mt-0.5 size-3 shrink-0" aria-hidden />
                        {row.lastError}
                      </p>
                    ) : (
                      <p className="mt-0.5 text-[10.5px] text-dash-muted">
                        {row.status === "sent" ? "Delivered" : `Attempt ${row.attempts} of 5`}
                      </p>
                    )}
                    {row.attemptLog.length > 0 ? (
                      <details className="mt-1">
                        <summary className="cursor-pointer text-[10.5px] font-semibold text-dash-primary-ink underline underline-offset-2">
                          {row.attemptLog.length === 1
                            ? "1 delivery attempt"
                            : `${row.attemptLog.length} delivery attempts`}
                        </summary>
                        <ol className="mt-1 space-y-0.5 border-l border-dash-line pl-2">
                          {row.attemptLog.map((attempt, index) => (
                            <li key={`${row.id}-attempt-${index}`} className="text-[10.5px] text-dash-muted">
                              <span className="dash-tabular text-dash-faint">{formatWhen(attempt.at)}</span>
                              {" · "}
                              {attempt.ok ? (
                                <span className="font-semibold text-dash-emerald-ink">delivered</span>
                              ) : (
                                <span className="text-dash-rose-ink">{attempt.error ?? "delivery failed"}</span>
                              )}
                            </li>
                          ))}
                        </ol>
                      </details>
                    ) : null}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <p className="dash-tabular text-[10.5px] text-dash-faint">
                      {row.status === "sent" ? `sent ${formatWhen(row.sentAt)}` : `queued ${formatWhen(row.createdAt)}`}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => exportRow(row)}
                      aria-label={`Download this reminder's history as CSV`}
                      title="Download this reminder's full history as CSV"
                    >
                      <Download className="size-3.5" aria-hidden />
                    </Button>
                    {row.status === "failed" ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => void retryRow(row)}
                        disabled={retrying === row.id}
                      >
                        <RotateCcw className="size-3.5" aria-hidden />
                        {retrying === row.id ? "Re-queueing…" : "Re-queue"}
                      </Button>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dash-line pt-3">
              <p className="dash-tabular text-[10.5px] text-dash-muted">
                {payload.total > 0 ? `Showing ${firstRow}–${lastRow} of ${payload.total}` : "No rows"}
              </p>
              <div className="flex items-center gap-1.5">
                <label htmlFor="queue-page-size" className="sr-only">
                  Rows per page
                </label>
                <select
                  id="queue-page-size"
                  value={pageSize}
                  onChange={(event) => {
                    setPageSize(Number(event.target.value) as QueuePageSize);
                    setPage(1);
                  }}
                  className="h-8 rounded-lg border border-dash-line bg-dash-surface-2 px-2 text-[11px] text-dash-ink"
                >
                  {QUEUE_PAGE_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size} per page
                    </option>
                  ))}
                </select>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                  disabled={payload.page <= 1}
                >
                  <ChevronLeft className="size-3.5" aria-hidden />
                  Prev
                </Button>
                <span className="dash-tabular px-1 text-[11px] text-dash-muted">
                  Page {payload.page} of {lastPage}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPage((value) => Math.min(lastPage, value + 1))}
                  disabled={payload.page >= lastPage}
                >
                  Next
                  <ChevronRight className="size-3.5" aria-hidden />
                </Button>
              </div>
            </div>
          </>
        ) : null}
      </CardBody>
    </Card>
  );
}
