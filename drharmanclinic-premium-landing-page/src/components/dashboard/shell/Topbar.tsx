"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  CircleCheck,
  ClipboardList,
  Command,
  FileText,
  HeartPulse,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { cx } from "@/lib/dashboard/cx";
import { getClinicStatus, getIraqNow } from "@/lib/dashboard/clinic-hours";
import { formatDateKey, formatRelativeTime } from "@/lib/dashboard/format";
import { CONDITION_META, PENDING_STATUSES, PROCEDURE_META } from "@/lib/dashboard/types";

import { Avatar } from "../ui/Avatar";
import { useClinic } from "../providers/ClinicProvider";
import { useTheme } from "../theme/ThemeProvider";
import { getRouteMeta } from "./nav";

function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);
  return ref;
}

type SearchResult = {
  href: string;
  label: string;
  meta: string;
  kind: "Patient" | "Request" | "Case";
};

function GlobalSearch() {
  const { requests, patients, cases } = useClinic();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    const needle = query.trim().toLowerCase();
    if (needle.length < 2) return [];
    const output: SearchResult[] = [];

    patients.forEach((patient) => {
      if (
        patient.name.toLowerCase().includes(needle) ||
        patient.id.toLowerCase().includes(needle)
      ) {
        output.push({
          href: `/patients?patient=${patient.id}`,
          label: patient.name,
          meta: `${patient.id} · ${patient.conditions.join(", ")}`,
          kind: "Patient",
        });
      }
    });

    requests.forEach((request) => {
      if (
        request.patientName.toLowerCase().includes(needle) ||
        request.id.toLowerCase().includes(needle)
      ) {
        output.push({
          href: `/appointments?request=${request.id}`,
          label: `${request.patientName} · ${request.id}`,
          meta: `${CONDITION_META[request.condition].short} · ${formatDateKey(request.preferredDateKey, "short")}`,
          kind: "Request",
        });
      }
    });

    cases.forEach((item) => {
      if (
        item.patientName.toLowerCase().includes(needle) ||
        item.id.toLowerCase().includes(needle) ||
        PROCEDURE_META[item.procedure].label.toLowerCase().includes(needle)
      ) {
        output.push({
          href: `/procedures?case=${item.id}`,
          label: `${item.patientName} · ${item.id}`,
          meta: `${PROCEDURE_META[item.procedure].short} · ${formatDateKey(item.dateKey, "short")}`,
          kind: "Case",
        });
      }
    });

    return output.slice(0, 7);
  }, [cases, patients, query, requests]);

  const close = () => setOpen(false);
  const ref = useDismiss(open, close);

  return (
    <div ref={ref} className="relative hidden sm:block">
      <label htmlFor="clinic-search" className="sr-only">
        Search patients, requests and cases
      </label>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-dash-faint"
        aria-hidden
      />
      <input
        ref={inputRef}
        id="clinic-search"
        type="search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder="Search clinic…"
        autoComplete="off"
        className="h-9 w-[180px] rounded-dash-control border border-dash-line bg-dash-surface-2 pl-8 pr-14 text-[12.5px] text-dash-ink placeholder:text-dash-faint transition-[width,border-color] focus:w-[240px] focus:border-dash-primary/50 focus:bg-dash-surface focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary lg:w-[220px] lg:focus:w-[280px]"
      />
      <span className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded border border-dash-line bg-dash-surface px-1 py-0.5 text-[9.5px] font-semibold text-dash-faint lg:flex">
        <Command className="size-2.5" aria-hidden />K
      </span>

      {open && query.trim().length >= 2 ? (
        <div className="absolute right-0 top-full z-50 mt-2 w-[min(88vw,380px)] overflow-hidden rounded-dash-card border border-dash-line bg-dash-surface shadow-dash-pop dash-fade-in">
          {results.length === 0 ? (
            <p className="px-4 py-6 text-center text-[12.5px] text-dash-muted">
              No patients, requests or cases match “{query.trim()}”.
            </p>
          ) : (
            <ul className="max-h-[320px] overflow-y-auto py-1">
              {results.map((result) => {
                const Icon =
                  result.kind === "Patient" ? Users : result.kind === "Request" ? CalendarDays : HeartPulse;
                return (
                  <li key={`${result.kind}-${result.href}`}>
                    <Link
                      href={result.href}
                      onClick={close}
                      className="flex items-start gap-2.5 px-3.5 py-2.5 transition-colors hover:bg-dash-surface-2"
                    >
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-dash-surface-3 text-dash-muted">
                        <Icon className="size-3.5" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12.5px] font-semibold text-dash-ink">
                          {result.label}
                        </span>
                        <span className="block truncate text-[11px] text-dash-muted">
                          {result.meta}
                        </span>
                      </span>
                      <span className="mt-0.5 rounded-full bg-dash-surface-3 px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-dash-muted">
                        {result.kind}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}

function ClinicPill() {
  const { now, hours } = useClinic();
  const status = getClinicStatus(now, hours);
  const isOpen = status.state === "open";

  return (
    <span
      title={
        isOpen
          ? `Open until ${status.closesAt}`
          : `Closed — next clinic ${status.nextOpen} on ${formatDateKey(status.nextDateKey, "short")}`
      }
      className={cx(
        "hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold md:inline-flex",
        isOpen
          ? "border-dash-emerald/25 bg-dash-emerald-soft text-dash-emerald-ink"
          : "border-dash-amber/25 bg-dash-amber-soft text-dash-amber-ink",
      )}
    >
      <span className={cx("size-1.5 rounded-full", isOpen ? "bg-dash-emerald" : "bg-dash-amber")} aria-hidden />
      {isOpen ? "Open now" : "Closed"}
    </span>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to clinical dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Light mode" : "Clinical dark mode"}
      className="flex size-9 items-center justify-center rounded-dash-control text-dash-muted transition-colors hover:bg-dash-surface-3 hover:text-dash-ink"
    >
      {isDark ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
    </button>
  );
}

function Notifications() {
  const { requests, patients, cases, now } = useClinic();
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState(false);
  const close = () => setOpen(false);
  const ref = useDismiss(open, close);
  const todayKey = getIraqNow(now).dateKey;

  const pending = requests.filter((request) => PENDING_STATUSES.includes(request.status));
  const followUps = patients.filter((patient) => {
    if (!patient.followUpDateKey) return false;
    const diff =
      (new Date(`${patient.followUpDateKey}T00:00:00Z`).getTime() -
        new Date(`${todayKey}T00:00:00Z`).getTime()) /
      86_400_000;
    return diff <= 7;
  });
  const consent = cases.filter(
    (item) => item.stages.consent !== "complete" && item.dateKey >= todayKey,
  );
  const total = pending.length + followUps.length;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={`Notifications${total > 0 ? `, ${total} unread` : ""}`}
        aria-expanded={open}
        className="relative flex size-9 items-center justify-center rounded-dash-control text-dash-muted transition-colors hover:bg-dash-surface-3 hover:text-dash-ink"
      >
        <Bell className="size-4" aria-hidden />
        {total > 0 && !read ? (
          <span className="absolute right-1.5 top-1.5 flex size-2 rounded-full bg-dash-rose ring-2 ring-dash-surface" aria-hidden />
        ) : null}
      </button>

      {open ? (
        <div className="absolute right-0 top-full z-50 mt-2 w-[min(90vw,340px)] overflow-hidden rounded-dash-card border border-dash-line bg-dash-surface shadow-dash-pop dash-fade-in">
          <div className="flex items-center justify-between border-b border-dash-line px-4 py-3">
            <p className="text-[12.5px] font-semibold text-dash-ink">Clinic notifications</p>
            <button
              type="button"
              onClick={() => {
                setRead(true);
                setOpen(false);
              }}
              className="text-[11px] font-semibold text-dash-primary-ink hover:underline"
            >
              Mark all read
            </button>
          </div>
          <ul className="divide-y divide-dash-line">
            <li>
              <Link
                href="/appointments"
                onClick={close}
                className="flex items-start gap-2.5 px-4 py-3 transition-colors hover:bg-dash-surface-2"
              >
                <span className="mt-0.5 flex size-7 items-center justify-center rounded-lg bg-dash-amber-soft text-dash-amber-ink">
                  <CalendarDays className="size-3.5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold text-dash-ink">
                    {pending.length} requests awaiting review
                  </span>
                  <span className="block text-[11px] text-dash-muted">
                    {pending[0]
                      ? `Latest: ${pending[0].patientName} · ${formatRelativeTime(pending[0].receivedAt, now)}`
                      : "Inbox is clear"}
                  </span>
                </span>
                <span className="dash-tabular rounded-full bg-dash-surface-3 px-1.5 py-0.5 text-[10px] font-bold text-dash-muted">
                  {pending.length}
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/patients"
                onClick={close}
                className="flex items-start gap-2.5 px-4 py-3 transition-colors hover:bg-dash-surface-2"
              >
                <span className="mt-0.5 flex size-7 items-center justify-center rounded-lg bg-dash-sky-soft text-dash-sky-ink">
                  <Users className="size-3.5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold text-dash-ink">
                    {followUps.length} follow-ups due this week
                  </span>
                  <span className="block text-[11px] text-dash-muted">
                    Send reminders from the patient directory
                  </span>
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/procedures"
                onClick={close}
                className="flex items-start gap-2.5 px-4 py-3 transition-colors hover:bg-dash-surface-2"
              >
                <span className="mt-0.5 flex size-7 items-center justify-center rounded-lg bg-dash-indigo-soft text-dash-indigo-ink">
                  <FileText className="size-3.5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold text-dash-ink">
                    {consent.length} consent forms outstanding
                  </span>
                  <span className="block text-[11px] text-dash-muted">
                    Check before the next theatre list
                  </span>
                </span>
              </Link>
            </li>
          </ul>
          <div className="flex items-center gap-1.5 border-t border-dash-line bg-dash-surface-2 px-4 py-2.5 text-[10.5px] text-dash-faint">
            <CircleCheck className="size-3" aria-hidden />
            Demo notifications — no real patient data
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ProfileMenu() {
  const { settings } = useClinic();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const ref = useDismiss(open, close);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label="Account menu"
        className="flex items-center gap-2 rounded-dash-control p-1 transition-colors hover:bg-dash-surface-3"
      >
        <Avatar name={settings.doctorName} size="sm" />
        <span className="hidden text-left lg:block">
          <span className="block text-[11.5px] font-semibold leading-tight text-dash-ink">Dr. Harman</span>
          <span className="block text-[10px] leading-tight text-dash-muted">Clinic admin</span>
        </span>
        <ChevronDown className="hidden size-3.5 text-dash-faint lg:block" aria-hidden />
      </button>

      {open ? (
        <div className="absolute right-0 top-full z-50 mt-2 w-[min(90vw,260px)] overflow-hidden rounded-dash-card border border-dash-line bg-dash-surface shadow-dash-pop dash-fade-in">
          <div className="border-b border-dash-line px-4 py-3">
            <p className="text-[12.5px] font-semibold text-dash-ink">{settings.doctorName}</p>
            <p className="mt-0.5 text-[10.5px] leading-relaxed text-dash-muted">{settings.credentials}</p>
          </div>
          <ul className="py-1">
            <li>
              <Link
                href="/settings"
                onClick={close}
                className="flex items-center gap-2 px-4 py-2 text-[12.5px] text-dash-ink-2 transition-colors hover:bg-dash-surface-2"
              >
                <Settings className="size-3.5 text-dash-muted" aria-hidden />
                Clinic settings
              </Link>
            </li>
            <li>
              <Link
                href="/conditions"
                onClick={close}
                className="flex items-center gap-2 px-4 py-2 text-[12.5px] text-dash-ink-2 transition-colors hover:bg-dash-surface-2"
              >
                <HeartPulse className="size-3.5 text-dash-muted" aria-hidden />
                Conditions analytics
              </Link>
            </li>
            <li>
              <Link
                href="/admin"
                onClick={close}
                className="flex items-center gap-2 px-4 py-2 text-[12.5px] text-dash-ink-2 transition-colors hover:bg-dash-surface-2"
              >
                <ClipboardList className="size-3.5 text-dash-muted" aria-hidden />
                Admin inbox
              </Link>
            </li>
          </ul>
          <p className="border-t border-dash-line bg-dash-surface-2 px-4 py-2 text-[10px] text-dash-faint">
            {settings.hospital} · Erbil
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const meta = getRouteMeta(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-dash-line bg-dash-topbar backdrop-blur-xl">
      <div className="flex h-16 items-center gap-2 px-4 sm:gap-3 sm:px-6">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open navigation"
          className="flex size-9 shrink-0 items-center justify-center rounded-dash-control text-dash-muted transition-colors hover:bg-dash-surface-3 hover:text-dash-ink lg:hidden"
        >
          <Menu className="size-[18px]" aria-hidden />
        </button>

        <div className="min-w-0">
          <p className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-dash-faint sm:block">
            {meta.eyebrow}
          </p>
          <p className="truncate text-[14.5px] font-semibold tracking-[-0.01em] text-dash-ink sm:text-[16px]">
            {meta.title}
          </p>
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
          <GlobalSearch />
          <ClinicPill />
          <ThemeToggle />
          <Notifications />
          <span className="mx-1 hidden h-6 w-px bg-dash-line sm:block" aria-hidden />
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}
