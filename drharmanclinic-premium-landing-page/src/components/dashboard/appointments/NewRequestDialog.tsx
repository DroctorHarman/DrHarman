"use client";

import { CalendarDays } from "lucide-react";
import { useState } from "react";

import { getUpcomingClinicDays } from "@/lib/dashboard/clinic-hours";
import { cx } from "@/lib/dashboard/cx";
import { formatDateKey } from "@/lib/dashboard/format";
import { CONDITION_KEYS, CONDITION_META, type ConditionKey } from "@/lib/dashboard/types";

import { Button } from "../ui/Button";
import { Dialog } from "../ui/Overlay";
import { useClinic } from "../providers/ClinicProvider";
import { useToast } from "../providers/ToastProvider";

const INPUT =
  "h-11 w-full rounded-dash-control border border-dash-line bg-dash-surface px-3 text-[13px] text-dash-ink placeholder:text-dash-faint transition-colors focus:border-dash-primary/60 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary";
const LABEL = "mb-1.5 block text-[11.5px] font-semibold text-dash-ink-2";

const TIMES = Array.from({ length: 8 }, (_, index) => {
  const minutes = 16 * 60 + index * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
});

export function NewRequestDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { addRequest, now, hours } = useClinic();
  const { toast } = useToast();
  const days = getUpcomingClinicDays(now, hours, 5);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [condition, setCondition] = useState<ConditionKey>("gallbladder");
  const [dateKey, setDateKey] = useState(days[0]?.dateKey ?? "");
  const [time, setTime] = useState("16:30");
  const [note, setNote] = useState("");
  const [channel, setChannel] = useState<"Walk-in" | "Phone" | "WhatsApp">("Walk-in");
  const [error, setError] = useState<string | null>(null);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Enter the patient's name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setError("Enter a reachable phone number.");
      return;
    }
    if (!dateKey) {
      setError("Choose a preferred clinic day.");
      return;
    }

    addRequest({
      patientName: name,
      phone,
      condition,
      note: note || "No symptom note supplied.",
      preferredDateKey: dateKey,
      preferredTime: time,
      channel,
    });
    toast({
      title: "Request logged",
      description: `${name.trim()} added to the New column for ${formatDateKey(dateKey, "short")}.`,
      tone: "success",
    });
    setName("");
    setPhone("");
    setNote("");
    setCondition("gallbladder");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Log an appointment request"
      description="For walk-ins and phone calls. It enters the pipeline as New."
      footer={
        <div className="flex items-center justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="new-request-form">
            <CalendarDays className="size-4" aria-hidden />
            Add request
          </Button>
        </div>
      }
    >
      <form id="new-request-form" onSubmit={submit} className="space-y-4" noValidate>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={LABEL} htmlFor="nr-name">
              Patient name
            </label>
            <input
              id="nr-name"
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Aryan K."
              className={INPUT}
              autoComplete="off"
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="nr-phone">
              Phone / WhatsApp
            </label>
            <input
              id="nr-phone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+964 750 000 0000"
              inputMode="tel"
              className={INPUT}
              autoComplete="off"
            />
          </div>
        </div>

        <div>
          <label className={LABEL} htmlFor="nr-condition">
            Condition
          </label>
          <select
            id="nr-condition"
            value={condition}
            onChange={(event) => setCondition(event.target.value as ConditionKey)}
            className={INPUT}
          >
            {CONDITION_KEYS.map((key) => (
              <option key={key} value={key}>
                {CONDITION_META[key].label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={LABEL} htmlFor="nr-date">
              Preferred clinic day
            </label>
            <select
              id="nr-date"
              value={dateKey}
              onChange={(event) => setDateKey(event.target.value)}
              className={INPUT}
            >
              {days.map((day) => (
                <option key={day.dateKey} value={day.dateKey}>
                  {formatDateKey(day.dateKey, "full")}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={LABEL} htmlFor="nr-time">
              Preferred time
            </label>
            <select id="nr-time" value={time} onChange={(event) => setTime(event.target.value)} className={INPUT}>
              {TIMES.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={LABEL} htmlFor="nr-channel">
            Channel
          </label>
          <select
            id="nr-channel"
            value={channel}
            onChange={(event) => setChannel(event.target.value as typeof channel)}
            className={INPUT}
          >
            <option value="Walk-in">Walk-in</option>
            <option value="Phone">Phone</option>
            <option value="WhatsApp">WhatsApp</option>
          </select>
        </div>

        <div>
          <label className={LABEL} htmlFor="nr-note">
            Symptom note <span className="font-normal text-dash-faint">(optional)</span>
          </label>
          <textarea
            id="nr-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            placeholder="Brief reason for the visit — no lab results or full records."
            className={cx(INPUT, "h-auto min-h-[84px] resize-y py-2.5 leading-relaxed")}
          />
        </div>

        <p className="rounded-xl border border-dash-line bg-dash-surface-2 px-3 py-2 text-[11px] leading-relaxed text-dash-muted">
          Privacy: record only what is needed to triage and book. Do not paste lab results, imaging
          reports or full medical records into this form.
        </p>

        {error ? (
          <p role="alert" className="rounded-xl bg-dash-rose-soft px-3 py-2 text-[12px] font-medium text-dash-rose-ink">
            {error}
          </p>
        ) : null}
      </form>
    </Dialog>
  );
}
