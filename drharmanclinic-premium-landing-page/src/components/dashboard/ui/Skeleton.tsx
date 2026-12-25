import type { CSSProperties } from "react";

import { cx } from "@/lib/dashboard/cx";

/**
 * Layout-matched skeletons. Every component mirrors the real component's
 * dimensions so swapping skeleton -> content causes no layout shift (CLS).
 */

export function Skeleton({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return <div aria-hidden className={cx("dash-shimmer rounded-lg", className)} style={style} />;
}

export function PageHeaderSkeleton() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" aria-hidden>
      <div className="space-y-2.5">
        <Skeleton className="h-2.5 w-24" />
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-3 w-80 max-w-full" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-11 w-28 rounded-dash-control" />
        <Skeleton className="h-11 w-24 rounded-dash-control" />
      </div>
    </div>
  );
}

export function KpiSkeleton() {
  return (
    <div className="dash-card p-5" aria-hidden>
      <div className="flex items-start justify-between">
        <Skeleton className="size-9 rounded-xl" />
        <Skeleton className="h-5 w-14 rounded-full" />
      </div>
      <Skeleton className="mt-5 h-2.5 w-24" />
      <Skeleton className="mt-2.5 h-8 w-16" />
      <div className="mt-4 flex items-end justify-between gap-3">
        <Skeleton className="h-2.5 w-32" />
        <Skeleton className="h-8 w-20 rounded-md" />
      </div>
    </div>
  );
}

export function KpiGridSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5"
      role="status"
      aria-label="Loading clinic metrics"
    >
      {Array.from({ length: count }, (_, index) => (
        <KpiSkeleton key={index} />
      ))}
    </div>
  );
}

export function ChartSkeleton({ height = 264 }: { height?: number }) {
  return (
    <div className="dash-card p-5" aria-hidden>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-2.5 w-56" />
        </div>
        <Skeleton className="h-8 w-20 rounded-dash-control" />
      </div>
      <Skeleton className="mt-5 w-full rounded-xl" style={{ height }} />
    </div>
  );
}

export function TableSkeleton({ rows = 6, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="dash-card overflow-hidden" role="status" aria-label="Loading table">
      <div className="flex items-center justify-between gap-3 border-b border-dash-line p-5">
        <div className="space-y-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-2.5 w-52" />
        </div>
        <Skeleton className="h-8 w-24 rounded-dash-control" />
      </div>
      <div className="divide-y divide-dash-line">
        {Array.from({ length: rows }, (_, rowIndex) => (
          <div key={rowIndex} className="flex items-center gap-4 px-5 py-3.5">
            {Array.from({ length: cols }, (_, colIndex) => (
              <Skeleton
                key={colIndex}
                className={cx(
                  "h-3",
                  colIndex === 0 ? "w-28" : colIndex === cols - 1 ? "ml-auto w-16" : "w-20",
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2.5" role="status" aria-label="Loading list">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-3 rounded-xl border border-dash-line p-3" aria-hidden>
          <Skeleton className="size-9 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-2.5 w-44" />
          </div>
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <div className="space-y-6 p-4" aria-hidden>
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-2 w-16" />
        </div>
      </div>
      <div className="space-y-2">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-10 w-full rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-24 w-full rounded-xl" />
    </div>
  );
}
