"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Eye,
  EyeOff,
  Lock,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";

import { cx } from "@/lib/dashboard/cx";
import {
  formatDateKey,
  formatRelativeTime,
  maskPhone,
} from "@/lib/dashboard/format";
import {
  CONDITION_META,
  NEXT_REQUEST_STATUS,
  REQUEST_STATUSES,
  REQUEST_STATUS_META,
  type RequestStatus,
} from "@/lib/dashboard/types";

import { Avatar } from "../ui/Avatar";
import { Badge, StatusBadge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Drawer } from "../ui/Overlay";
import { useClinic } from "../providers/ClinicProvider";

export function RequestDrawer({
  requestId,
  onClose,
  onMove,
}: {
  requestId: string | null;
  onClose: () => void;
  /** Shared stage-change path so undo works from the drawer too. */
  onMove?: (id: string, status: RequestStatus) => void;
}) {
  const { requests, patients, setRequestStatus, now } = useClinic();

  const move = (id: string, status: RequestStatus) => {
    if (onMove) onMove(id, status);
    else setRequestStatus(id, status);
  };
  const [revealed, setRevealed] = useState(false);
  const request = requests.find((item) => item.id === requestId) ?? null;
  const patient = patients.find((item) => item.id === request?.patientId) ?? null;

  if (!request) return null;

  const next = NEXT_REQUEST_STATUS[request.status];
  const canAdvance = next !== request.status;
  const phoneDigits = request.phone.replace(/\D/g, "");

  return (
    <Drawer
      open={Boolean(request)}
      onClose={onClose}
      title={request.patientName}
      description={`${request.id} · ${request.channel} request · received ${formatRelativeTime(request.receivedAt, now)}`}
      footer={
        <div className="flex items-center justify-between gap-2">
          {request.status === "completed" ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => move(request.id, "new")}
            >
              <RotateCcw className="size-3.5" aria-hidden />
              Reopen
            </Button>
          ) : (
            <span className="text-[10.5px] text-dash-faint">Changes save automatically</span>
          )}
          {canAdvance ? (
            <Button size="sm" onClick={() => move(request.id, next)}>
              Move to {REQUEST_STATUS_META[next].label}
              <ArrowRight className="size-3.5" aria-hidden />
            </Button>
          ) : (
            <Button size="sm" variant="secondary" onClick={onClose}>
              Close
            </Button>
          )}
        </div>
      }
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3">
          <Avatar name={request.patientName} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <StatusBadge status={request.status} />
              <Badge tone={request.urgency === "soon" ? "amber" : "slate"}>
                {request.urgency === "soon" ? "Soon" : "Routine"}
              </Badge>
            </div>
            <p className="mt-1.5 text-[11.5px] text-dash-muted">
              {CONDITION_META[request.condition].label}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-dash-line bg-dash-surface-2 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dash-muted">
                Phone / WhatsApp
              </p>
              <p className="dash-tabular mt-0.5 truncate text-[13px] font-semibold text-dash-ink">
                {revealed ? request.phone : maskPhone(request.phone)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRevealed((value) => !value)}
              aria-pressed={revealed}
              className="flex size-8 items-center justify-center rounded-lg border border-dash-line bg-dash-surface text-dash-muted transition-colors hover:text-dash-ink"
              aria-label={revealed ? "Hide phone number" : "Reveal phone number"}
            >
              {revealed ? <EyeOff className="size-3.5" aria-hidden /> : <Eye className="size-3.5" aria-hidden />}
            </button>
          </div>
          <div className="mt-2.5 flex gap-2">
            <a
              href={`tel:${phoneDigits}`}
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-dash-primary-strong text-[12px] font-semibold text-dash-on-primary transition-colors hover:bg-dash-primary-ink"
            >
              <Phone className="size-3.5" aria-hidden />
              Call
            </a>
            <a
              href={`https://wa.me/${phoneDigits}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-dash-line bg-dash-surface text-[12px] font-semibold text-dash-ink-2 transition-colors hover:bg-dash-surface-3"
            >
              <MessageCircle className="size-3.5" aria-hidden />
              WhatsApp
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-dash-line p-3">
            <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
              <CalendarDays className="size-3" aria-hidden />
              Preferred
            </dt>
            <dd className="dash-tabular mt-1 text-[12.5px] font-semibold text-dash-ink">
              {formatDateKey(request.preferredDateKey, "short")} · {request.preferredTime}
            </dd>
          </div>
          <div className="rounded-xl border border-dash-line p-3">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
              Channel
            </dt>
            <dd className="mt-1 text-[12.5px] font-semibold text-dash-ink">{request.channel}</dd>
          </div>
        </dl>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dash-muted">
            Symptom note
          </p>
          <blockquote className="mt-1.5 rounded-xl border-l-2 border-dash-primary/50 bg-dash-surface-2 px-3 py-2.5 text-[12.5px] leading-relaxed text-dash-ink-2">
            {request.note}
          </blockquote>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dash-muted">
            Pipeline stage
          </p>
          <div className="mt-2 space-y-1.5">
            {REQUEST_STATUSES.map((status) => {
              const meta = REQUEST_STATUS_META[status];
              const active = request.status === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => move(request.id, status)}
                  aria-pressed={active}
                  className={cx(
                    "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors",
                    active
                      ? "border-dash-primary/40 bg-dash-primary-soft"
                      : "border-dash-line bg-dash-surface hover:bg-dash-surface-2",
                  )}
                >
                  <span
                    className={cx(
                      "flex size-5 shrink-0 items-center justify-center rounded-full border",
                      active
                        ? "border-dash-primary bg-dash-primary-strong text-dash-on-primary"
                        : "border-dash-line-strong text-transparent",
                    )}
                  >
                    <Check className="size-3" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cx(
                        "block text-[12px] font-semibold",
                        active ? "text-dash-primary-ink" : "text-dash-ink-2",
                      )}
                    >
                      {meta.label}
                    </span>
                    <span className="block truncate text-[10.5px] text-dash-muted">
                      {meta.description}
                    </span>
                  </span>
                  {active ? <Badge tone="primary">Current</Badge> : null}
                </button>
              );
            })}
          </div>
        </div>

        {patient ? (
          <Link
            href={`/patients?patient=${patient.id}`}
            onClick={onClose}
            className="flex items-center gap-2.5 rounded-xl border border-dash-line bg-dash-surface-2 p-3 transition-colors hover:border-dash-line-strong"
          >
            <Avatar name={patient.name} size="sm" />
            <span className="min-w-0 flex-1">
              <span className="block text-[12px] font-semibold text-dash-ink">Open patient record</span>
              <span className="block text-[10.5px] text-dash-muted">
                {patient.id} · {patient.conditions.map((key) => CONDITION_META[key].short).join(", ")}
              </span>
            </span>
            <ArrowRight className="size-3.5 text-dash-faint" aria-hidden />
          </Link>
        ) : null}

        <p className="flex items-start gap-2 rounded-xl border border-dash-line bg-dash-surface-2 px-3 py-2.5 text-[10.5px] leading-relaxed text-dash-muted">
          <Lock className="mt-0.5 size-3.5 shrink-0 text-dash-faint" aria-hidden />
          Do not store lab results, imaging reports or full medical records in notes or chat. Use the
          hospital record system for clinical documents.
        </p>
      </div>
    </Drawer>
  );
}
