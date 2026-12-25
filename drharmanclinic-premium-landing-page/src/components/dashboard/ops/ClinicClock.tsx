"use client";

import { Clock } from "lucide-react";
import { useEffect, useState } from "react";

import { formatIraqClock } from "@/lib/dashboard/clinic-hours";

/**
 * The clinic's wall clock, always in Erbil time.
 *
 * Renders a neutral placeholder on the server and on the first client pass, then
 * fills in after mount — so the markup matches and there is no hydration
 * mismatch between the server's clock and the browser's.
 */
export function ClinicClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // The first pass must stay neutral so server HTML matches hydration; the
    // clock is filled in immediately after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const clock = now ? formatIraqClock(now) : null;

  return (
    <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-dash-muted">
      <Clock className="size-3.5 text-dash-faint" aria-hidden />
      <span>Clinic time</span>
      {clock ? (
        <>
          <time className="dash-tabular font-semibold text-dash-ink-2" dateTime={clock.dateKey}>
            {clock.dateLabel} · {clock.time}
          </time>
          <span className="text-dash-faint">· {clock.zoneLabel}</span>
        </>
      ) : (
        <span className="dash-tabular text-dash-faint">—</span>
      )}
    </p>
  );
}
