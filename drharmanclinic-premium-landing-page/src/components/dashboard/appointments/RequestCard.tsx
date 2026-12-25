"use client";

import { CalendarDays, ChevronLeft, ChevronRight, MessageCircle, Phone } from "lucide-react";

import { cx } from "@/lib/dashboard/cx";
import { formatDateKey, formatRelativeTime } from "@/lib/dashboard/format";
import {
  NEXT_REQUEST_STATUS,
  PREV_REQUEST_STATUS,
  REQUEST_STATUS_META,
  type AppointmentRequest,
  type RequestStatus,
} from "@/lib/dashboard/types";

import { Badge, ConditionTag } from "../ui/Badge";

export function RequestCard({
  request,
  onOpen,
  onMove,
  onDragStart,
}: {
  request: AppointmentRequest;
  onOpen: (id: string) => void;
  onMove: (id: string, status: RequestStatus) => void;
  onDragStart: (id: string) => void;
}) {
  const next = NEXT_REQUEST_STATUS[request.status];
  const previous = PREV_REQUEST_STATUS[request.status];
  const canAdvance = next !== request.status;
  const canGoBack = previous !== request.status;
  const phoneDigits = request.phone.replace(/\D/g, "");

  return (
    <article
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData("text/plain", request.id);
        event.dataTransfer.effectAllowed = "move";
        onDragStart(request.id);
      }}
      className="group cursor-grab rounded-xl border border-dash-line bg-dash-surface p-3 shadow-sm transition-[border-color,box-shadow] hover:border-dash-line-strong hover:shadow-dash-card active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => onOpen(request.id)}
          className="min-w-0 flex-1 text-left"
          aria-label={`Open request ${request.id} for ${request.patientName}`}
        >
          <p className="truncate text-[12.5px] font-semibold text-dash-ink group-hover:text-dash-primary-ink">
            {request.patientName}
          </p>
          <p className="dash-tabular text-[10px] text-dash-faint">
            {request.id} · {request.channel}
          </p>
        </button>
        {request.urgency === "soon" ? <Badge tone="amber">Soon</Badge> : null}
      </div>

      <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-dash-muted">{request.note}</p>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <ConditionTag condition={request.condition} />
        <span className="dash-tabular inline-flex items-center gap-1 rounded-full bg-dash-surface-3 px-2 py-1 text-[10.5px] text-dash-ink-2">
          <CalendarDays className="size-3" aria-hidden />
          {formatDateKey(request.preferredDateKey, "short")} · {request.preferredTime}
        </span>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-1 border-t border-dash-line pt-2">
        <span className="text-[10px] text-dash-faint" suppressHydrationWarning>
          {formatRelativeTime(request.receivedAt)}
        </span>
        <div className="flex items-center gap-0.5">
          <a
            href={`tel:${phoneDigits}`}
            aria-label={`Call ${request.patientName}`}
            className="flex size-7 items-center justify-center rounded-lg text-dash-muted transition-colors hover:bg-dash-surface-3 hover:text-dash-ink"
          >
            <Phone className="size-3.5" aria-hidden />
          </a>
          <a
            href={`https://wa.me/${phoneDigits}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp ${request.patientName}`}
            className="flex size-7 items-center justify-center rounded-lg text-dash-muted transition-colors hover:bg-dash-surface-3 hover:text-dash-ink"
          >
            <MessageCircle className="size-3.5" aria-hidden />
          </a>
          {canGoBack ? (
            <button
              type="button"
              onClick={() => onMove(request.id, previous)}
              aria-label={`Move ${request.patientName} back to ${REQUEST_STATUS_META[previous].label}`}
              className="flex size-7 items-center justify-center rounded-lg text-dash-muted transition-colors hover:bg-dash-surface-3 hover:text-dash-ink"
            >
              <ChevronLeft className="size-3.5" aria-hidden />
            </button>
          ) : null}
          {canAdvance ? (
            <button
              type="button"
              onClick={() => onMove(request.id, next)}
              aria-label={`Move ${request.patientName} to ${REQUEST_STATUS_META[next].label}`}
              className={cx(
                "flex h-7 items-center gap-0.5 rounded-lg bg-dash-surface-3 pl-2 pr-1.5 text-[10.5px] font-semibold text-dash-ink-2",
                "transition-colors hover:bg-dash-primary-soft hover:text-dash-primary-ink",
              )}
            >
              {REQUEST_STATUS_META[next].short}
              <ChevronRight className="size-3" aria-hidden />
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
