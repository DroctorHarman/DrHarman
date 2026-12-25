import {
  ChartSkeleton,
  KpiGridSkeleton,
  PageHeaderSkeleton,
  Skeleton,
  TableSkeleton,
} from "@/components/dashboard/ui/Skeleton";

/**
 * Route-level fallback while a dashboard segment streams in. Page components
 * keep their own layout-matched skeletons for the simulated data load.
 */
export default function ClinicLoading() {
  return (
    <div className="space-y-5" aria-busy="true">
      <PageHeaderSkeleton />
      <Skeleton className="h-[150px] w-full rounded-dash-card" />
      <KpiGridSkeleton count={4} />
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartSkeleton height={240} />
        </div>
        <ChartSkeleton height={240} />
      </div>
      <TableSkeleton rows={6} cols={5} />
      <span className="sr-only">Loading clinic workspace…</span>
    </div>
  );
}
