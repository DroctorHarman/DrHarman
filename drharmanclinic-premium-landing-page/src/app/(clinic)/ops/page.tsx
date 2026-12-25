import { ClinicClock } from "@/components/dashboard/ops/ClinicClock";
import { RecentActivity } from "@/components/dashboard/ops/RecentActivity";
import { OperationsOverview } from "@/components/dashboard/ops/OperationsOverview";
import { ReminderQueue } from "@/components/dashboard/ops/ReminderQueue";

export default function OperationsPage() {
  return (
    <div className="space-y-3">
      {/* The queue runs on Iraq dates, so the wall clock is shown up front. */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ClinicClock />
        <p className="text-[11px] text-dash-faint">
          Reminder dates and follow-up days use the Iraq calendar (GMT+3, no daylight saving).
        </p>
      </div>
      <div className="space-y-5">
        <OperationsOverview />
        <ReminderQueue />
        {/* The trail next to the queue it explains — full filters live in Settings. */}
        <RecentActivity />
      </div>
    </div>
  );
}
