"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Bell,
  BellOff,
  CalendarDays,
  CloudOff,
  Database,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  Search,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";

import { PatientDrawer } from "@/components/dashboard/patients/PatientDrawer";
import { Avatar } from "@/components/dashboard/ui/Avatar";
import { Badge, ConditionTag } from "@/components/dashboard/ui/Badge";
import { Button } from "@/components/dashboard/ui/Button";
import { Card } from "@/components/dashboard/ui/Card";
import { EmptyState } from "@/components/dashboard/ui/EmptyState";
import { PageHeader } from "@/components/dashboard/ui/PageHeader";
import {
  PageHeaderSkeleton,
  Skeleton,
  TableSkeleton,
} from "@/components/dashboard/ui/Skeleton";
import { useClinic } from "@/components/dashboard/providers/ClinicProvider";
import { useToast } from "@/components/dashboard/providers/ToastProvider";
import { getIraqNow } from "@/lib/dashboard/clinic-hours";
import { csvDocument, csvFilename } from "@/lib/dashboard/csv";
import { cx } from "@/lib/dashboard/cx";
import {
  daysBetweenKeys,
  formatDateKey,
  maskPatientId,
  maskPhone,
  relativeDayLabel,
} from "@/lib/dashboard/format";
import {
  BIOPSY_META,
  CONDITION_KEYS,
  CONDITION_META,
  ENDOSCOPY_META,
  type ConditionKey,
} from "@/lib/dashboard/types";

type FollowUpFilter = "all" | "due7" | "overdue" | "none";

