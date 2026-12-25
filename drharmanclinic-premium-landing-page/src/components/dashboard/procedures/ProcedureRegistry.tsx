"use client";

import Link from "next/link";
import { Fragment, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CloudOff,
  Database,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Download,
  Search,
  ShieldCheck,
  Stethoscope,
  Timer,
  X,
} from "lucide-react";

import { Avatar } from "../ui/Avatar";
import { Badge, StageBadge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { EmptyState } from "../ui/EmptyState";
import { PageHeader } from "../ui/PageHeader";
import { PageHeaderSkeleton, Skeleton } from "../ui/Skeleton";
import { useClinic } from "../providers/ClinicProvider";
import { useToast } from "../providers/ToastProvider";
import { addDaysToKey, getIraqNow } from "@/lib/dashboard/clinic-hours";
import { csvDocument, csvFilename } from "@/lib/dashboard/csv";
import { cx } from "@/lib/dashboard/cx";
import { formatDateKey } from "@/lib/dashboard/format";
import { CASE_STAGE_ORDER } from "@/lib/dashboard/mock-data";
import {
  CASE_STAGE_META,
  NEXT_STAGE_STATE,
  PREV_STAGE_STATE,
  PROCEDURE_FOCUS_META,
  PROCEDURE_META,
  STAGE_STATE_META,
  type CaseStageKey,
  type ProcedureFocus,
  type StageState,
  type SurgicalCase,
} from "@/lib/dashboard/types";

const FOCUS_ORDER: ProcedureFocus[] = [
  "laparoscopic",
  "endoscopy",
  "bariatric",
  "thyroid",
  "breast",
  "colorectal",
];

const THEATRE_STATE: Record<
  SurgicalCase["stages"]["theatre"],
  { label: string; tone: "amber" | "sky" | "emerald" | "rose" }
> = {
  pending: { label: "Not ready", tone: "amber" },
  in_progress: { label: "In theatre", tone: "sky" },
  complete: { label: "Completed", tone: "emerald" },
  blocked: { label: "Blocked", tone: "rose" },
};

export function ProcedureRegistry({ focus = "all" }: { focus?: ProcedureFocus | "all" }) {
  const {
    status,
    cases,
    now,
    reload,
    moveCaseStage,
    caseSyncMode,
    caseSyncError,
    clearCaseSyncError,
  } = useClinic();
  const { toast } = useToast();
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

  const [outstandingOnly, setOutstandingOnly] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<{
    id: string;
    patient: string;
    stage: CaseStageKey;
    from: StageState;
    to: StageState;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const caseId = params.get("case");
    // Deep links are read after mount so server HTML stays collapsed.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (caseId) setExpanded(caseId);
  }, []);

  const todayKey = getIraqNow(now).dateKey;
  const windowEnd = addDaysToKey(todayKey, 14);

  const inFocus = useMemo(
    () =>
      cases.filter(
        (item) => focus === "all" || PROCEDURE_META[item.procedure].focus === focus,
      ),
    [cases, focus],
  );

  const upcoming = inFocus.filter((item) => item.dateKey >= todayKey);
  const preOpOutstanding = upcoming.filter((item) => item.stages.preOp !== "complete").length;
  const consentOutstanding = upcoming.filter((item) => item.stages.consent !== "complete").length;
  const followUps = upcoming.filter(
    (item) => item.followUpDateKey && item.followUpDateKey <= windowEnd,
  ).length;

  const needle = query.trim().toLowerCase();
  const visible = inFocus
    .filter((item) => {
      if (outstandingOnly && Object.values(item.stages).every((state) => state === "complete")) {
        return false;
      }
      if (!needle) return true;
      return (
        item.patientName.toLowerCase().includes(needle) ||
        item.id.toLowerCase().includes(needle) ||
        PROCEDURE_META[item.procedure].label.toLowerCase().includes(needle) ||
        item.theatre.toLowerCase().includes(needle)
      );
    })
    .sort((a, b) => `${a.dateKey}${a.time}`.localeCompare(`${b.dateKey}${b.time}`));

  const exportCsv = () => {
    const header = ["Case", "Patient", "Procedure", "Approach", "Theatre", "Date", "Time", "Pre-op", "Consent", "Theatre status", "Follow-up"];
    const rows = visible.map((item) => [
      item.id,
      item.patientName,
      PROCEDURE_META[item.procedure].label,
      PROCEDURE_META[item.procedure].approach,
      item.theatre,
      item.dateKey,
      item.time,
      item.stages.preOp,
      item.stages.consent,
      item.stages.theatre,
      item.followUpDateKey ?? "",
    ]);
    const csv = csvDocument(header, rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = csvFilename("procedure-registry", todayKey);
    anchor.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Registry exported",
      description: `${visible.length} cases exported as CSV.`,
      tone: "success",
    });
  };

  // One path for every stage change — row controls and undo both go through
  // here so the database PATCH and the audit row happen the same way.
  const moveStage = (caseId: string, stage: CaseStageKey, state: StageState) => {
    const item = cases.find((entry) => entry.id === caseId);
    if (!item) return;
    const from = item.stages[stage];
    if (from === state) return;
    setLastMove({ id: caseId, patient: item.patientName, stage, from, to: state });
    moveCaseStage(caseId, stage, state);
    toast({
      title: "Stage updated",
      description: `${item.patientName} · ${CASE_STAGE_META[stage].label} → ${STAGE_STATE_META[state].label}`,
      tone: state === "blocked" ? "warning" : "success",
    });
  };

  const undoStage = () => {
    if (!lastMove) return;
    moveCaseStage(lastMove.id, lastMove.stage, lastMove.from);
    toast({
      title: "Stage change undone",
      description: `${lastMove.patient} · ${CASE_STAGE_META[lastMove.stage].label} → ${STAGE_STATE_META[lastMove.from].label}`,
      tone: "info",
    });
    setLastMove(null);
  };

  if (status === "loading") return <ProceduresSkeleton />;

  if (status === "error") {
    return (
      <div className="space-y-5 dash-fade-in">
        <PageHeader
          eyebrow="Case registry"
          title="Procedures & endoscopy"
          description="Pre-op, consent, theatre and follow-up tracking for every scheduled case."
        />
        <Card className="p-5">
          <EmptyState
            variant="error"
            action={
              <Button onClick={reload}>
                <Stethoscope className="size-4" aria-hidden />
                Retry loading
              </Button>
            }
          />
        </Card>
      </div>
    );
  }

  const title =
    focus === "all" ? "Procedures & endoscopy" : `${PROCEDURE_FOCUS_META[focus].label} cases`;
  const description =
    focus === "all"
      ? "Surgical and endoscopy registry across CMC Private Hospital — pre-op assessment, consent, theatre status and post-op follow-up."
      : `${PROCEDURE_FOCUS_META[focus].blurb}. Track pre-op, consent, theatre and follow-up for each case.`;

  const stats = [
    { label: "Upcoming cases", value: upcoming.length, hint: "Next 14 days and beyond", icon: CalendarDays, tone: "bg-dash-primary-soft text-dash-primary-ink" },
    { label: "Pre-op outstanding", value: preOpOutstanding, hint: "Assessment not complete", icon: ClipboardCheck, tone: "bg-dash-amber-soft text-dash-amber-ink" },
    { label: "Consent outstanding", value: consentOutstanding, hint: "Before theatre", icon: ShieldCheck, tone: "bg-dash-rose-soft text-dash-rose-ink" },
    { label: "Follow-ups ≤ 14 days", value: followUps, hint: "Post-op reviews", icon: Timer, tone: "bg-dash-sky-soft text-dash-sky-ink" },
  ];

  return (
    <div className="space-y-5 dash-fade-in">
      <PageHeader
        eyebrow="Case registry"
        title={title}
        description={description}
        meta={
          <>
            <span className="dash-tabular rounded-full bg-dash-surface-3 px-2.5 py-1 text-[11px] font-semibold text-dash-ink-2">
              {inFocus.length} cases
            </span>
            <span className="text-[11px] text-dash-faint">CMC Private Hospital · Erbil</span>
          </>
        }
        actions={
          <>
            <Button variant="secondary" onClick={exportCsv}>
              <Download className="size-4" aria-hidden />
              Export registry
            </Button>
            <Link
              href="/procedures/endoscopy"
              className="inline-flex h-11 items-center gap-2 rounded-dash-control bg-dash-primary-strong px-4 text-[13.5px] font-semibold text-dash-on-primary transition-colors hover:bg-dash-primary-ink"
            >
              Endoscopy list
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </>
        }
      />

      {caseSyncError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-dash-rose/30 bg-dash-rose-soft px-4 py-3 text-[12.5px] text-dash-rose-ink"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p className="flex-1">{caseSyncError}</p>
          <button
            type="button"
            onClick={clearCaseSyncError}
            aria-label="Dismiss case sync warning"
            className="shrink-0 rounded-md p-1 hover:bg-dash-rose/15"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </div>
      ) : (
        <p className="flex items-center gap-1.5 text-[11.5px] text-dash-muted">
          {caseSyncMode === "server" ? (
            <>
              <Database className="size-3.5 text-dash-emerald" aria-hidden />
              Live registry — stage changes are saved to the clinic database.
            </>
          ) : (
            <>
              <CloudOff className="size-3.5 text-dash-faint" aria-hidden />
              Demo registry — stage changes are stored in this browser only.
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
            Moved <strong className="font-semibold">{lastMove.patient}</strong> —{" "}
            {CASE_STAGE_META[lastMove.stage].label} to {STAGE_STATE_META[lastMove.to].label}.
          </span>
          <button
            type="button"
            onClick={undoStage}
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
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="dash-card p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-medium text-dash-muted">{stat.label}</p>
                <span className={cx("flex size-7 items-center justify-center rounded-lg", stat.tone)}>
                  <Icon className="size-3.5" aria-hidden />
                </span>
              </div>
              <p className="dash-tabular mt-2 text-[24px] font-semibold leading-none tracking-[-0.02em] text-dash-ink">
                {stat.value}
              </p>
              <p className="mt-1 text-[10.5px] text-dash-faint">{stat.hint}</p>
            </div>
          );
        })}
      </div>

      <Card className="p-3">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="dash-scroll-x dash-no-scrollbar -mx-1 flex gap-1.5 px-1">
            <Link
              href="/procedures"
              aria-current={focus === "all" ? "page" : undefined}
              className={cx(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                focus === "all"
                  ? "border-dash-primary/40 bg-dash-primary-soft text-dash-primary-ink"
                  : "border-dash-line bg-dash-surface text-dash-muted hover:text-dash-ink",
              )}
            >
              All cases
              <span className="dash-tabular rounded-full bg-dash-surface px-1.5 text-[9.5px]">
                {cases.length}
              </span>
            </Link>
            {FOCUS_ORDER.map((key) => {
              const count = cases.filter(
                (item) => PROCEDURE_META[item.procedure].focus === key,
              ).length;
              const active = focus === key;
              return (
                <Link
                  key={key}
                  href={`/procedures/${key}`}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                    active
                      ? "border-dash-primary/40 bg-dash-primary-soft text-dash-primary-ink"
                      : "border-dash-line bg-dash-surface text-dash-muted hover:text-dash-ink",
                  )}
                >
                  {PROCEDURE_FOCUS_META[key].label}
                  <span className="dash-tabular rounded-full bg-dash-surface px-1.5 text-[9.5px]">
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-dash-faint"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search case, patient, theatre…"
                aria-label="Search cases"
                className="h-10 w-full rounded-dash-control border border-dash-line bg-dash-surface-2 pl-8 pr-8 text-[12px] text-dash-ink placeholder:text-dash-faint focus:border-dash-primary/50 focus:bg-dash-surface focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary sm:w-56"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded text-dash-faint hover:text-dash-ink"
                >
                  <X className="size-3" aria-hidden />
                </button>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => setOutstandingOnly((value) => !value)}
              aria-pressed={outstandingOnly}
              className={cx(
                "h-10 shrink-0 rounded-dash-control border px-3 text-[11.5px] font-semibold transition-colors",
                outstandingOnly
                  ? "border-dash-amber/40 bg-dash-amber-soft text-dash-amber-ink"
                  : "border-dash-line bg-dash-surface-2 text-dash-muted hover:text-dash-ink",
              )}
            >
              Outstanding only
            </button>
          </div>
        </div>
      </Card>

      {inFocus.length === 0 ? (
        <Card className="p-5">
          <EmptyState
            variant="first-run"
            title="No cases in this registry yet"
            description="Scheduled surgical and endoscopy cases will appear here once they are added to a theatre list."
          />
        </Card>
      ) : visible.length === 0 ? (
        <Card className="p-5">
          <EmptyState
            variant="filtered"
            title="No cases match these filters"
            description="Try a different search term or turn off “Outstanding only”."
            action={
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setQuery("");
                  setOutstandingOnly(false);
                }}
              >
                Clear filters
              </Button>
            }
          />
        </Card>
      ) : (
        <>
          <div className="dash-card hidden overflow-hidden md:block">
            <div className="dash-scroll-x">
              <table className="w-full min-w-[980px] text-left">
                <caption className="sr-only">Surgical and endoscopy case registry</caption>
                <thead>
                  <tr className="border-b border-dash-line bg-dash-surface-2 text-[10px] uppercase tracking-[0.08em] text-dash-muted">
                    <th scope="col" className="px-5 py-2.5 font-semibold">Case</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Patient</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Theatre &amp; slot</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Pre-op</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Consent</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Progress</th>
                    <th scope="col" className="px-5 py-2.5 text-right font-semibold">
                      <span className="sr-only">Expand</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dash-line">
                  {visible.map((item) => {
                    const procedure = PROCEDURE_META[item.procedure];
                    const theatre = THEATRE_STATE[item.stages.theatre];
                    const isOpen = expanded === item.id;
                    return (
                      <Fragment key={item.id}>
                        <tr className={cx("transition-colors hover:bg-dash-surface-2", isOpen && "bg-dash-surface-2")}>
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2">
                              <span
                                className="size-2 shrink-0 rounded-full"
                                style={{ backgroundColor: procedure.color }}
                                aria-hidden
                              />
                              <div className="min-w-0">
                                <p className="truncate text-[12.5px] font-semibold text-dash-ink">
                                  {procedure.short}
                                </p>
                                <p className="dash-tabular text-[10px] text-dash-faint">
                                  {item.id} · {procedure.approach}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <div className="flex items-center gap-2">
                              <Avatar name={item.patientName} size="sm" />
                              <div className="min-w-0">
                                <p className="truncate text-[12px] font-medium text-dash-ink">{item.patientName}</p>
                                <p className="text-[10px] text-dash-faint">{item.patientId}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <p className="text-[11.5px] font-medium text-dash-ink-2">{item.theatre}</p>
                            <p className="dash-tabular text-[10px] text-dash-muted">
                              {formatDateKey(item.dateKey, "short")} · {item.time}
                            </p>
                          </td>
                          <td className="px-3 py-3">
                            <StageBadge state={item.stages.preOp} />
                          </td>
                          <td className="px-3 py-3">
                            <StageBadge state={item.stages.consent} />
                          </td>
                          <td className="px-3 py-3">
                            <div className="flex items-center gap-1.5">
                              <div className="flex gap-0.5" aria-hidden>
                                {CASE_STAGE_ORDER.map((stage) => (
                                  <span
                                    key={stage}
                                    className={cx(
                                      "h-1.5 w-3 rounded-full",
                                      item.stages[stage] === "complete"
                                        ? "bg-dash-emerald"
                                        : item.stages[stage] === "in_progress"
                                          ? "bg-dash-sky"
                                          : item.stages[stage] === "blocked"
                                            ? "bg-dash-rose"
                                            : "bg-dash-line",
                                    )}
                                  />
                                ))}
                              </div>
                              <Badge tone={theatre.tone}>{theatre.label}</Badge>
                            </div>
                          </td>
                          <td className="px-5 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => setExpanded(isOpen ? null : item.id)}
                              aria-expanded={isOpen}
                              aria-label={`${isOpen ? "Collapse" : "Expand"} case ${item.id}`}
                              className="inline-flex size-7 items-center justify-center rounded-lg text-dash-muted transition-colors hover:bg-dash-surface-3 hover:text-dash-ink"
                            >
                              {isOpen ? (
                                <ChevronDown className="size-4" aria-hidden />
                              ) : (
                                <ChevronRight className="size-4" aria-hidden />
                              )}
                            </button>
                          </td>
                        </tr>
                        {isOpen ? (
                          <tr>
                            <td colSpan={7} className="bg-dash-surface-2 px-5 py-4">
                              <CaseDetail item={item} onMove={moveStage} />
                            </td>
                          </tr>
                        ) : null}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3 md:hidden">
            {visible.map((item) => {
              const procedure = PROCEDURE_META[item.procedure];
              const theatre = THEATRE_STATE[item.stages.theatre];
              const isOpen = expanded === item.id;
              return (
                <div key={item.id} className="dash-card p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: procedure.color }} aria-hidden />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-dash-ink">{procedure.short}</p>
                        <p className="dash-tabular text-[10px] text-dash-faint">
                          {item.id} · {procedure.approach}
                        </p>
                      </div>
                    </div>
                    <Badge tone={theatre.tone}>{theatre.label}</Badge>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <Avatar name={item.patientName} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-medium text-dash-ink">{item.patientName}</p>
                      <p className="text-[10px] text-dash-muted">
                        {item.theatre} · {formatDateKey(item.dateKey, "short")} {item.time}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <StageBadge state={item.stages.preOp} />
                    <StageBadge state={item.stages.consent} />
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() => setExpanded(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                  >
                    {isOpen ? "Hide case detail" : "Open case detail"}
                    <ChevronDown className={cx("size-3.5 transition-transform", isOpen && "rotate-180")} aria-hidden />
                  </Button>
                  {isOpen ? (
                    <div className="mt-3">
                      <CaseDetail item={item} onMove={moveStage} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </>
      )}

      <p className="flex items-start gap-2 px-1 text-[10.5px] leading-relaxed text-dash-faint">
        <ShieldCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        Synthetic registry for workflow demonstration. Clinical documents, imaging and lab results
        stay in the hospital record system — never in this dashboard.
      </p>
    </div>
  );
}

function CaseDetail({
  item,
  onMove,
}: {
  item: SurgicalCase;
  onMove: (caseId: string, stage: CaseStageKey, state: StageState) => void;
}) {
  return (
    <div className="rounded-xl border border-dash-line bg-dash-surface p-4">
      <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {CASE_STAGE_ORDER.map((stage) => (
          <div key={stage} className="rounded-xl border border-dash-line bg-dash-surface-2 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-dash-ink-2">
                {CASE_STAGE_META[stage].label}
              </p>
              <StageBadge state={item.stages[stage]} />
            </div>
            <p className="mt-1 text-[10.5px] leading-relaxed text-dash-muted">
              {CASE_STAGE_META[stage].description}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-1">
              {PREV_STAGE_STATE[item.stages[stage]] !== item.stages[stage] ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onMove(item.id, stage, PREV_STAGE_STATE[item.stages[stage]])}
                  aria-label={`Move ${item.patientName}'s ${CASE_STAGE_META[stage].label} back to ${STAGE_STATE_META[PREV_STAGE_STATE[item.stages[stage]]].label}`}
                >
                  Back
                </Button>
              ) : null}
              {NEXT_STAGE_STATE[item.stages[stage]] !== item.stages[stage] ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onMove(item.id, stage, NEXT_STAGE_STATE[item.stages[stage]])}
                  aria-label={`Move ${item.patientName}'s ${CASE_STAGE_META[stage].label} to ${STAGE_STATE_META[NEXT_STAGE_STATE[item.stages[stage]]].label}`}
                >
                  {STAGE_STATE_META[NEXT_STAGE_STATE[item.stages[stage]]].label}
                </Button>
              ) : null}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMove(item.id, stage, item.stages[stage] === "blocked" ? "pending" : "blocked")}
                aria-label={`${item.stages[stage] === "blocked" ? "Unblock" : "Block"} ${item.patientName}'s ${CASE_STAGE_META[stage].label}`}
              >
                {item.stages[stage] === "blocked" ? "Unblock" : "Block"}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-dash-line bg-dash-surface-2 p-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
            Clinical note
          </p>
          <p className="mt-1 text-[12px] leading-relaxed text-dash-ink-2">{item.notes}</p>
        </div>
        <dl className="grid grid-cols-2 gap-2 rounded-xl border border-dash-line bg-dash-surface-2 p-3 text-[11.5px]">
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-dash-muted">Anaesthetist</dt>
            <dd className="mt-0.5 font-medium text-dash-ink">{item.anaesthetist}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-dash-muted">Follow-up</dt>
            <dd className="dash-tabular mt-0.5 font-medium text-dash-ink">
              {item.followUpDateKey ? formatDateKey(item.followUpDateKey, "short") : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-dash-muted">Scheduled</dt>
            <dd className="dash-tabular mt-0.5 font-medium text-dash-ink">
              {formatDateKey(item.dateKey, "short")} · {item.time}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-dash-muted">Patient ID</dt>
            <dd className="dash-tabular mt-0.5 font-medium text-dash-ink">{item.patientId}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function ProceduresSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true">
      <PageHeaderSkeleton />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="dash-card p-4">
            <Skeleton className="h-2.5 w-24" />
            <Skeleton className="mt-3 h-6 w-10" />
            <Skeleton className="mt-2 h-2 w-28" />
          </div>
        ))}
      </div>
      <div className="dash-card p-3">
        <div className="flex flex-wrap gap-1.5">
          {Array.from({ length: 7 }, (_, index) => (
            <Skeleton key={index} className="h-7 w-24 rounded-full" />
          ))}
        </div>
      </div>
      <div className="dash-card overflow-hidden">
        <div className="space-y-0 divide-y divide-dash-line">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="flex items-center gap-4 px-5 py-4">
              <Skeleton className="size-2 rounded-full" />
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-28" />
              <Skeleton className="ml-auto h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading procedure registry…</span>
    </div>
  );
}
