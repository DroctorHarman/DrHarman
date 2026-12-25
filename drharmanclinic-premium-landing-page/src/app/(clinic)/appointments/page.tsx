"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarCheck,
  CheckCheck,
  CloudOff,
  Database,
  ChevronRight,
  Download,
  LayoutGrid,
  PhoneMissed,
  Plus,
  Rows3,
  Search,
  X,
} from "lucide-react";

import { NewRequestDialog } from "@/components/dashboard/appointments/NewRequestDialog";
import { RequestCard } from "@/components/dashboard/appointments/RequestCard";
import { RequestDrawer } from "@/components/dashboard/appointments/RequestDrawer";
import { ConditionTag, StatusBadge } from "@/components/dashboard/ui/Badge";
import { Button } from "@/components/dashboard/ui/Button";
import { Card } from "@/components/dashboard/ui/Card";
import { EmergencyBanner } from "@/components/dashboard/ui/EmergencyBanner";
import { EmptyState } from "@/components/dashboard/ui/EmptyState";
import { PageHeader } from "@/components/dashboard/ui/PageHeader";
import { PageHeaderSkeleton, Skeleton } from "@/components/dashboard/ui/Skeleton";
import { toneDot } from "@/components/dashboard/ui/tone";
import { useClinic } from "@/components/dashboard/providers/ClinicProvider";
import { useToast } from "@/components/dashboard/providers/ToastProvider";
import { getIraqNow } from "@/lib/dashboard/clinic-hours";
import { csvDocument, csvFilename } from "@/lib/dashboard/csv";
import { cx } from "@/lib/dashboard/cx";
import { formatDateKey, formatRelativeTime } from "@/lib/dashboard/format";
import {
  CONDITION_KEYS,
  CONDITION_META,
  PENDING_STATUSES,
  REQUEST_STATUSES,
  REQUEST_STATUS_META,
  type AppointmentRequest,
  type ConditionKey,
  type RequestStatus,
} from "@/lib/dashboard/types";

