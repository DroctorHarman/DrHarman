"use client";

import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";

import { clinic, whatsappUrl } from "@/lib/clinic";
import {
  DAY_LABELS,
  DAY_ORDER,
  getClinicStatus,
  parseTimeToMinutes,
} from "@/lib/dashboard/clinic-hours";
import { cx } from "@/lib/dashboard/cx";
import { formatCountdown, formatDateKey } from "@/lib/dashboard/format";

import { useClinic } from "../providers/ClinicProvider";
import { buttonClass } from "./Button";

export function ClinicStatusBanner({ className }: { className?: string }) {
  const { now, hours, settings } = useClinic();
  const status = getClinicStatus(now, hours);
  const isOpen = status.state === "open";

  const nextEntry =
    status.state === "closed" ? hours.find((entry) => entry.day === status.nextDay) : null;
  const nextCloseMinutes = parseTimeToMinutes(nextEntry?.close);
  const nextClose =
    nextCloseMinutes === null
      ? "19:30"
      : `${String(Math.floor(nextCloseMinutes / 60)).padStart(2, "0")}:${String(
          nextCloseMinutes % 60,
        ).padStart(2, "0")}`;

  const countdown = isOpen ? status.minutesRemaining : status.minutesUntil;
  const scheduleLine = isOpen
    ? `Open until ${status.closesAt} · Iraq time (GMT+3)`
    : `Next clinic ${DAY_LABELS[status.nextDay].long} ${formatDateKey(status.nextDateKey, "short")} · ${status.nextOpen}–${nextClose} · Iraq time (GMT+3)`;

  return (
    <section
      aria-label="Clinic status"
      className={cx("dash-card relative overflow-hidden", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-dash-primary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-dash-primary/70 via-dash-primary/20 to-transparent"
      />

      <div className="relative flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:justify-start lg:gap-6">
          <div className="flex items-start gap-3.5">
            <span
              className={cx(
                "relative mt-1.5 flex size-2.5 shrink-0 rounded-full",
                isOpen ? "bg-dash-emerald text-dash-emerald dash-live-dot" : "bg-dash-amber",
              )}
              aria-hidden
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-dash-ink">
                  {isOpen ? "Clinic is open now" : "Clinic is closed"}
                </h2>
                <span
                  className={cx(
                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide",
                    isOpen
                      ? "bg-dash-emerald-soft text-dash-emerald-ink"
                      : "bg-dash-amber-soft text-dash-amber-ink",
                  )}
                >
                  {isOpen ? "Open" : "Closed"}
                </span>
              </div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-dash-muted">{scheduleLine}</p>
              <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-dash-faint">
                <MapPin className="size-3" aria-hidden />
                {settings.hospital} · Koya Street, Erbil
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-dash-line bg-dash-surface-2 px-3.5 py-2.5 sm:min-w-[132px]">
            <Clock className="size-4 shrink-0 text-dash-primary" aria-hidden />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dash-muted">
                {isOpen ? "Closes in" : "Next clinic in"}
              </p>
              <p
                className="dash-tabular text-[15px] font-semibold leading-tight text-dash-ink"
                suppressHydrationWarning
              >
                {formatCountdown(countdown)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a href={`tel:${clinic.phoneHref}`} className={buttonClass({ variant: "secondary", size: "sm" })}>
            <Phone className="size-3.5" aria-hidden />
            Call clinic
          </a>
          <a
            href={whatsappUrl("Hello Dr. Harman's clinic, I would like to ask about an appointment.")}
            target="_blank"
            rel="noreferrer"
            className={buttonClass({ variant: "secondary", size: "sm" })}
          >
            <MessageCircle className="size-3.5" aria-hidden />
            WhatsApp
          </a>
          <a
            href={clinic.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonClass({ variant: "ghost", size: "sm" })}
          >
            <Navigation className="size-3.5" aria-hidden />
            Directions
          </a>
        </div>
      </div>

      <div className="relative border-t border-dash-line px-5 py-3">
        <ul className="flex flex-wrap items-center gap-1.5">
          {DAY_ORDER.map((day) => {
            const entry = hours.find((item) => item.day === day);
            const open = Boolean(entry?.open && entry?.close);
            const isToday = status.today.day === day;
            return (
              <li key={day}>
                <span
                  title={
                    open
                      ? `${DAY_LABELS[day].long} ${entry?.open}–${entry?.close}`
                      : `${DAY_LABELS[day].long} — closed`
                  }
                  className={cx(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
                    isToday
                      ? "border-dash-primary/40 bg-dash-primary-soft text-dash-primary-ink"
                      : "border-dash-line bg-dash-surface text-dash-muted",
                  )}
                >
                  <span
                    className={cx(
                      "size-1.5 rounded-full",
                      open ? "bg-dash-emerald" : "bg-dash-line-strong",
                    )}
                    aria-hidden
                  />
                  <span className="font-semibold">{DAY_LABELS[day].short}</span>
                  <span className="dash-tabular hidden sm:inline">
                    {open ? entry?.open : "Closed"}
                  </span>
                  {isToday ? <span className="sr-only">Today</span> : null}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
