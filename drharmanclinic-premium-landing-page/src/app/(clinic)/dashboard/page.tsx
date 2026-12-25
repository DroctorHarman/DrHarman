"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  BellOff,
  CalendarCheck,
  BellRing,
  CalendarDays,
  ClipboardList,
  MessageCircle,
  Plus,
  Scissors,
  Users,
} from "lucide-react";

import { AppointmentVolumeChart } from "@/components/dashboard/charts/AppointmentVolumeChart";
import { ChartCard } from "@/components/dashboard/charts/ChartCard";
import { EndoscopySplitChart } from "@/components/dashboard/charts/EndoscopySplitChart";
import { ProcedureMixChart } from "@/components/dashboard/charts/ProcedureMixChart";
import { NewRequestDialog } from "@/components/dashboard/appointments/NewRequestDialog";
import { Avatar } from "@/components/dashboard/ui/Avatar";
import {
  Badge,
  ConditionTag,
  ScheduleStatusBadge,
} from "@/components/dashboard/ui/Badge";
import { Button, ButtonLink } from "@/components/dashboard/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/dashboard/ui/Card";
import { ClinicStatusBanner } from "@/components/dashboard/ui/ClinicStatusBanner";
import { EmptyState } from "@/components/dashboard/ui/EmptyState";
import { RecentActivity } from "@/components/dashboard/ops/RecentActivity";
import { ReminderKpi } from "@/components/dashboard/ops/ReminderKpi";
import { KpiCard } from "@/components/dashboard/ui/KpiCard";
import { PageHeader } from "@/components/dashboard/ui/PageHeader";
import {
  ChartSkeleton,
  KpiGridSkeleton,
  PageHeaderSkeleton,
  TableSkeleton,
} from "@/components/dashboard/ui/Skeleton";
import { useClinic } from "@/components/dashboard/providers/ClinicProvider";
import { useToast } from "@/components/dashboard/providers/ToastProvider";
import { whatsappUrl } from "@/lib/clinic";
import {
  DAY_LABELS,
  addDaysToKey,
  dayKeyForDateKey,
  getFocusClinicDay,
  getIraqNow,
  getUpcomingClinicDays,
} from "@/lib/dashboard/clinic-hours";
import { cx } from "@/lib/dashboard/cx";
import {
  daysBetweenKeys,
  formatDateKey,
  relativeDayLabel,
} from "@/lib/dashboard/format";
import { createMockAnalytics } from "@/lib/dashboard/mock-data";
import {
  PENDING_STATUSES,
  PROCEDURE_META,
} from "@/lib/dashboard/types";

const TYPE_TONE = {
  Consultation: "sky",
  "Follow-up": "violet",
  Procedure: "indigo",
  Endoscopy: "sky",
} as const;