export default function AppointmentsPage() {
  const { status, requests, now, reload, setRequestStatus, syncMode, syncError, clearSyncError } =
    useClinic();
  const { toast } = useToast();

  const [condition, setCondition] = useState<ConditionKey | "all">("all");
  const [statusFilter, setStatusFilter] = useState<RequestStatus | "all">("all");
  const [query, setQuery] = useState("");

  // A deep link from the audit trail arrives as `?q=<reference>`. Read it after
  // mount rather than with useSearchParams, so these pages stay statically
  // renderable without a Suspense boundary.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("q");
    if (!requested) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuery(requested.slice(0, 60));
  }, []);

  const [view, setView] = useState<"board" | "list">("board");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newOpen, setNewOpen] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<RequestStatus | null>(null);
  const [lastMove, setLastMove] = useState<{
    id: string;
    name: string;
    from: RequestStatus;
    to: RequestStatus;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestId = params.get("request");
    // Deep links are read after mount so server HTML stays drawer-free.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (requestId) setSelectedId(requestId);
  }, []);

  const needle = query.trim().toLowerCase();

  const matches = useMemo(
    () => (request: (typeof requests)[number]) => {
      if (condition !== "all" && request.condition !== condition) return false;
      if (!needle) return true;
      return (
        request.patientName.toLowerCase().includes(needle) ||
        request.id.toLowerCase().includes(needle) ||
        request.note.toLowerCase().includes(needle)
      );
    },
    [condition, needle],
  );

  const baseFiltered = useMemo(() => requests.filter(matches), [matches, requests]);
  const filtered = useMemo(
    () =>
      baseFiltered.filter(
        (request) => statusFilter === "all" || request.status === statusFilter,
      ),
    [baseFiltered, statusFilter],
  );

  const pending = requests.filter((request) => PENDING_STATUSES.includes(request.status));
  const stats = [
    {
      label: "New requests",
      value: requests.filter((request) => request.status === "new").length,
      hint: "Not yet reviewed",
      tone: "bg-dash-amber-soft text-dash-amber-ink",
    },
    {
      label: "Callback pending",
      value: requests.filter((request) => request.status === "callback").length,
      hint: "Waiting on patient",
      tone: "bg-dash-violet-soft text-dash-violet-ink",
    },
    {
      label: "Confirmed",
      value: requests.filter((request) => request.status === "confirmed").length,
      hint: "Slot agreed",
      tone: "bg-dash-emerald-soft text-dash-emerald-ink",
    },
    {
      label: "No-shows",
      value: requests.filter((request) => request.status === "no_show").length,
      hint: "Needs rebooking",
      tone: "bg-dash-rose-soft text-dash-rose-ink",
    },
  ];

  const conditionCounts = useMemo(
    () =>
      new Map(
        CONDITION_KEYS.map((key) => [
          key,
          requests.filter((request) => request.condition === key).length,
        ]),
      ),
    [requests],
  );

  const clearFilters = () => {
    setCondition("all");
    setStatusFilter("all");
    setQuery("");
  };

  // Single path for every stage change — drag, card buttons and the drawer all
  // go through here so undo works the same way for each.
  const moveRequest = (request: AppointmentRequest, target: RequestStatus) => {
    if (request.status === target) return;
    setLastMove({ id: request.id, name: request.patientName, from: request.status, to: target });
    setRequestStatus(request.id, target);
    toast({
      title: "Request moved",
      description: `${request.patientName} → ${REQUEST_STATUS_META[target].label}`,
      tone: target === "no_show" ? "warning" : "success",
    });
  };

  const undoMove = () => {
    if (!lastMove) return;
    const stillExists = requests.some((item) => item.id === lastMove.id);
    if (stillExists) {
      setRequestStatus(lastMove.id, lastMove.from);
      toast({
        title: "Move undone",
        description: `${lastMove.name} → ${REQUEST_STATUS_META[lastMove.from].label}`,
        tone: "info",
      });
    }
    setLastMove(null);
  };

  const handleDrop = (target: RequestStatus) => {
    if (!dragId) return;
    const request = requests.find((item) => item.id === dragId);
    if (request) moveRequest(request, target);
    setDragId(null);
    setDragOver(null);
  };

  const exportCsv = () => {
    // The clinic's day, not the browser's: a file exported just after midnight
    // in Erbil must not be dated the previous day.
    const todayKey = getIraqNow(now).dateKey;
    const header = [
      "Reference",
      "Patient",
      "Phone",
      "Condition",
      "Preferred date",
      "Preferred time",
      "Channel",
      "Status",
      "Received",
    ];
    const rows = filtered.map((request) => [
      request.id,
      request.patientName,
      request.phone,
      CONDITION_META[request.condition].label,
      request.preferredDateKey,
      request.preferredTime,
      request.channel,
      REQUEST_STATUS_META[request.status].label,
      request.receivedAt,
    ]);
    const csv = csvDocument(header, rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = csvFilename("appointment-requests", todayKey);
    anchor.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Export ready",
      description: `${filtered.length} requests exported. Store the file securely.`,
      tone: "success",
    });
  };

  if (status === "loading") return <AppointmentsSkeleton />;

  if (status === "error") {
    return (
      <div className="space-y-5 dash-fade-in">
        <PageHeader
          eyebrow="Booking pipeline"
          title="Appointment requests"
          description="Triage website, WhatsApp and phone requests into confirmed clinic slots."
        />
        <Card className="p-5">
          <EmptyState
            variant="error"
            action={
              <Button onClick={reload}>
                <CalendarCheck className="size-4" aria-hidden />
                Retry loading
              </Button>
            }
          />
        </Card>
      </div>
    );
  }

  const hasAny = requests.length > 0;
  const filteredEmpty = filtered.length === 0;
  const filtersActive = condition !== "all" || statusFilter !== "all" || needle.length > 0;

  return (
    <div className="space-y-5 dash-fade-in">
      <PageHeader
        eyebrow="Booking pipeline"
        title="Appointment requests"
        description="Triage every request from first contact to a confirmed slot. Drag a card between columns, or open it for the full note and contact actions."
        meta={
          <>
            <span className="dash-tabular rounded-full bg-dash-surface-3 px-2.5 py-1 text-[11px] font-semibold text-dash-ink-2">
              {requests.length} requests
            </span>
            <span className="dash-tabular rounded-full bg-dash-amber-soft px-2.5 py-1 text-[11px] font-semibold text-dash-amber-ink">
              {pending.length} awaiting action
            </span>
            <span className="text-[11px] text-dash-faint">Synthetic demo data</span>
          </>
        }
        actions={
          <>
            <Button variant="secondary" onClick={exportCsv}>
              <Download className="size-4" aria-hidden />
              Export CSV
            </Button>
            <Button onClick={() => setNewOpen(true)}>
              <Plus className="size-4" aria-hidden />
              New request
            </Button>
          </>
        }
      />

      <EmergencyBanner />

      {syncError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-dash-rose/30 bg-dash-rose-soft px-4 py-3 text-[12.5px] text-dash-rose-ink"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p className="flex-1">{syncError}</p>
          <button
            type="button"
            onClick={clearSyncError}
            aria-label="Dismiss sync warning"
            className="shrink-0 rounded-md p-1 hover:bg-dash-rose/15"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </div>
      ) : (
        <p className="flex items-center gap-1.5 text-[11.5px] text-dash-muted">
          {syncMode === "server" ? (
            <>
              <Database className="size-3.5 text-dash-emerald" aria-hidden />
              Live pipeline — stage changes are saved to the clinic database.
            </>
          ) : (
            <>
              <CloudOff className="size-3.5 text-dash-faint" aria-hidden />
              Demo data — stage changes are stored in this browser only.
            </>
          )}
        </p>
      )}

      {lastMove ? (
        <div
          role="status"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-dash-sky/30 bg-dash-sky-soft px-3 py-2 text-[11.5px] text-dash-sky-ink"
        >
          <span>
            Moved <strong className="font-semibold">{lastMove.name}</strong> to{" "}
            {REQUEST_STATUS_META[lastMove.to].label}.
          </span>
          <button
            type="button"
            onClick={undoMove}
            className="rounded-md px-1.5 py-0.5 font-semibold underline underline-offset-2 hover:bg-dash-sky/15"
          >
            Undo
          </button>
          <button
            type="button"
            onClick={() => setLastMove(null)}
            aria-label="Dismiss undo"
            className="ml-auto rounded-md p-1 hover:bg-dash-sky/15"
          >
            <X className="size-3" aria-hidden />
          </button>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="dash-card p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-medium text-dash-muted">{stat.label}</p>
              <span className={cx("size-2 rounded-full", stat.tone.split(" ")[0])} aria-hidden />
            </div>
            <p className="dash-tabular mt-2 text-[24px] font-semibold leading-none tracking-[-0.02em] text-dash-ink">
              {stat.value}
            </p>
            <p className="mt-1 text-[10.5px] text-dash-faint">{stat.hint}</p>
          </div>
        ))}
      </div>

      <Card className="p-3">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-dash-faint"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search patient, reference or symptom…"
              aria-label="Search appointment requests"
              className="h-10 w-full rounded-dash-control border border-dash-line bg-dash-surface-2 pl-9 pr-9 text-[12.5px] text-dash-ink placeholder:text-dash-faint focus:border-dash-primary/50 focus:bg-dash-surface focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-dash-faint hover:bg-dash-surface-3 hover:text-dash-ink"
              >
                <X className="size-3.5" aria-hidden />
              </button>
            ) : null}
          </div>

          <div>
            <label htmlFor="status-filter" className="sr-only">
              Filter by status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as RequestStatus | "all")}
              className="h-10 rounded-dash-control border border-dash-line bg-dash-surface-2 px-3 text-[12.5px] font-medium text-dash-ink-2 focus:border-dash-primary/50 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary"
            >
              <option value="all">All statuses</option>
              {REQUEST_STATUSES.map((item) => (
                <option key={item} value={item}>
                  {REQUEST_STATUS_META[item].label}
                </option>
              ))}
            </select>
          </div>

          <div
            className="flex items-center gap-1 rounded-dash-control border border-dash-line bg-dash-surface-2 p-1"
            role="group"
            aria-label="Pipeline view"
          >
            {(
              [
                { key: "board", label: "Board", icon: LayoutGrid },
                { key: "list", label: "List", icon: Rows3 },
              ] as const
            ).map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setView(option.key)}
                  aria-pressed={view === option.key}
                  className={cx(
                    "flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] font-semibold transition-colors",
                    view === option.key
                      ? "bg-dash-surface text-dash-ink shadow-sm"
                      : "text-dash-muted hover:text-dash-ink",
                  )}
                >
                  <Icon className="size-3.5" aria-hidden />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="dash-scroll-x dash-no-scrollbar mt-2.5 flex gap-1.5 pb-0.5">
          <button
            type="button"
            onClick={() => setCondition("all")}
            aria-pressed={condition === "all"}
            className={cx(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
              condition === "all"
                ? "border-dash-primary/40 bg-dash-primary-soft text-dash-primary-ink"
                : "border-dash-line bg-dash-surface text-dash-muted hover:text-dash-ink",
            )}
          >
            All conditions
            <span className="dash-tabular rounded-full bg-dash-surface px-1.5 text-[9.5px]">
              {requests.length}
            </span>
          </button>
          {CONDITION_KEYS.map((key) => {
            const active = condition === key;
            const count = conditionCounts.get(key) ?? 0;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCondition(active ? "all" : key)}
                aria-pressed={active}
                className={cx(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                  active
                    ? "border-dash-primary/40 bg-dash-primary-soft text-dash-primary-ink"
                    : "border-dash-line bg-dash-surface text-dash-muted hover:text-dash-ink",
                )}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: CONDITION_META[key].color }}
                  aria-hidden
                />
                {CONDITION_META[key].short}
                <span className="dash-tabular rounded-full bg-dash-surface px-1.5 text-[9.5px]">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {hasAny && pending.length === 0 ? (
        <div className="flex items-center gap-2 rounded-xl border border-dash-emerald/25 bg-dash-emerald-soft px-4 py-3 text-[12.5px] font-medium text-dash-emerald-ink">
          <CheckCheck className="size-4 shrink-0" aria-hidden />
          All pending requests confirmed for today. New requests will appear in the New column.
        </div>
      ) : null}

      {!hasAny ? (
        <Card className="p-5">
          <EmptyState
            variant="first-run"
            action={
              <Button size="sm" onClick={() => setNewOpen(true)}>
                <Plus className="size-3.5" aria-hidden />
                Add a walk-in request
              </Button>
            }
            secondaryAction={
              <a
                href="https://wa.me/9647503577951"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center rounded-dash-control border border-dash-line px-3 text-[12.5px] font-semibold text-dash-ink-2 hover:bg-dash-surface-3"
              >
                Share booking link
              </a>
            }
          />
        </Card>
      ) : filteredEmpty ? (
        <Card className="p-5">
          <EmptyState
            variant="filtered"
            action={
              filtersActive ? (
                <Button size="sm" variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        </Card>
      ) : view === "board" ? (
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="text-[11px] text-dash-muted">
              Drag cards between columns · open a card for the full note and contact actions
            </p>
            <p className="dash-tabular text-[11px] text-dash-faint">
              {baseFiltered.length} in view
            </p>
          </div>
          <div className="dash-scroll-x pb-2">
            <div className="grid min-w-[1120px] grid-cols-6 gap-2.5">
              {REQUEST_STATUSES.map((columnStatus) => {
                const items = baseFiltered.filter((request) => request.status === columnStatus);
                const meta = REQUEST_STATUS_META[columnStatus];
                const isOver = dragOver === columnStatus;
                return (
                  <section
                    key={columnStatus}
                    aria-label={`${meta.label} column, ${items.length} requests`}
                    onDragOver={(event) => {
                      event.preventDefault();
                      setDragOver(columnStatus);
                    }}
                    onDragLeave={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                        setDragOver(null);
                      }
                    }}
                    onDrop={(event) => {
                      event.preventDefault();
                      handleDrop(columnStatus);
                    }}
                    className={cx(
                      "flex min-h-[240px] flex-col rounded-xl border p-2 transition-colors",
                      isOver
                        ? "border-dash-primary/50 bg-dash-primary-soft/60"
                        : "border-dash-line bg-dash-surface-2/70",
                    )}
                  >
                    <header className="flex items-center justify-between gap-1 px-1 pb-2">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span
                          className={cx("size-1.5 shrink-0 rounded-full", toneDot[meta.tone])}
                          aria-hidden
                        />
                        <h2 className="truncate text-[11px] font-semibold text-dash-ink-2">
                          {meta.short}
                        </h2>
                      </div>
                      <span className="dash-tabular rounded-full bg-dash-surface px-1.5 py-0.5 text-[9.5px] font-bold text-dash-muted">
                        {items.length}
                      </span>
                    </header>
                    <div className="flex-1 space-y-2">
                      {items.map((request) => (
                        <RequestCard
                          key={request.id}
                          request={request}
                          onOpen={setSelectedId}
                          onMove={(id, target) => {
                            const request = requests.find((item) => item.id === id);
                            if (request) moveRequest(request, target);
                          }}
                          onDragStart={setDragId}
                        />
                      ))}
                      {items.length === 0 ? (
                        <p className="rounded-lg border border-dashed border-dash-line px-2 py-5 text-center text-[10px] text-dash-faint">
                          {isOver ? "Release to move" : "No requests"}
                        </p>
                      ) : null}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="dash-card overflow-hidden">
          <div className="dash-scroll-x">
            <table className="w-full min-w-[900px] text-left">
              <caption className="sr-only">Appointment requests, filtered by the current filters</caption>
              <thead>
                <tr className="border-b border-dash-line bg-dash-surface-2 text-[10px] uppercase tracking-[0.08em] text-dash-muted">
                  <th scope="col" className="px-5 py-2.5 font-semibold">Patient</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Condition</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Preferred</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Channel</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Received</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Status</th>
                  <th scope="col" className="px-5 py-2.5 text-right font-semibold">
                    <span className="sr-only">Open</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dash-line">
                {filtered.map((request) => (
                  <tr key={request.id} className="transition-colors hover:bg-dash-surface-2">
                    <td className="px-5 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedId(request.id)}
                        className="text-left"
                      >
                        <span className="block text-[12.5px] font-semibold text-dash-ink hover:text-dash-primary-ink">
                          {request.patientName}
                        </span>
                        <span className="dash-tabular block text-[10px] text-dash-faint">
                          {request.id}
                        </span>
                      </button>
                    </td>
                    <td className="px-3 py-3">
                      <ConditionTag condition={request.condition} />
                    </td>
                    <td className="dash-tabular whitespace-nowrap px-3 py-3 text-[11.5px] text-dash-ink-2">
                      {formatDateKey(request.preferredDateKey, "short")} · {request.preferredTime}
                    </td>
                    <td className="px-3 py-3 text-[11.5px] text-dash-muted">{request.channel}</td>
                    <td className="px-3 py-3 text-[11.5px] text-dash-muted" suppressHydrationWarning>
                      {formatRelativeTime(request.receivedAt, now)}
                    </td>
                    <td className="px-3 py-3">
                      <StatusBadge status={request.status} />
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedId(request.id)}
                        aria-label={`Open request ${request.id}`}
                        className="inline-flex size-7 items-center justify-center rounded-lg text-dash-muted transition-colors hover:bg-dash-surface-3 hover:text-dash-ink"
                      >
                        <ChevronRight className="size-3.5" aria-hidden />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-dash-line px-5 py-3 text-[11px] text-dash-muted">
            <span className="dash-tabular">{filtered.length} requests</span>
            <span className="inline-flex items-center gap-1">
              <PhoneMissed className="size-3" aria-hidden />
              No-shows return to New for rebooking
            </span>
          </div>
        </div>
      )}

      <RequestDrawer
        key={selectedId ?? "none"}
        requestId={selectedId}
        onClose={() => setSelectedId(null)}
        onMove={(id, target) => {
          const request = requests.find((item) => item.id === id);
          if (request) moveRequest(request, target);
        }}
      />
      <NewRequestDialog open={newOpen} onClose={() => setNewOpen(false)} />
    </div>
  );
}

function AppointmentsSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true">
      <PageHeaderSkeleton />
      <Skeleton className="h-[70px] w-full rounded-dash-card" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="dash-card p-4">
            <Skeleton className="h-2.5 w-20" />
            <Skeleton className="mt-3 h-6 w-10" />
            <Skeleton className="mt-2 h-2 w-24" />
          </div>
        ))}
      </div>
      <div className="dash-card p-3">
        <div className="flex flex-col gap-2.5 lg:flex-row">
          <Skeleton className="h-10 flex-1 rounded-dash-control" />
          <Skeleton className="h-10 w-36 rounded-dash-control" />
          <Skeleton className="h-10 w-32 rounded-dash-control" />
        </div>
        <div className="mt-2.5 flex gap-1.5">
          {Array.from({ length: 7 }, (_, index) => (
            <Skeleton key={index} className="h-7 w-24 rounded-full" />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-6 gap-2.5">
        {Array.from({ length: 6 }, (_, column) => (
          <div key={column} className="rounded-xl border border-dash-line bg-dash-surface-2/70 p-2">
            <Skeleton className="mb-2 h-3 w-16" />
            <div className="space-y-2">
              {Array.from({ length: column % 2 === 0 ? 2 : 1 }, (_, card) => (
                <div key={card} className="rounded-xl border border-dash-line bg-dash-surface p-3">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="mt-2 h-2.5 w-full" />
                  <Skeleton className="mt-1.5 h-2.5 w-3/4" />
                  <Skeleton className="mt-2.5 h-6 w-full rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading appointment requests…</span>
    </div>
  );
}
