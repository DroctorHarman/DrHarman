import type { ReactNode } from "react";

import { cx } from "@/lib/dashboard/cx";
import {
  CONDITION_META,
  REQUEST_STATUS_META,
  type ConditionKey,
  type RequestStatus,
  type ScheduleStatus,
  type StageState,
  type Tone,
} from "@/lib/dashboard/types";

import { toneBadge, toneDot } from "./tone";

export function Badge({
  tone = "slate",
  dot = false,
  className,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none",
        toneBadge[tone],
        className,
      )}
    >
      {dot ? <span className={cx("size-1.5 rounded-full", toneDot[tone])} aria-hidden /> : null}
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: RequestStatus }) {
  const meta = REQUEST_STATUS_META[status];
  return (
    <Badge tone={meta.tone} dot>
      {meta.label}
    </Badge>
  );
}

export function ConditionTag({
  condition,
  className,
}: {
  condition: ConditionKey;
  className?: string;
}) {
  const meta = CONDITION_META[condition];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-dash-surface-3 px-2.5 py-1 text-[11px] font-medium leading-none text-dash-ink-2",
        className,
      )}
      title={meta.label}
    >
      <span
        className="size-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: meta.color }}
        aria-hidden
      />
      {meta.short}
    </span>
  );
}

export function UrgencyTag({ urgency }: { urgency: "routine" | "soon" }) {
  if (urgency === "routine") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-dash-muted">
        Routine
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-dash-amber-soft px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-dash-amber-ink">
      Soon
    </span>
  );
}

const SCHEDULE_STATUS: Record<ScheduleStatus, { label: string; tone: Tone }> = {
  confirmed: { label: "Confirmed", tone: "emerald" },
  checked_in: { label: "Checked in", tone: "sky" },
  completed: { label: "Completed", tone: "slate" },
  pending: { label: "Pending", tone: "amber" },
};

export function ScheduleStatusBadge({ status }: { status: ScheduleStatus }) {
  const meta = SCHEDULE_STATUS[status];
  return (
    <Badge tone={meta.tone} dot>
      {meta.label}
    </Badge>
  );
}

const STAGE_STATE: Record<StageState, { label: string; tone: Tone }> = {
  pending: { label: "Pending", tone: "amber" },
  in_progress: { label: "In progress", tone: "sky" },
  complete: { label: "Complete", tone: "emerald" },
  blocked: { label: "Blocked", tone: "rose" },
};

export function StageBadge({ state }: { state: StageState }) {
  const meta = STAGE_STATE[state];
  return (
    <Badge tone={meta.tone} dot>
      {meta.label}
    </Badge>
  );
}
