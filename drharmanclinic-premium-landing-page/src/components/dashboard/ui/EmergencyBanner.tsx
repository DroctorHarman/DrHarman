import { Phone, TriangleAlert } from "lucide-react";

import { clinic, whatsappUrl } from "@/lib/clinic";
import { cx } from "@/lib/dashboard/cx";

export function EmergencyBanner({ className }: { className?: string }) {
  return (
    <div
      role="note"
      aria-label="Emergency disclaimer"
      className={cx(
        "flex flex-col gap-3 rounded-dash-card border border-dash-rose/25 bg-dash-rose-soft px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <TriangleAlert className="mt-0.5 size-4 shrink-0 text-dash-rose-ink" aria-hidden />
        <div>
          <p className="text-[13px] font-semibold text-dash-rose-ink">
            Not for emergencies — severe pain, heavy bleeding, or trouble breathing → nearest ED.
          </p>
          <p className="mt-0.5 text-[12.5px] leading-relaxed text-dash-rose-ink/80">
            Do not wait for a clinic callback. This dashboard is for appointment administration
            only and is not monitored as an emergency service.
          </p>
        </div>
      </div>
      <a
        href={`tel:${clinic.phoneHref}`}
        className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-dash-control border border-dash-rose/30 bg-dash-surface px-3 text-[12.5px] font-semibold text-dash-rose-ink transition-colors hover:bg-dash-rose/10"
      >
        <Phone className="size-3.5" aria-hidden />
        Call clinic
      </a>
      <span className="sr-only">
        WhatsApp {whatsappUrl()} is available for non-urgent appointment questions.
      </span>
    </div>
  );
}
