"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, History } from "lucide-react";

import { Card, CardBody, CardHeader } from "@/components/dashboard/ui/Card";
import { auditActionLabel } from "@/lib/dashboard/audit-labels";
import { entityHref, entityLinkLabel } from "@/lib/dashboard/entity-link";
import { formatRelativeTime } from "@/lib/dashboard/format";

type ActivityEvent = {
  id: number;
  entityType: string;
  entityRef: string;
  action: string;
  detail: string | null;
  actor: string | null;
  createdAt: string;
};

/** How many events the operations page shows before pointing at Settings. */
const ACTIVITY_LIMIT = 6;

/**
 * The newest operational changes, next to the queue that prompted them.
 *
 * The full trail — filters, search, grouping, paging, export — stays in
 * Settings; this is the "what changed while I was away" glance.
 */
export function RecentActivity() {
  const [events, setEvents] = useState<ActivityEvent[] | "loading" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch(`/api/admin/audit?limit=${ACTIVITY_LIMIT}`, {
          cache: "no-store",
        });
        if (!response.ok) throw new Error(`status ${response.status}`);
        const data = (await response.json()) as { events?: ActivityEvent[] };
        if (!cancelled) setEvents(Array.isArray(data.events) ? data.events : []);
      } catch {
        if (!cancelled) setEvents("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Card>
      <CardHeader
        title="Recent activity"
        subtitle="The newest changes behind these numbers"
        icon={History}
        tone="slate"
        action={
          <Link
            href="/settings"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-dash-primary-ink underline underline-offset-2"
          >
            Full trail
            <ArrowRight className="size-3" aria-hidden />
          </Link>
        }
      />
      <CardBody>
        {events === "loading" ? (
          <p className="text-[12px] text-dash-muted">Loading activity…</p>
        ) : events === "error" ? (
          <p className="text-[12px] text-dash-muted">
            Activity is available to signed-in staff once the clinic database is connected.
          </p>
        ) : events.length === 0 ? (
          <p className="text-[12px] text-dash-muted">
            Nothing has changed yet. Pipeline, case and reminder updates appear here as the team works.
          </p>
        ) : (
          <ul className="divide-y divide-dash-line">
            {events.map((event) => (
              <li
                key={event.id}
                className="flex items-start justify-between gap-3 py-2 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="dash-tabular text-[12px] font-medium text-dash-ink">
                    {entityHref(event.entityType, event.entityRef) ? (
                      <Link
                        href={entityHref(event.entityType, event.entityRef) as string}
                        aria-label={entityLinkLabel(event.entityType, event.entityRef)}
                        className="underline decoration-dash-line-strong underline-offset-2 hover:decoration-current"
                      >
                        {event.entityRef}
                      </Link>
                    ) : (
                      event.entityRef
                    )}
                    {" · "}
                    {auditActionLabel(event.action)}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-dash-muted">
                    {event.detail ?? "Updated"} · {event.actor ?? "staff"}
                  </p>
                </div>
                <span className="shrink-0 text-[10px] text-dash-faint">
                  {formatRelativeTime(event.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardBody>
    </Card>
  );
}
