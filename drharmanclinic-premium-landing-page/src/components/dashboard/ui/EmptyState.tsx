import { CalendarPlus, CheckCheck, CloudOff, SearchX, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cx } from "@/lib/dashboard/cx";
import type { Tone } from "@/lib/dashboard/types";

import { toneIcon } from "./tone";

export type EmptyStateVariant = "first-run" | "filtered" | "error" | "complete";

type VariantConfig = {
  icon: LucideIcon;
  tone: Tone;
  title: string;
  description: string;
};

const VARIANTS: Record<EmptyStateVariant, VariantConfig> = {
  "first-run": {
    icon: CalendarPlus,
    tone: "primary",
    title: "No appointments yet",
    description:
      "Share your booking link or add a walk-in request. New website and WhatsApp requests will appear here automatically.",
  },
  filtered: {
    icon: SearchX,
    tone: "sky",
    title: "No requests match this condition",
    description:
      "Try another condition, clear the filters, or search by patient name or reference.",
  },
  error: {
    icon: CloudOff,
    tone: "rose",
    title: "Could not load schedule",
    description:
      "The clinic service did not respond. Nothing was lost — retry, or check the Telegram alerts for new requests.",
  },
  complete: {
    icon: CheckCheck,
    tone: "emerald",
    title: "All pending requests confirmed for today",
    description:
      "Nothing is waiting on a callback. New requests will appear in the pipeline as soon as they arrive.",
  },
};

export function EmptyState({
  variant,
  title,
  description,
  action,
  secondaryAction,
  className,
  compact = false,
}: {
  variant: EmptyStateVariant;
  title?: string;
  description?: string;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  const config = VARIANTS[variant];
  const Icon = config.icon;

  return (
    <div
      className={cx(
        "flex flex-col items-center justify-center rounded-dash-card border border-dashed border-dash-line-strong bg-dash-surface-2 text-center",
        compact ? "gap-2.5 px-5 py-8" : "gap-3 px-6 py-12",
        className,
      )}
    >
      <span
        className={cx(
          "flex items-center justify-center rounded-2xl",
          compact ? "size-10" : "size-12",
          toneIcon[config.tone],
        )}
      >
        <Icon className={compact ? "size-[18px]" : "size-5"} aria-hidden />
      </span>
      <div className="max-w-sm space-y-1">
        <h3 className={cx("font-semibold text-dash-ink", compact ? "text-[13.5px]" : "text-[15px]")}>
          {title ?? config.title}
        </h3>
        <p className={cx("leading-relaxed text-dash-muted", compact ? "text-[12px]" : "text-[12.5px]")}>
          {description ?? config.description}
        </p>
      </div>
      {action || secondaryAction ? (
        <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}
