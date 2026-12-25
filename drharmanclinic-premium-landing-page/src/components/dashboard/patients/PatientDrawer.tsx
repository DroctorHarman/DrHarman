"use client";

import {
  Bell,
  BellOff,
  CalendarDays,
  Eye,
  EyeOff,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Avatar } from "../ui/Avatar";
import { Badge, ConditionTag } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Drawer } from "../ui/Overlay";
import { useClinic } from "../providers/ClinicProvider";
import { useToast } from "../providers/ToastProvider";
import { getIraqNow } from "@/lib/dashboard/clinic-hours";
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
  CONDITION_META,
  ENDOSCOPY_META,
  REQUEST_STATUS_META,
  type ScheduleStatus,
  type Tone,
} from "@/lib/dashboard/types";

const SCHEDULE_META: Record<ScheduleStatus, { label: string; tone: Tone }> = {
  confirmed: { label: "Confirmed", tone: "emerald" },
  checked_in: { label: "Checked in", tone: "sky" },
  completed: { label: "Completed", tone: "slate" },
  pending: { label: "Pending", tone: "amber" },
};

export function PatientDrawer({
  patientId,
  onClose,
}: {
  patientId: string | null;
  onClose: () => void;
}) {
  const { patients, requests, schedule, now, toggleReminder } = useClinic();
  const { toast } = useToast();
  const [revealPhone, setRevealPhone] = useState(false);
  const [revealId, setRevealId] = useState(false);

  const patient = patients.find((item) => item.id === patientId) ?? null;

  const history = useMemo(() => {
    if (!patient) return [];
    const fromRequests = requests
      .filter((request) => request.patientId === patient.id)
      .map((request) => ({
        dateKey: request.preferredDateKey,
        time: request.preferredTime,
        label: `Request · ${CONDITION_META[request.condition].short}`,
        status: REQUEST_STATUS_META[request.status].label,
        tone: REQUEST_STATUS_META[request.status].tone,
      }));
    const fromSchedule = schedule
      .filter((appointment) => appointment.patientId === patient.id)
      .map((appointment) => ({
        dateKey: appointment.dateKey,
        time: appointment.time,
        label: `${appointment.type} · ${CONDITION_META[appointment.condition].short}`,
        status: SCHEDULE_META[appointment.status].label,
        tone: SCHEDULE_META[appointment.status].tone,
      }));
    return [...fromRequests, ...fromSchedule]
      .sort((a, b) => `${b.dateKey}${b.time}`.localeCompare(`${a.dateKey}${a.time}`))
      .slice(0, 6);
  }, [patient, requests, schedule]);

  if (!patient) return null;

  const todayKey = getIraqNow(now).dateKey;
  const followUpDiff = patient.followUpDateKey
    ? daysBetweenKeys(todayKey, patient.followUpDateKey)
    : null;
  const phoneDigits = patient.phone.replace(/\D/g, "");
  const endoscopy = ENDOSCOPY_META[patient.endoscopy];
  const biopsy = BIOPSY_META[patient.biopsy];

  return (
    <Drawer
      open={Boolean(patient)}
      onClose={onClose}
      title={patient.name}
      description={`${revealId ? patient.id : maskPatientId(patient.id)} · ${patient.age} years · ${patient.sex === "F" ? "Female" : "Male"}`}
      footer={
        <div className="flex items-center justify-between gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              toggleReminder(patient.id);
              toast({
                title: patient.reminderEnabled ? "Reminder muted" : "Reminder enabled",
                description: `${patient.name} · follow-up reminder`,
                tone: patient.reminderEnabled ? "info" : "success",
              });
            }}
          >
            {patient.reminderEnabled ? (
              <BellOff className="size-3.5" aria-hidden />
            ) : (
              <Bell className="size-3.5" aria-hidden />
            )}
            {patient.reminderEnabled ? "Mute reminder" : "Enable reminder"}
          </Button>
          <Button size="sm" variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3">
          <Avatar name={patient.name} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {patient.conditions.map((condition) => (
                <ConditionTag key={condition} condition={condition} />
              ))}
            </div>
            <p className="mt-1.5 text-[11.5px] text-dash-muted">
              Last visit {patient.lastVisitDateKey ? formatDateKey(patient.lastVisitDateKey, "medium") : "—"}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-dash-line bg-dash-surface-2 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dash-muted">
                Phone / WhatsApp
              </p>
              <p className="dash-tabular mt-0.5 truncate text-[13px] font-semibold text-dash-ink">
                {revealPhone ? patient.phone : maskPhone(patient.phone)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRevealPhone((value) => !value)}
              aria-pressed={revealPhone}
              aria-label={revealPhone ? "Hide phone number" : "Reveal phone number"}
              className="flex size-8 items-center justify-center rounded-lg border border-dash-line bg-dash-surface text-dash-muted transition-colors hover:text-dash-ink"
            >
              {revealPhone ? <EyeOff className="size-3.5" aria-hidden /> : <Eye className="size-3.5" aria-hidden />}
            </button>
          </div>
          <div className="mt-2.5 flex gap-2">
            <a
              href={`tel:${phoneDigits}`}
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-dash-primary-strong text-[12px] font-semibold text-dash-on-primary transition-colors hover:bg-dash-primary-ink"
            >
              <Phone className="size-3.5" aria-hidden />
              Call
            </a>
            <a
              href={`https://wa.me/${phoneDigits}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-dash-line bg-dash-surface text-[12px] font-semibold text-dash-ink-2 transition-colors hover:bg-dash-surface-3"
            >
              <MessageCircle className="size-3.5" aria-hidden />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-dash-line p-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
              Next follow-up
            </p>
            <p className="dash-tabular mt-1 text-[12.5px] font-semibold text-dash-ink">
              {patient.followUpDateKey ? formatDateKey(patient.followUpDateKey, "short") : "—"}
            </p>
            {followUpDiff !== null ? (
              <p
                className={cx(
                  "mt-0.5 text-[10.5px]",
                  followUpDiff < 0 ? "font-semibold text-dash-rose-ink" : "text-dash-muted",
                )}
              >
                {relativeDayLabel(patient.followUpDateKey ?? todayKey, todayKey)}
              </p>
            ) : null}
          </div>
          <div className="rounded-xl border border-dash-line p-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
              Patient ID
            </p>
            <button
              type="button"
              onClick={() => setRevealId((value) => !value)}
              className="dash-tabular mt-1 flex items-center gap-1 text-[12.5px] font-semibold text-dash-ink"
              aria-label={revealId ? "Mask patient ID" : "Reveal patient ID"}
            >
              {revealId ? patient.id : maskPatientId(patient.id)}
              {revealId ? <EyeOff className="size-3" aria-hidden /> : <Eye className="size-3" aria-hidden />}
            </button>
            <p className="mt-0.5 text-[10px] text-dash-faint">Masked by default</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-dash-line p-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
              Endoscopy
            </p>
            <div className="mt-1.5">
              <Badge tone={endoscopy.tone} dot>
                {endoscopy.label}
              </Badge>
            </div>
          </div>
          <div className="rounded-xl border border-dash-line p-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
              Biopsy
            </p>
            <div className="mt-1.5">
              <Badge tone={biopsy.tone} dot>
                {biopsy.label}
              </Badge>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dash-muted">
              Appointment history
            </p>
            <span className="dash-tabular text-[10px] text-dash-faint">{history.length} shown</span>
          </div>
          {history.length === 0 ? (
            <p className="mt-2 rounded-xl border border-dashed border-dash-line px-3 py-4 text-center text-[11.5px] text-dash-muted">
              No appointments recorded for this patient yet.
            </p>
          ) : (
            <ol className="mt-2 space-y-2">
              {history.map((event, index) => (
                <li
                  key={`${event.dateKey}-${event.time}-${index}`}
                  className="flex items-center gap-2.5 rounded-xl border border-dash-line bg-dash-surface-2 p-2.5"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-dash-surface text-dash-muted">
                    <CalendarDays className="size-3.5" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] font-medium text-dash-ink">{event.label}</p>
                    <p className="dash-tabular text-[10px] text-dash-muted">
                      {formatDateKey(event.dateKey, "short")} · {event.time}
                    </p>
                  </div>
                  <Badge tone={event.tone}>{event.status}</Badge>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="rounded-xl border border-dash-amber/25 bg-dash-amber-soft px-3 py-2.5">
          <p className="flex items-start gap-2 text-[10.5px] leading-relaxed text-dash-amber-ink">
            <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            <span>
              <strong className="font-semibold">Privacy:</strong> IDs and phone numbers are masked by
              default. Do not store lab results, imaging reports or full medical records in chat,
              notes or this dashboard. Results are reviewed in clinic, not recorded here.
            </span>
          </p>
        </div>

        <p className="flex items-start gap-2 text-[10px] leading-relaxed text-dash-faint">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          Reminder actions are simulated in this demo and do not send real messages.
        </p>
      </div>
    </Drawer>
  );
}