export default function DashboardPage() {
  const { status, requests, schedule, cases, patients, now, hours, reload, toggleReminder } =
    useClinic();
  const { toast } = useToast();
  const [newOpen, setNewOpen] = useState(false);
  const analytics = useMemo(() => createMockAnalytics(new Date()), []);

  const focus = getFocusClinicDay(now, hours);
  const upcoming = getUpcomingClinicDays(now, hours, 5);
  const [selectedDayOverride, setSelectedDayOverride] = useState<string | null>(null);
  const selectedDay = selectedDayOverride ?? focus.dateKey;

  const todayKey = getIraqNow(now).dateKey;
  const windowEnd = addDaysToKey(todayKey, 14);

  const focusAppointments = schedule.filter((item) => item.dateKey === focus.dateKey);
  const pending = requests.filter((request) => PENDING_STATUSES.includes(request.status));

  const upcomingCases = cases.filter(
    (item) => item.dateKey >= todayKey && item.dateKey <= windowEnd,
  );
  const surgical = upcomingCases.filter(
    (item) => PROCEDURE_META[item.procedure].focus !== "endoscopy",
  );
  const laparoscopic = surgical.filter(
    (item) => PROCEDURE_META[item.procedure].approach === "Laparoscopic",
  ).length;
  const openSurgery = surgical.length - laparoscopic;
  const endoscopy = upcomingCases.filter(
    (item) => PROCEDURE_META[item.procedure].focus === "endoscopy",
  );
  const ogd = endoscopy.filter((item) => item.procedure === "ogd").length;
  const colonoscopy = endoscopy.filter((item) => item.procedure === "colonoscopy").length;

  const followUps = patients
    .filter((patient) => {
      if (!patient.followUpDateKey) return false;
      const diff = daysBetweenKeys(todayKey, patient.followUpDateKey);
      return diff <= 7 && diff >= -30;
    })
    .sort((a, b) => (a.followUpDateKey ?? "").localeCompare(b.followUpDateKey ?? ""));
  const overdue = followUps.filter(
    (patient) => daysBetweenKeys(todayKey, patient.followUpDateKey ?? todayKey) < 0,
  );

  const selectedAppointments = schedule
    .filter((item) => item.dateKey === selectedDay)
    .sort((a, b) => a.time.localeCompare(b.time));

  const confirmedFocus = focusAppointments.filter(
    (item) => item.status === "confirmed" || item.status === "checked_in",
  ).length;

  if (status === "loading") return <DashboardSkeleton />;

  if (status === "error") {
    return (
      <div className="space-y-5 dash-fade-in">
        <PageHeader
          eyebrow="Operations"
          title="Clinic overview"
          description="Live clinic status, today's list and the week ahead."
        />
        <Card className="p-5">
          <EmptyState
            variant="error"
            action={
              <Button onClick={reload}>
                <Activity className="size-4" aria-hidden />
                Retry loading
              </Button>
            }
          />
        </Card>
      </div>
    );
  }

  const focusDay = dayKeyForDateKey(focus.dateKey);
  const quickActions = [
    {
      key: "new",
      label: "New request",
      hint: "Walk-in or phone",
      icon: Plus,
      tone: "bg-dash-primary-soft text-dash-primary-ink",
      onClick: () => setNewOpen(true),
    },
    {
      key: "pipeline",
      label: "Review pipeline",
      hint: `${pending.length} awaiting action`,
      icon: ClipboardList,
      tone: "bg-dash-amber-soft text-dash-amber-ink",
      href: "/appointments",
    },
    {
      key: "theatre",
      label: "Theatre list",
      hint: `${surgical.length} surgical cases`,
      icon: Scissors,
      tone: "bg-dash-indigo-soft text-dash-indigo-ink",
      href: "/procedures",
    },
    {
      key: "ops",
      label: "Operations health",
      hint: "Queue & overdue work",
      icon: BellRing,
      tone: "bg-dash-sky-soft text-dash-sky-ink",
      href: "/ops",
    },
    {
      key: "staff",
      label: "Staff & access",
      hint: "Accounts & audit",
      icon: Users,
      tone: "bg-dash-violet-soft text-dash-violet-ink",
      href: "/settings",
    },
    {
      key: "whatsapp",
      label: "WhatsApp clinic",
      hint: "Patient questions",
      icon: MessageCircle,
      tone: "bg-dash-emerald-soft text-dash-emerald-ink",
      href: whatsappUrl("Hello Dr. Harman's clinic, I have a question about an appointment."),
      external: true,
    },
  ];

  return (
    <div className="space-y-5 dash-fade-in">
      <PageHeader
        eyebrow="Operations"
        title="Clinic overview"
        description="Live clinic status, the next session's list, theatre commitments and the follow-ups that need a call."
        meta={
          <>
            <Badge tone="emerald" dot>
              Iraq time · GMT+3
            </Badge>
            <Badge tone="slate">Synthetic demo data</Badge>
            <span className="dash-tabular text-[11px] text-dash-faint" suppressHydrationWarning>
              {formatDateKey(todayKey, "full")}
            </span>
          </>
        }
        actions={
          <>
            <Button onClick={() => setNewOpen(true)}>
              <Plus className="size-4" aria-hidden />
              New request
            </Button>
            <ButtonLink href="/appointments" variant="secondary">
              Review pipeline
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </>
        }
      />

      <ClinicStatusBanner />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <KpiCard
          label={focus.isToday ? "Appointments today" : "Appointments · next clinic"}
          value={focusAppointments.length}
          caption={`${DAY_LABELS[focusDay].short} ${formatDateKey(focus.dateKey, "short")} · ${confirmedFocus} confirmed`}
          icon={CalendarDays}
          tone="primary"
          href="/appointments"
          delta={{ value: "+12%", direction: "up" }}
          spark={[6, 9, 8, 11, 10, 13, 14]}
        />
        <KpiCard
          label="Pending confirmations"
          value={pending.length}
          caption="New, reviewed or awaiting callback"
          icon={ClipboardList}
          tone="amber"
          href="/appointments"
          delta={{ value: "3 new", direction: "up", good: false }}
          spark={[2, 3, 3, 5, 4, 6, 5]}
        />
        <KpiCard
          label="Scheduled procedures"
          value={surgical.length}
          caption={`${laparoscopic} laparoscopic · ${openSurgery} open`}
          icon={Scissors}
          tone="indigo"
          href="/procedures"
          spark={[3, 4, 4, 6, 5, 7, 8]}
        />
        <KpiCard
          label="Endoscopy sessions"
          value={endoscopy.length}
          caption={`${ogd} OGD · ${colonoscopy} colonoscopy`}
          icon={Activity}
          tone="sky"
          href="/procedures/endoscopy"
          spark={[2, 3, 2, 4, 3, 5, 4]}
        />
        <KpiCard
          label="Follow-ups due"
          value={followUps.length}
          caption={overdue.length > 0 ? `${overdue.length} overdue · next 7 days` : "Next 7 days"}
          icon={Users}
          tone={overdue.length > 0 ? "rose" : "emerald"}
          href="/patients"
          spark={[5, 4, 6, 5, 7, 6, 8]}
        />
        <ReminderKpi />
      </div>

      <Card className="p-2">
        <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            const inner = (
              <>
                <span
                  className={cx(
                    "flex size-9 shrink-0 items-center justify-center rounded-xl",
                    action.tone,
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12.5px] font-semibold text-dash-ink">
                    {action.label}
                  </span>
                  <span className="block truncate text-[10.5px] text-dash-muted">{action.hint}</span>
                </span>
              </>
            );
            const className =
              "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-dash-surface-2";
            if (action.href) {
              return action.external ? (
                <a
                  key={action.key}
                  href={action.href}
                  target="_blank"
                  rel="noreferrer"
                  className={className}
                >
                  {inner}
                </a>
              ) : (
                <Link key={action.key} href={action.href} className={className}>
                  {inner}
                </Link>
              );
            }
            return (
              <button key={action.key} type="button" onClick={action.onClick} className={className}>
                {inner}
              </button>
            );
          })}
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard
          className="xl:col-span-2"
          title="Appointment volume"
          subtitle="Weekly requests vs confirmed slots · last 8 weeks"
          icon={CalendarCheck}
          tone="primary"
          action={
            <Badge tone="slate" className="dash-tabular">
              +18% vs prior period
            </Badge>
          }
          srTable={{
            caption: "Weekly appointment requests and confirmed slots",
            columns: ["Week of", "Requests", "Confirmed"],
            rows: analytics.weeklyVolume.map((point) => [point.label, point.requests, point.confirmed]),
          }}
          footer={
            <>
              <span className="text-[11px] text-dash-muted">All channels · website, WhatsApp, phone</span>
              <Link
                href="/conditions"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-dash-primary-ink hover:underline"
              >
                Full analytics
                <ArrowRight className="size-3" aria-hidden />
              </Link>
            </>
          }
        >
          <AppointmentVolumeChart data={analytics.weeklyVolume} />
        </ChartCard>

        <ChartCard
          title="Procedure mix"
          subtitle="Scheduled surgical cases · last 8 weeks"
          icon={Scissors}
          tone="indigo"
          srTable={{
            caption: "Procedure mix by surgical category",
            columns: ["Procedure", "Cases"],
            rows: analytics.procedureMix.map((slice) => [slice.label, slice.value]),
          }}
        >
          <ProcedureMixChart data={analytics.procedureMix} />
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Clinic schedule"
            subtitle={`${formatDateKey(selectedDay, "full")} · ${selectedAppointments.length} booked`}
            icon={CalendarDays}
            tone="primary"
            action={
              <Link
                href="/appointments"
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-dash-primary-ink hover:underline"
              >
                Requests
                <ArrowRight className="size-3" aria-hidden />
              </Link>
            }
          />
          <div className="px-5 pb-3">
            <div className="dash-scroll-x dash-no-scrollbar -mx-1 flex gap-1.5 px-1 pb-1">
              {upcoming.map((day) => {
                const count = schedule.filter((item) => item.dateKey === day.dateKey).length;
                const active = day.dateKey === selectedDay;
                return (
                  <button
                    key={day.dateKey}
                    type="button"
                    onClick={() => setSelectedDayOverride(day.dateKey)}
                    aria-pressed={active}
                    className={cx(
                      "flex min-w-[86px] shrink-0 flex-col items-start gap-0.5 rounded-xl border px-3 py-2 text-left transition-colors",
                      active
                        ? "border-dash-primary/40 bg-dash-primary-soft"
                        : "border-dash-line bg-dash-surface hover:border-dash-line-strong hover:bg-dash-surface-2",
                    )}
                  >
                    <span
                      className={cx(
                        "text-[9.5px] font-semibold uppercase tracking-[0.1em]",
                        active ? "text-dash-primary-ink" : "text-dash-muted",
                      )}
                    >
                      {DAY_LABELS[day.day].short}
                      {day.dateKey === todayKey ? " · Today" : ""}
                    </span>
                    <span
                      className={cx(
                        "dash-tabular text-[12.5px] font-semibold",
                        active ? "text-dash-primary-ink" : "text-dash-ink",
                      )}
                    >
                      {formatDateKey(day.dateKey, "short")}
                    </span>
                    <span className="dash-tabular text-[10px] text-dash-muted">{count} booked</span>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedAppointments.length === 0 ? (
            <div className="px-5 pb-5">
              <EmptyState
                variant="first-run"
                compact
                title={`No appointments on ${formatDateKey(selectedDay, "short")}`}
                description="Clinic is closed on Thursdays and Fridays. Pick another session or log a walk-in request."
                action={
                  <Button size="sm" onClick={() => setNewOpen(true)}>
                    <Plus className="size-3.5" aria-hidden />
                    Add walk-in request
                  </Button>
                }
              />
            </div>
          ) : (
            <div className="dash-scroll-x">
              <table className="w-full min-w-[620px] text-left">
                <caption className="sr-only">
                  Appointments for {formatDateKey(selectedDay, "full")}
                </caption>
                <thead>
                  <tr className="border-y border-dash-line bg-dash-surface-2 text-[10px] uppercase tracking-[0.08em] text-dash-muted">
                    <th scope="col" className="px-5 py-2.5 font-semibold">Time</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Patient</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Type</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Condition</th>
                    <th scope="col" className="px-5 py-2.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dash-line">
                  {selectedAppointments.map((appointment) => (
                    <tr key={appointment.id} className="transition-colors hover:bg-dash-surface-2">
                      <td className="dash-tabular whitespace-nowrap px-5 py-3 text-[12.5px] font-semibold text-dash-ink">
                        {appointment.time}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2">
                          <Avatar name={appointment.patientName} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate text-[12.5px] font-medium text-dash-ink">
                              {appointment.patientName}
                            </p>
                            <p className="text-[10px] text-dash-faint">{appointment.patientId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <Badge tone={TYPE_TONE[appointment.type]}>{appointment.type}</Badge>
                      </td>
                      <td className="px-3 py-3">
                        <ConditionTag condition={appointment.condition} />
                      </td>
                      <td className="px-5 py-3">
                        <ScheduleStatusBadge status={appointment.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <CardBody className="flex flex-wrap items-center justify-between gap-2 border-t border-dash-line pt-3">
            <p className="text-[11px] text-dash-muted">
              Session 16:00–19:30 · 15-minute slots · {DAY_LABELS[focusDay].long} list
            </p>
            <Link
              href="/patients"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-dash-primary-ink hover:underline"
            >
              Patient directory
              <ArrowRight className="size-3" aria-hidden />
            </Link>
          </CardBody>
        </Card>

        <div className="space-y-4">
          <ChartCard
            title="Endoscopy split"
            subtitle="OGD vs colonoscopy · last 8 weeks"
            icon={Activity}
            tone="sky"
            srTable={{
              caption: "Endoscopy sessions by type",
              columns: ["Type", "Sessions"],
              rows: [
                ["OGD", analytics.endoscopy.ogd],
                ["Colonoscopy", analytics.endoscopy.colonoscopy],
              ],
            }}
          >
            <EndoscopySplitChart ogd={analytics.endoscopy.ogd} colonoscopy={analytics.endoscopy.colonoscopy} />
          </ChartCard>

          <Card>
            <CardHeader
              title="Follow-ups due"
              subtitle={`${followUps.length} patients · ${overdue.length} overdue`}
              icon={Users}
              tone={overdue.length > 0 ? "rose" : "emerald"}
              action={
                <Link
                  href="/patients"
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-dash-primary-ink hover:underline"
                >
                  All
                  <ArrowRight className="size-3" aria-hidden />
                </Link>
              }
            />
            <CardBody>
              {followUps.length === 0 ? (
                <EmptyState
                  variant="complete"
                  compact
                  title="No follow-ups due"
                  description="Nothing needs a reminder in the next 7 days."
                />
              ) : (
                <ul className="space-y-2">
                  {followUps.slice(0, 5).map((patient) => {
                    const followUpKey = patient.followUpDateKey ?? todayKey;
                    const isOverdue = daysBetweenKeys(todayKey, followUpKey) < 0;
                    return (
                      <li
                        key={patient.id}
                        className="flex items-center gap-2.5 rounded-xl border border-dash-line bg-dash-surface-2 p-2.5"
                      >
                        <Avatar name={patient.name} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-medium text-dash-ink">{patient.name}</p>
                          <p className="text-[10.5px] text-dash-muted">
                            {formatDateKey(followUpKey, "short")} · {relativeDayLabel(followUpKey, todayKey)}
                          </p>
                        </div>
                        {isOverdue ? <Badge tone="rose">Overdue</Badge> : null}
                        <button
                          type="button"
                          onClick={() => {
                            toggleReminder(patient.id);
                            toast({
                              title: patient.reminderEnabled ? "Reminder muted" : "Reminder enabled",
                              description: `${patient.name} · follow-up ${formatDateKey(followUpKey, "short")}`,
                              tone: patient.reminderEnabled ? "info" : "success",
                            });
                          }}
                          aria-pressed={patient.reminderEnabled}
                          aria-label={`${patient.reminderEnabled ? "Mute" : "Enable"} follow-up reminder for ${patient.name}`}
                          className={cx(
                            "flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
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
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* What changed since the reader last looked — the full trail is in Settings. */}
      <RecentActivity />

      <NewRequestDialog open={newOpen} onClose={() => setNewOpen(false)} />
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true">
      <PageHeaderSkeleton />
      <div className="dash-card dash-shimmer h-[150px] rounded-dash-card" aria-hidden />
      <KpiGridSkeleton />
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartSkeleton height={236} />
        </div>
        <ChartSkeleton height={236} />
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <TableSkeleton rows={7} cols={5} />
        </div>
        <div className="space-y-4">
          <ChartSkeleton height={220} />
          <ChartSkeleton height={190} />
        </div>
      </div>
      <span className="sr-only">Loading clinic overview…</span>
    </div>
  );
}
