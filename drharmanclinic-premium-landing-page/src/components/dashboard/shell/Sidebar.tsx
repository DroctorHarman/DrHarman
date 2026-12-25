"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

import { cx } from "@/lib/dashboard/cx";
import { DAY_LABELS, getClinicStatus, getIraqNow } from "@/lib/dashboard/clinic-hours";
import { PENDING_STATUSES } from "@/lib/dashboard/types";

import { remindersWaiting, useOpsOverview } from "../ops/useOpsOverview";
import { countStaleRequests, isOverdueFollowUp } from "@/lib/dashboard/ops-overview";
import { Avatar } from "../ui/Avatar";
import { Skeleton } from "../ui/Skeleton";
import { useClinic } from "../providers/ClinicProvider";
import { NAV_BADGE_LABELS, NAV_SECTIONS } from "./nav";

export function Sidebar({
  collapsed = false,
  onToggleCollapse,
  mobile = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { requests, patients, now, hours, status, settings } = useClinic();

  const pendingCount = requests.filter((request) =>
    PENDING_STATUSES.includes(request.status),
  ).length;
  // Same rule the operations summary uses, so the two can never disagree.
  const overdueCount = countStaleRequests(
    requests.map((request) => ({ status: request.status, createdAt: request.receivedAt })),
    now,
  ).count;
  const todayKey = getIraqNow(now).dateKey;
  const followUpCount = patients.filter((patient) => {
    if (!patient.followUpDateKey) return false;
    const diff =
      (new Date(`${patient.followUpDateKey}T00:00:00Z`).getTime() -
        new Date(`${todayKey}T00:00:00Z`).getTime()) /
      86_400_000;
    return diff <= 7;
  }).length;
  // Same rule the operations summary uses, so the two cannot disagree.
  const overdueFollowUpCount = patients.filter(
    (patient) => patient.followUpDateKey && isOverdueFollowUp(patient.followUpDateKey, todayKey),
  ).length;

  // The reminder queue is the one badge that needs the database (or the demo
  // outbox), so it comes from the same hook the overview tile uses.
  const { data: opsOverview } = useOpsOverview();
  const reminderCount = opsOverview ? remindersWaiting(opsOverview.queue) : 0;

  const clinicStatus = getClinicStatus(now, hours);
  const isOpen = clinicStatus.state === "open";

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      aria-label="Clinic navigation"
      className={cx(
        "flex h-full flex-col border-r border-dash-line bg-dash-sidebar",
        collapsed ? "w-[84px]" : "w-[268px]",
      )}
    >
      <div className={cx("relative flex items-center gap-3 px-4 py-5", collapsed && "justify-center px-0")}>
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-dash-primary-strong text-dash-on-primary shadow-dash-glow"
          aria-hidden
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M12 5.5v13M5.5 12h13" />
          </svg>
        </span>
        {!collapsed ? (
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-dash-ink">
              Dr. Harman
            </p>
            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.15em] text-dash-muted">
              Clinic operations
            </p>
          </div>
        ) : null}
        {!mobile && onToggleCollapse ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className={cx(
              "flex size-8 items-center justify-center rounded-lg text-dash-faint transition-colors hover:bg-dash-surface-3 hover:text-dash-ink",
              collapsed && "absolute right-2 top-6",
            )}
          >
            {collapsed ? <ChevronRight className="size-4" aria-hidden /> : <ChevronLeft className="size-4" aria-hidden />}
          </button>
        ) : null}
      </div>

      {!collapsed ? (
        <div className="mx-3 mb-4 rounded-xl border border-dash-line bg-dash-surface-2 p-3">
          <div className="flex items-center gap-2.5">
            <Avatar name={settings.doctorName} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-[11.5px] font-semibold text-dash-ink">{settings.doctorName}</p>
              <p className="truncate text-[10px] text-dash-muted">FICMS-GS · FICS · FMAS</p>
            </div>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-[10px] text-dash-faint">
            <MapPin className="size-3" aria-hidden />
            {settings.hospital} · Erbil
          </p>
        </div>
      ) : null}

      <nav aria-label="Clinic sections" className="flex-1 overflow-y-auto px-3 pb-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mb-5">
            {!collapsed ? (
              <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-dash-faint">
                {section.label}
              </p>
            ) : (
              <div className="mx-2 mb-2 h-px bg-dash-line" aria-hidden />
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(item.href);
                const badgeCount =
                  item.badge === "pending"
                    ? pendingCount
                    : item.badge === "followups"
                      ? followUpCount
                      : item.badge === "reminders"
                        ? reminderCount
                        : 0;
                // One number, not two: a chip turns rose and says how much of
                // it has slipped past its date.
                const badgeOverdue =
                  item.badge === "pending"
                    ? overdueCount
                    : item.badge === "followups"
                      ? overdueFollowUpCount
                      : 0;
                const badgeUrgent = badgeOverdue > 0;
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      title={collapsed ? item.label : undefined}
                      className={cx(
                        "group relative flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-[13px] font-medium transition-colors",
                        active
                          ? "bg-dash-primary-soft text-dash-primary-ink"
                          : "text-dash-ink-2 hover:bg-dash-surface-3 hover:text-dash-ink",
                        collapsed && "justify-center px-0",
                      )}
                    >
                      {active ? (
                        <span
                          className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-dash-primary"
                          aria-hidden
                        />
                      ) : null}
                      <Icon className="size-[17px] shrink-0" aria-hidden />
                      {!collapsed ? <span className="truncate">{item.label}</span> : null}
                      {!collapsed && badgeCount > 0 && item.badge ? (
                        <span
                          aria-label={NAV_BADGE_LABELS[item.badge]({
                            count: badgeCount,
                            overdue: badgeOverdue,
                          })}
                          className={cx(
                            "ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                            badgeUrgent
                              ? "bg-dash-rose-soft text-dash-rose-ink"
                              : "bg-dash-surface text-dash-muted",
                          )}
                        >
                          {badgeCount}
                        </span>
                      ) : null}
                    </Link>

                    {!collapsed && item.children ? (
                      <ul className="ml-4 mt-1 space-y-0.5 border-l border-dash-line pl-3">
                        {item.children.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={onNavigate}
                                aria-current={childActive ? "page" : undefined}
                                className={cx(
                                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] transition-colors",
                                  childActive
                                    ? "bg-dash-surface-3 font-semibold text-dash-primary-ink"
                                    : "text-dash-muted hover:bg-dash-surface-2 hover:text-dash-ink",
                                )}
                              >
                                <span
                                  className={cx(
                                    "size-1 rounded-full",
                                    childActive ? "bg-dash-primary" : "bg-dash-line-strong",
                                  )}
                                  aria-hidden
                                />
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-dash-line p-3">
        {collapsed ? (
          <div className="flex justify-center">
            <span
              className={cx(
                "size-2.5 rounded-full",
                status === "loading" ? "bg-dash-line-strong" : isOpen ? "bg-dash-emerald" : "bg-dash-amber",
              )}
              title={isOpen ? "Clinic open" : "Clinic closed"}
              aria-hidden
            />
          </div>
        ) : status === "loading" ? (
          <div className="space-y-2 rounded-xl border border-dash-line p-3" aria-hidden>
            <Skeleton className="h-2.5 w-20" />
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-2 w-24" />
          </div>
        ) : (
          <div className="rounded-xl border border-dash-line bg-dash-surface-2 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dash-muted">
                Clinic hours
              </p>
              <span
                className={cx(
                  "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide",
                  isOpen
                    ? "bg-dash-emerald-soft text-dash-emerald-ink"
                    : "bg-dash-amber-soft text-dash-amber-ink",
                )}
              >
                {isOpen ? "Open" : "Closed"}
              </span>
            </div>
            <p className="mt-1.5 text-[11.5px] font-semibold text-dash-ink">Sat–Wed · 16:00–19:30</p>
            <p className="text-[10px] text-dash-muted">
              Iraq time (GMT+3) · {DAY_LABELS.thu.short} &amp; {DAY_LABELS.fri.short} closed
            </p>
            <p className="mt-2 text-[10px] text-dash-faint" suppressHydrationWarning>
              {isOpen
                ? `Open until ${clinicStatus.state === "open" ? clinicStatus.closesAt : "19:30"}`
                : `Next: ${DAY_LABELS[clinicStatus.state === "closed" ? clinicStatus.nextDay : "sat"].short} ${clinicStatus.state === "closed" ? clinicStatus.nextOpen : "16:00"}`}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