export default function PatientsPage() {
  const {
    status,
    patients,
    now,
    reload,
    toggleReminder,
    patientSyncMode,
    patientSyncError,
    clearPatientSyncError,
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

  const [condition, setCondition] = useState<ConditionKey | "all">("all");
  const [followUp, setFollowUp] = useState<FollowUpFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [revealedPhones, setRevealedPhones] = useState<Set<string>>(new Set());

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const patientId = params.get("patient");
    // Deep links are read after mount so server HTML stays drawer-free.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (patientId) setSelectedId(patientId);
  }, []);

  const todayKey = getIraqNow(now).dateKey;
  const needle = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      patients
        .filter((patient) => {
          if (condition !== "all" && !patient.conditions.includes(condition)) return false;
          if (needle) {
            const haystack = `${patient.name} ${patient.id} ${patient.phone}`.toLowerCase();
            if (!haystack.includes(needle)) return false;
          }
          const diff = patient.followUpDateKey
            ? daysBetweenKeys(todayKey, patient.followUpDateKey)
            : null;
          if (followUp === "due7") return diff !== null && diff >= 0 && diff <= 7;
          if (followUp === "overdue") return diff !== null && diff < 0;
          if (followUp === "none") return patient.followUpDateKey === null;
          return true;
        })
        .sort((a, b) => (a.followUpDateKey ?? "9999").localeCompare(b.followUpDateKey ?? "9999")),
    [condition, followUp, needle, patients, todayKey],
  );

  const due = patients.filter((patient) => {
    if (!patient.followUpDateKey) return false;
    const diff = daysBetweenKeys(todayKey, patient.followUpDateKey);
    return diff >= 0 && diff <= 7;
  }).length;
  const overdue = patients.filter(
    (patient) =>
      patient.followUpDateKey && daysBetweenKeys(todayKey, patient.followUpDateKey) < 0,
  ).length;
  const endoscopyBooked = patients.filter(
    (patient) => patient.endoscopy === "ogd_booked" || patient.endoscopy === "colonoscopy_booked",
  ).length;
  const biopsyPending = patients.filter((patient) => patient.biopsy === "pending").length;

  const conditionCounts = useMemo(
    () =>
      new Map(
        CONDITION_KEYS.map((key) => [
          key,
          patients.filter((patient) => patient.conditions.includes(key)).length,
        ]),
      ),
    [patients],
  );

  const togglePhone = (id: string) => {
    setRevealedPhones((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const exportCsv = () => {
    const header = [
      "Patient ID",
      "Name",
      "Age",
      "Sex",
      "Phone",
      "Conditions",
      "Last visit",
      "Next follow-up",
      "Endoscopy",
      "Biopsy",
    ];
    const rows = filtered.map((patient) => [
      patient.id,
      patient.name,
      String(patient.age),
      patient.sex,
      patient.phone,
      patient.conditions.map((key) => CONDITION_META[key].label).join("; "),
      patient.lastVisitDateKey ?? "",
      patient.followUpDateKey ?? "",
      ENDOSCOPY_META[patient.endoscopy].label,
      BIOPSY_META[patient.biopsy].label,
    ]);
    const csv = csvDocument(header, rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = csvFilename("patient-directory", todayKey);
    anchor.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Directory exported",
      description: `${filtered.length} synthetic records. Store the file securely.`,
      tone: "success",
    });
  };

  if (status === "loading") return <PatientsSkeleton />;

  if (status === "error") {
    return (
      <div className="space-y-5 dash-fade-in">
        <PageHeader
          eyebrow="Follow-up"
          title="Patient directory"
          description="Contact details, condition tags and follow-up reminders."
        />
        <Card className="p-5">
          <EmptyState
            variant="error"
            action={
              <Button onClick={reload}>
                <Users className="size-4" aria-hidden />
                Retry loading
              </Button>
            }
          />
        </Card>
      </div>
    );
  }

  const filtersActive = condition !== "all" || followUp !== "all" || needle.length > 0;

  return (
    <div className="space-y-5 dash-fade-in">
      <PageHeader
        eyebrow="Follow-up"
        title="Patient directory"
        description="A privacy-safe view of who is booked, what they are being seen for, and who needs a follow-up call."
        meta={
          <>
            <span className="dash-tabular rounded-full bg-dash-surface-3 px-2.5 py-1 text-[11px] font-semibold text-dash-ink-2">
              {patients.length} patients
            </span>
            <span className="text-[11px] text-dash-faint">
              {patientSyncMode === "server" ? "Live directory" : "Anonymised demo records"}
            </span>
          </>
        }
        actions={
          <>
            <Button variant="secondary" onClick={exportCsv}>
              <Download className="size-4" aria-hidden />
              Export directory
            </Button>
            <Button onClick={() => setFollowUp("due7")}>
              <Bell className="size-4" aria-hidden />
              Follow-ups due
            </Button>
          </>
        }
      />

      <div className="flex items-start gap-3 rounded-dash-card border border-dash-amber/25 bg-dash-amber-soft px-4 py-3.5">
        <ShieldAlert className="mt-0.5 size-4 shrink-0 text-dash-amber-ink" aria-hidden />
        <div>
          <p className="text-[12.5px] font-semibold text-dash-amber-ink">Privacy-safe directory</p>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-dash-amber-ink/80">
            Patient IDs are masked and phone numbers are hidden by default. Do not store lab results,
            imaging reports or full medical records in chat, notes or this dashboard — clinical
            documents belong in the hospital record system.
          </p>
        </div>
      </div>

      {patientSyncError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-dash-rose/30 bg-dash-rose-soft px-4 py-3 text-[12.5px] text-dash-rose-ink"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p className="flex-1">{patientSyncError}</p>
          <button
            type="button"
            onClick={clearPatientSyncError}
            aria-label="Dismiss reminder sync warning"
            className="shrink-0 rounded-md p-1 hover:bg-dash-rose/15"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </div>
      ) : (
        <p className="flex items-center gap-1.5 text-[11.5px] text-dash-muted">
          {patientSyncMode === "server" ? (
            <>
              <Database className="size-3.5 text-dash-emerald" aria-hidden />
              Live directory — reminder changes are saved to the clinic database.
            </>
          ) : (
            <>
              <CloudOff className="size-3.5 text-dash-faint" aria-hidden />
              Demo directory — reminder changes are stored in this browser only.
            </>
          )}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Patients", value: patients.length, hint: "In the directory", icon: Users, tone: "bg-dash-primary-soft text-dash-primary-ink" },
          { label: "Due ≤ 7 days", value: due, hint: "Follow-ups this week", icon: CalendarDays, tone: "bg-dash-sky-soft text-dash-sky-ink" },
          { label: "Overdue", value: overdue, hint: "Past follow-up date", icon: Bell, tone: "bg-dash-rose-soft text-dash-rose-ink" },
          { label: "Biopsy pending", value: biopsyPending, hint: `${endoscopyBooked} endoscopy booked`, icon: ShieldAlert, tone: "bg-dash-amber-soft text-dash-amber-ink" },
        ].map((stat) => {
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
              placeholder="Search name, masked ID or phone…"
              aria-label="Search patients"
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
            <label htmlFor="followup-filter" className="sr-only">
              Filter by follow-up
            </label>
            <select
              id="followup-filter"
              value={followUp}
              onChange={(event) => setFollowUp(event.target.value as FollowUpFilter)}
              className="h-10 rounded-dash-control border border-dash-line bg-dash-surface-2 px-3 text-[12.5px] font-medium text-dash-ink-2 focus:border-dash-primary/50 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary"
            >
              <option value="all">All follow-ups</option>
              <option value="due7">Due within 7 days</option>
              <option value="overdue">Overdue</option>
              <option value="none">No follow-up set</option>
            </select>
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
              {patients.length}
            </span>
          </button>
          {CONDITION_KEYS.filter((key) => (conditionCounts.get(key) ?? 0) > 0).map((key) => {
            const active = condition === key;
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
                  {conditionCounts.get(key)}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {patients.length === 0 ? (
        <Card className="p-5">
          <EmptyState
            variant="first-run"
            title="No patients in the directory yet"
            description="Patients appear here after their first appointment request is confirmed."
          />
        </Card>
      ) : filtered.length === 0 ? (
        <Card className="p-5">
          <EmptyState
            variant="filtered"
            title="No patients match these filters"
            description="Try another condition, clear the follow-up filter, or search by name."
            action={
              filtersActive ? (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setCondition("all");
                    setFollowUp("all");
                    setQuery("");
                  }}
                >
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        </Card>
      ) : (
        <>
          <div className="dash-card hidden overflow-hidden md:block">
            <div className="dash-scroll-x">
              <table className="w-full min-w-[980px] text-left">
                <caption className="sr-only">Patient directory with masked identifiers</caption>
                <thead>
                  <tr className="border-b border-dash-line bg-dash-surface-2 text-[10px] uppercase tracking-[0.08em] text-dash-muted">
                    <th scope="col" className="px-5 py-2.5 font-semibold">Patient</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Conditions</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Phone</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Last visit</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Next follow-up</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Clinical status</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Reminder</th>
                    <th scope="col" className="px-5 py-2.5 text-right font-semibold">
                      <span className="sr-only">Open</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dash-line">
                  {filtered.map((patient) => {
                    const diff = patient.followUpDateKey
                      ? daysBetweenKeys(todayKey, patient.followUpDateKey)
                      : null;
                    const isOverdue = diff !== null && diff < 0;
                    const revealed = revealedPhones.has(patient.id);
                    const endoscopy = ENDOSCOPY_META[patient.endoscopy];
                    const biopsy = BIOPSY_META[patient.biopsy];
                    return (
                      <tr key={patient.id} className="transition-colors hover:bg-dash-surface-2">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <Avatar name={patient.name} size="md" />
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => setSelectedId(patient.id)}
                                className="block truncate text-[12.5px] font-semibold text-dash-ink hover:text-dash-primary-ink"
                              >
                                {patient.name}
                              </button>
                              <p className="dash-tabular text-[10px] text-dash-faint">
                                {maskPatientId(patient.id)} · {patient.age}y · {patient.sex}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex flex-wrap gap-1">
                            {patient.conditions.slice(0, 2).map((key) => (
                              <ConditionTag key={key} condition={key} />
                            ))}
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-1">
                            <span className="dash-tabular whitespace-nowrap text-[11.5px] text-dash-ink-2">
                              {revealed ? patient.phone : maskPhone(patient.phone)}
                            </span>
                            <button
                              type="button"
                              onClick={() => togglePhone(patient.id)}
                              aria-pressed={revealed}
                              aria-label={`${revealed ? "Hide" : "Reveal"} phone for ${patient.name}`}
                              className="flex size-6 items-center justify-center rounded-md text-dash-faint hover:bg-dash-surface-3 hover:text-dash-ink"
                            >
                              {revealed ? (
                                <EyeOff className="size-3" aria-hidden />
                              ) : (
                                <Eye className="size-3" aria-hidden />
                              )}
                            </button>
                          </div>
                        </td>
                        <td className="dash-tabular whitespace-nowrap px-3 py-3 text-[11.5px] text-dash-ink-2">
                          {patient.lastVisitDateKey ? formatDateKey(patient.lastVisitDateKey, "short") : "—"}
                        </td>
                        <td className="px-3 py-3">
                          <p className="dash-tabular text-[11.5px] font-medium text-dash-ink">
                            {patient.followUpDateKey ? formatDateKey(patient.followUpDateKey, "short") : "—"}
                          </p>
                          {patient.followUpDateKey ? (
                            <p
                              className={cx(
                                "text-[10px]",
                                isOverdue ? "font-semibold text-dash-rose-ink" : "text-dash-muted",
                              )}
                            >
                              {relativeDayLabel(patient.followUpDateKey, todayKey)}
                            </p>
                          ) : (
                            <p className="text-[10px] text-dash-faint">Not scheduled</p>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex flex-wrap gap-1">
                            <Badge tone={endoscopy.tone} dot>
                              {endoscopy.label}
                            </Badge>
                            <Badge tone={biopsy.tone} dot>
                              {biopsy.label}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <button
                            type="button"
                            onClick={() => {
                              toggleReminder(patient.id);
                              toast({
                                title: patient.reminderEnabled ? "Reminder muted" : "Reminder enabled",
                                description: `${patient.name} · follow-up reminder (demo only)`,
                                tone: patient.reminderEnabled ? "info" : "success",
                              });
                            }}
                            aria-pressed={patient.reminderEnabled}
                            aria-label={`${patient.reminderEnabled ? "Mute" : "Enable"} reminder for ${patient.name}`}
                            className={cx(
                              "flex size-8 items-center justify-center rounded-lg border transition-colors",
                              patient.reminderEnabled
                                ? "border-dash-primary/30 bg-dash-primary-soft text-dash-primary-ink"
                                : "border-dash-line bg-dash-surface text-dash-faint hover:text-dash-ink",
                            )}
                          >
                            {patient.reminderEnabled ? (
                              <Bell className="size-3.5" aria-hidden />
                            ) : (
                              <BellOff className="size-3.5" aria-hidden />
                            )}
                          </button>
                        </td>
                        <td className="px-5 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedId(patient.id)}
                            aria-label={`Open ${patient.name}`}
                            className="inline-flex size-7 items-center justify-center rounded-lg text-dash-muted transition-colors hover:bg-dash-surface-3 hover:text-dash-ink"
                          >
                            <ChevronRight className="size-3.5" aria-hidden />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-dash-line px-5 py-3 text-[11px] text-dash-muted">
              <span className="dash-tabular">{filtered.length} of {patients.length} patients</span>
              <span className="inline-flex items-center gap-1">
                <ShieldAlert className="size-3" aria-hidden />
                IDs and phone numbers masked by default
              </span>
            </div>
          </div>

          <div className="space-y-3 md:hidden">
            {filtered.map((patient) => {
              const diff = patient.followUpDateKey
                ? daysBetweenKeys(todayKey, patient.followUpDateKey)
                : null;
              const revealed = revealedPhones.has(patient.id);
              return (
                <div key={patient.id} className="dash-card p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Avatar name={patient.name} size="md" />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => setSelectedId(patient.id)}
                          className="block truncate text-[13px] font-semibold text-dash-ink"
                        >
                          {patient.name}
                        </button>
                        <p className="dash-tabular text-[10px] text-dash-faint">
                          {maskPatientId(patient.id)} · {patient.age}y · {patient.sex}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        toggleReminder(patient.id);
                        toast({
                          title: patient.reminderEnabled ? "Reminder muted" : "Reminder enabled",
                          description: `${patient.name} · follow-up reminder (demo only)`,
                          tone: patient.reminderEnabled ? "info" : "success",
                        });
                      }}
                      aria-pressed={patient.reminderEnabled}
                      aria-label={`${patient.reminderEnabled ? "Mute" : "Enable"} reminder for ${patient.name}`}
                      className={cx(
                        "flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        patient.reminderEnabled
                          ? "border-dash-primary/30 bg-dash-primary-soft text-dash-primary-ink"
                          : "border-dash-line bg-dash-surface text-dash-faint",
                      )}
                    >
                      {patient.reminderEnabled ? (
                        <Bell className="size-3.5" aria-hidden />
                      ) : (
                        <BellOff className="size-3.5" aria-hidden />
                      )}
                    </button>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1">
                    {patient.conditions.map((key) => (
                      <ConditionTag key={key} condition={key} />
                    ))}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-dash-line bg-dash-surface-2 px-2.5 py-2">
                    <span className="dash-tabular text-[11.5px] text-dash-ink-2">
                      {revealed ? patient.phone : maskPhone(patient.phone)}
                    </span>
                    <button
                      type="button"
                      onClick={() => togglePhone(patient.id)}
                      aria-label={`${revealed ? "Hide" : "Reveal"} phone for ${patient.name}`}
                      className="text-dash-faint hover:text-dash-ink"
                    >
                      {revealed ? <EyeOff className="size-3.5" aria-hidden /> : <Eye className="size-3.5" aria-hidden />}
                    </button>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <Badge tone={ENDOSCOPY_META[patient.endoscopy].tone} dot>
                      {ENDOSCOPY_META[patient.endoscopy].label}
                    </Badge>
                    <Badge tone={BIOPSY_META[patient.biopsy].tone} dot>
                      {BIOPSY_META[patient.biopsy].label}
                    </Badge>
                    {patient.followUpDateKey ? (
                      <span
                        className={cx(
                          "dash-tabular text-[10.5px]",
                          diff !== null && diff < 0
                            ? "font-semibold text-dash-rose-ink"
                            : "text-dash-muted",
                        )}
                      >
                        Follow-up {formatDateKey(patient.followUpDateKey, "short")}
                      </span>
                    ) : null}
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() => setSelectedId(patient.id)}
                  >
                    Open patient record
                    <ChevronRight className="size-3.5" aria-hidden />
                  </Button>
                </div>
              );
            })}
          </div>
        </>
      )}

      <PatientDrawer key={selectedId ?? "none"} patientId={selectedId} onClose={() => setSelectedId(null)} />
    </div>
  );
}

function PatientsSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true">
      <PageHeaderSkeleton />
      <Skeleton className="h-[76px] w-full rounded-dash-card" />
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
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Skeleton className="h-10 flex-1 rounded-dash-control" />
          <Skeleton className="h-10 w-40 rounded-dash-control" />
        </div>
        <div className="mt-2.5 flex gap-1.5">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-7 w-24 rounded-full" />
          ))}
        </div>
      </div>
      <TableSkeleton rows={7} cols={6} />
      <span className="sr-only">Loading patient directory…</span>
    </div>
  );
}
