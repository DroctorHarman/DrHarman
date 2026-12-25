import type { ComponentType, ReactNode } from "react";

import { cx } from "@/lib/dashboard/cx";
import type { Tone } from "@/lib/dashboard/types";

import { toneIcon } from "./tone";

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cx("dash-card", className)}>{children}</section>;
}

export function CardHeader({
  title,
  subtitle,
  icon: Icon,
  tone = "primary",
  action,
  className,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  tone?: Tone;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("flex items-start justify-between gap-3 p-5", className)}>
      <div className="flex min-w-0 items-start gap-3">
        {Icon ? (
          <span
            className={cx(
              "flex size-9 shrink-0 items-center justify-center rounded-xl",
              toneIcon[tone],
            )}
          >
            <Icon className="size-4" aria-hidden />
          </span>
        ) : null}
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-dash-ink">{title}</h2>
          {subtitle ? (
            <p className="mt-0.5 text-[12.5px] leading-relaxed text-dash-muted">{subtitle}</p>
          ) : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function CardBody({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("px-5 pb-5", className)}>{children}</div>;
}

export function CardFooter({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cx("flex items-center justify-between gap-3 border-t border-dash-line px-5 py-3.5", className)}>
      {children}
    </div>
  );
}
