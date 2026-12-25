"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Bell,
  Building2,
  Check,
  Clock,
  Database,
  Download,
  History,
  MapPin,
  Palette,
  Phone,
  Plug,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Timer,
  KeyRound,
  UserPlus,
  UserRound,
  Users,
} from "lucide-react";

import { Button } from "@/components/dashboard/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/dashboard/ui/Card";
import { Dialog } from "@/components/dashboard/ui/Overlay";
import { EmptyState } from "@/components/dashboard/ui/EmptyState";
import { PageHeader } from "@/components/dashboard/ui/PageHeader";
import { PageHeaderSkeleton, Skeleton } from "@/components/dashboard/ui/Skeleton";
import { useClinic } from "@/components/dashboard/providers/ClinicProvider";
import { useToast } from "@/components/dashboard/providers/ToastProvider";
import { useTheme } from "@/components/dashboard/theme/ThemeProvider";
import {
  DAY_LABELS,
  DAY_ORDER,
  DEFAULT_CLINIC_HOURS,
  getClinicStatus,
  getIraqNow,
  type DayHours,
  type DayKey,
} from "@/lib/dashboard/clinic-hours";
import {
  AUDIT_FILTERS,
  AUDIT_FILTER_LABELS,
  type AuditFilter,
} from "@/lib/dashboard/audit-filter";
import { cx } from "@/lib/dashboard/cx";
import { formatCountdown, formatDateKey, formatRelativeTime } from "@/lib/dashboard/format";
import {
  DEFAULT_SETTINGS,
  type ClinicSettings,
  type NotificationRules,
} from "@/lib/dashboard/settings";
import {
  AUDIT_EXPORT_MAX_ROWS,
  AUDIT_EXPORT_PAGE_SIZE,
  auditCsv,
  auditExportFilename,
  type AuditExportRow,
} from "@/lib/dashboard/audit-export";
import { auditActionLabel } from "@/lib/dashboard/audit-labels";
import { entityHref, entityLinkLabel } from "@/lib/dashboard/entity-link";
import type { AuditSuggestions } from "@/lib/dashboard/audit-suggestions";
import { DEFAULT_AUDIT_VIEW, parseAuditView } from "@/lib/dashboard/audit-view";
import { STORAGE_KEYS, readJson, writeJson } from "@/lib/dashboard/storage";
import { latestStaffEvent, type StaffEventEntry } from "@/lib/staff-events";
import {
  auditGroupSuffix,
  groupAuditEvents,
  type AuditGroup,
} from "@/lib/dashboard/audit-group";

const INPUT =
  "h-11 w-full rounded-dash-control border border-dash-line bg-dash-surface px-3 text-[13px] text-dash-ink placeholder:text-dash-faint transition-colors focus:border-dash-primary/60 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary";
const LABEL = "mb-1.5 block text-[11.5px] font-semibold text-dash-ink-2";
const HINT = "mt-1 text-[10.5px] leading-relaxed text-dash-muted";

const NOTIFICATION_RULES: {
  key: keyof NotificationRules;
  label: string;
  description: string;
}[] = [
  {
    key: "newRequest",
    label: "New appointment request",
    description: "Alert the clinic inbox when a website, WhatsApp or phone request arrives.",
  },
  {
    key: "callbackReminder",
    label: "Callback reminders",
    description: "Nudge the team when a request has been in “Callback pending” for over 2 hours.",
  },
  {
    key: "followUpDue",
    label: "Follow-ups due",
    description: "Daily list of patients whose follow-up date is within 7 days.",
  },
  {
    key: "dailySummary",
    label: "Daily clinic summary",
    description: "End-of-day summary of requests, confirmations and theatre readiness.",
  },
  {
    key: "quietHours",
    label: "Quiet hours (22:00–08:00)",
    description: "Hold non-urgent notifications overnight. Emergency guidance is never suppressed.",
  },
];

type Integrations = {
  database: boolean;
  telegram: boolean;
  webhook: boolean;
  adminAuth: boolean;
  siteUrl: boolean;
};

type IntegrationState = Integrations | "loading" | "error";

type AuditEventView = {
  id: number;
  entityType: string;
  entityRef: string;
  action: string;
  detail: string | null;
  actor: string | null;
  createdAt: string;
};

type AuditState = AuditEventView[] | "loading" | "error";

/** Rows per page of the activity feed. */
const AUDIT_PAGE_SIZE = 12;

type StaffView = {
  id: number;
  username: string;
  displayName: string | null;
  role: string;
  active: boolean;
  createdAt: string;
  events?: StaffEventEntry[];
};

type StaffState = StaffView[] | "loading" | "error" | "hidden";

const STAFF_ERROR: Record<string, string> = {
  invalid_username: "Username must be 3–60 characters (a–z, 0–9, dot, underscore or hyphen).",
  password_too_short: "Password must be at least 12 characters.",
  create_failed: "That username is already in use.",
  cannot_disable_self: "You cannot disable your own account.",
  last_owner: "The last owner account cannot be disabled.",
  not_found: "That account no longer exists.",
  invalid_id: "That account reference is not valid.",
  invalid_body: "That request was not in the expected shape.",
  forbidden: "Only owners can manage staff accounts.",
};

const INTEGRATION_ROWS: ReadonlyArray<{
  key: keyof Integrations;
  label: string;
  description: string;
  env: string;
}> = [
  {
    key: "database",
    label: "Clinic database",
    description: "Postgres connection backing pipelines, cases and patients",
    env: "DATABASE_URL",
  },
  {
    key: "telegram",
    label: "Telegram alerts",
    description: "Instant new-booking notifications to the clinic",
    env: "TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID",
  },
  {
    key: "webhook",
    label: "Webhook relay",
    description: "Make / n8n / GHL relay for WhatsApp or SMS follow-up",
    env: "LEAD_WEBHOOK_URL",
  },
  {
    key: "adminAuth",
    label: "Staff sign-in",
    description: "Dashboard access requires the admin session",
    env: "ADMIN_PASSWORD",
  },
  {
    key: "siteUrl",
    label: "Canonical site URL",
    description: "Used in alerts, metadata and sitemap",
    env: "NEXT_PUBLIC_SITE_URL",
  },
];

export default function SettingsPage() {
  const {
    status,
    settings,
    hours,
    requests,
    cases,
    patients,
    setHours,
    saveSettings,
    resetDemo,
    now,
  } = useClinic();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [integrations, setIntegrations] = useState<IntegrationState>("loading");
  const [audit, setAudit] = useState<AuditState>("loading");

  // Read-only integration status (booleans only — no secrets cross the wire).
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch("/api/admin/integrations", { cache: "no-store" });
        if (!response.ok) throw new Error(`status ${response.status}`);
        const data = (await response.json()) as Integrations;
        if (!cancelled) setIntegrations(data);
      } catch {
        if (!cancelled) setIntegrations("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const [staffState, setStaffState] = useState<StaffState>("loading");
  const [staffFormOpen, setStaffFormOpen] = useState(false);
  const [staffBusy, setStaffBusy] = useState(false);
  const [staffError, setStaffError] = useState<string | null>(null);
  const [resetTarget, setResetTarget] = useState<StaffView | null>(null);
  const [resetPassword, setResetPassword] = useState("");
  const [resetConfirm, setResetConfirm] = useState("");
  const [resetBusy, setResetBusy] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  const [staffDraft, setStaffDraft] = useState({
    username: "",
    displayName: "",
    password: "",
    role: "staff",
  });

  const loadStaff = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/staff", { cache: "no-store" });
      if (response.status === 403) {
        setStaffState("hidden");
        return;
      }
      if (!response.ok) {
        setStaffState("error");
        return;
      }
      const data = (await response.json()) as { staff?: StaffView[] };
      setStaffState(Array.isArray(data.staff) ? data.staff : []);
    } catch {
      setStaffState("error");
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadStaff();
  }, [loadStaff]);

  const submitStaff = async () => {
    setStaffBusy(true);
    setStaffError(null);
    try {
      const response = await fetch("/api/admin/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(staffDraft),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setStaffError(STAFF_ERROR[data.error ?? ""] ?? "Could not create that account.");
        return;
      }
      toast({
        title: "Staff account created",
        description: `${staffDraft.username} · ${staffDraft.role}`,
        tone: "success",
      });
      setStaffFormOpen(false);
      setStaffDraft({ username: "", displayName: "", password: "", role: "staff" });
      await loadStaff();
    } catch {
      setStaffError("Could not create that account. Check the connection.");
    } finally {
      setStaffBusy(false);
    }
  };

  const submitReset = async () => {
    if (!resetTarget) return;
    if (resetPassword !== resetConfirm) {
      setResetError("The two passwords do not match.");
      return;
    }
    setResetBusy(true);
    setResetError(null);
    try {
      const response = await fetch(`/api/admin/staff/${resetTarget.id}/password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: resetPassword }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setResetError(STAFF_ERROR[data.error ?? ""] ?? "Could not reset that password.");
        return;
      }
      toast({
        title: "Password reset",
        description: `${resetTarget.username} · share the new password privately`,
        tone: "success",
      });
      setResetTarget(null);
      setResetPassword("");
      setResetConfirm("");
    } catch {
      setResetError("Could not reset that password. Check the connection.");
    } finally {
      setResetBusy(false);
    }
  };

  const toggleStaff = async (member: StaffView) => {
    try {
      const response = await fetch(`/api/admin/staff/${member.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !member.active }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        toast({
          title: "Could not update account",
          description: STAFF_ERROR[data.error ?? ""] ?? "Try again.",
          tone: "warning",
        });
        return;
      }
      toast({
        title: member.active ? "Account disabled" : "Account enabled",
        description: member.username,
        tone: member.active ? "warning" : "success",
      });
      await loadStaff();
    } catch {
      toast({
        title: "Could not update account",
        description: "Check the connection.",
        tone: "warning",
      });
    }
  };

  const [auditFilter, setAuditFilter] = useState<AuditFilter>(DEFAULT_AUDIT_VIEW.filter);
  // Which collapsed group is opened, so a burst of changes can still be read.
  const [expandedAudit, setExpandedAudit] = useState<string | null>(null);
  // Older pages of the trail, appended as they load.
  const [auditOffset, setAuditOffset] = useState(0);
  const [auditHasMore, setAuditHasMore] = useState(false);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [exportingAudit, setExportingAudit] = useState(false);
  // Free-text search across reference, actor and detail, debounced so a
  // keystroke does not become a request.
  const [auditSearch, setAuditSearch] = useState(DEFAULT_AUDIT_VIEW.search);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  // Autocomplete values come from the whole trail, not the dozen rows on screen.
  const [auditSuggestions, setAuditSuggestions] = useState<AuditSuggestions | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch("/api/admin/audit/suggestions", { cache: "no-store" });
        if (!response.ok) return;
        const data = (await response.json()) as AuditSuggestions;
        if (!cancelled) {
          setAuditSuggestions({
            references: Array.isArray(data.references) ? data.references : [],
            actors: Array.isArray(data.actors) ? data.actors : [],
          });
        }
      } catch {
        // Suggestions are a convenience: the search works without them.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(auditSearch), 250);
    return () => window.clearTimeout(timer);
  }, [auditSearch]);

  // Restore the remembered filter and search after mount — never during render,
  // because the server cannot read localStorage and would mismatch hydration.
  useEffect(() => {
    const saved = parseAuditView(readJson<unknown>(STORAGE_KEYS.auditView, null));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAuditFilter(saved.filter);
    setAuditSearch(saved.search);
  }, []);

  useEffect(() => {
    writeJson(STORAGE_KEYS.auditView, { filter: auditFilter, search: auditSearch });
  }, [auditFilter, auditSearch]);

  // Operational audit feed (staff-only), narrowed by the filter chip and search.
  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAudit("loading");
    void (async () => {
      try {
        const params = new URLSearchParams({ limit: String(AUDIT_PAGE_SIZE) });
        if (auditFilter !== "all") params.set("entity", auditFilter);
        if (debouncedSearch.trim()) params.set("q", debouncedSearch.trim());
        const response = await fetch(`/api/admin/audit?${params.toString()}`, { cache: "no-store" });
        if (!response.ok) throw new Error(`status ${response.status}`);
        const data = (await response.json()) as { events?: AuditEventView[] };
        if (cancelled) return;
        const page = Array.isArray(data.events) ? data.events : [];
        setAudit(page);
        setAuditOffset(page.length);
        // A short page means the trail has run out.
        setAuditHasMore(page.length >= AUDIT_PAGE_SIZE);
        setExpandedAudit(null);
      } catch {
        if (!cancelled) setAudit("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [auditFilter, debouncedSearch]);

  /** Appends the next page of older activity to the feed. */
  const loadOlderAudit = useCallback(async () => {
    setLoadingOlder(true);
    try {
      const params = new URLSearchParams({
        limit: String(AUDIT_PAGE_SIZE),
        offset: String(auditOffset),
      });
      if (auditFilter !== "all") params.set("entity", auditFilter);
      if (debouncedSearch.trim()) params.set("q", debouncedSearch.trim());
      const response = await fetch(`/api/admin/audit?${params.toString()}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`status ${response.status}`);
      const data = (await response.json()) as { events?: AuditEventView[] };
      const page = Array.isArray(data.events) ? data.events : [];
      // `current` is a union with the loading/error sentinels, so spread only
      // the array case.
      setAudit((current) => [...(Array.isArray(current) ? current : []), ...page]);
      setAuditOffset((current) => current + page.length);
      setAuditHasMore(page.length >= AUDIT_PAGE_SIZE);
    } catch {
      setAuditHasMore(false);
    } finally {
      setLoadingOlder(false);
    }
  }, [auditFilter, auditOffset, debouncedSearch]);

  /**
   * Downloads the whole trail for the current filter, not just the first page.
   *
   * Pages through the endpoint 100 rows at a time until it runs out or the
   * ceiling is reached, then writes one file. The toast says how many rows were
   * written and whether the ceiling truncated them — a partial file that claims
   * to be complete is worse than none.
   */
  const exportAudit = useCallback(async () => {
    setExportingAudit(true);
    try {
      const rows: AuditExportRow[] = [];
      let truncated = false;

      while (rows.length < AUDIT_EXPORT_MAX_ROWS) {
        const params = new URLSearchParams({ limit: String(AUDIT_EXPORT_PAGE_SIZE) });
        if (auditFilter !== "all") params.set("entity", auditFilter);
        if (debouncedSearch.trim()) params.set("q", debouncedSearch.trim());
        if (rows.length > 0) params.set("offset", String(rows.length));

        const response = await fetch(`/api/admin/audit?${params.toString()}`, {
          cache: "no-store",
        });
        if (!response.ok) throw new Error("export_failed");
        const data = (await response.json()) as { events?: AuditExportRow[] };
        const page = Array.isArray(data.events) ? data.events : [];
        rows.push(...page);

        // A short page means the trail has run out.
        if (page.length < AUDIT_EXPORT_PAGE_SIZE) break;
        if (rows.length >= AUDIT_EXPORT_MAX_ROWS) truncated = true;
      }

      if (rows.length === 0) {
        toast({ title: "Nothing to export", description: "This filter has no activity yet.", tone: "info" });
        return;
      }

      const blob = new Blob([auditCsv(rows)], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = auditExportFilename(getIraqNow(now).dateKey, {
        filter: auditFilter,
        search: debouncedSearch,
      });
      anchor.click();
      URL.revokeObjectURL(url);

      toast({
        title: "Export ready",
        description: `${rows.length} event${rows.length === 1 ? "" : "s"} exported${
          truncated ? ` (capped at ${AUDIT_EXPORT_MAX_ROWS})` : ""
        }. Store the file securely.`,
        tone: "success",
      });
    } catch {
      toast({
        title: "Export failed",
        description: "The audit trail could not be read. Try again in a moment.",
        tone: "warning",
      });
    } finally {
      setExportingAudit(false);
    }
  }, [auditFilter, debouncedSearch, now, toast]);

  const [draft, setDraft] = useState<ClinicSettings>(settings);
  const [hoursDraft, setHoursDraft] = useState<DayHours[]>(() =>
    hours.map((entry) => ({ ...entry })),
  );
  const [confirmReset, setConfirmReset] = useState(false);

  const dirty = useMemo(
    () =>
      JSON.stringify(draft) !== JSON.stringify(settings) ||
      JSON.stringify(hoursDraft) !== JSON.stringify(hours),
    [draft, hours, hoursDraft, settings],
  );

  const sanitizedHours: DayHours[] = hoursDraft.map((entry) => {
    const complete = Boolean(entry.open && entry.close);
    return {
      day: entry.day,
      open: complete ? entry.open : null,
      close: complete ? entry.close : null,
    };
  });

  const invalidDay = sanitizedHours.find(
    (entry) => entry.open && entry.close && entry.close <= entry.open,
  );

  const preview = getClinicStatus(new Date(), hoursDraft);
  const todayKey = getIraqNow().dateKey;

  const update = <K extends keyof ClinicSettings>(key: K, value: ClinicSettings[K]) => {
    setDraft((previous) => ({ ...previous, [key]: value }));
  };

  const updateNotification = (key: keyof NotificationRules, value: boolean) => {
    setDraft((previous) => ({
      ...previous,
      notifications: { ...previous.notifications, [key]: value },
    }));
  };

  const updateDay = (day: DayKey, patch: Partial<DayHours>) => {
    setHoursDraft((previous) =>
      previous.map((entry) => (entry.day === day ? { ...entry, ...patch } : entry)),
    );
  };

  const toggleDay = (day: DayKey) => {
    const entry = hoursDraft.find((item) => item.day === day);
    if (!entry) return;
    if (entry.open && entry.close) {
      updateDay(day, { open: null, close: null });
    } else {
      updateDay(day, { open: "16:00", close: "19:30" });
    }
  };

  const discard = () => {
    setDraft(settings);
    setHoursDraft(hours.map((entry) => ({ ...entry })));
  };

  const save = () => {
    if (invalidDay) {
      toast({
        title: "Check clinic hours",
        description: `${DAY_LABELS[invalidDay.day].long}: the closing time must be after the opening time.`,
        tone: "warning",
      });
      return;
    }
    saveSettings(draft);
    setHours(sanitizedHours);
    setHoursDraft(sanitizedHours);
    toast({
      title: "Settings saved",
      description: "Clinic profile, opening hours and notification rules are updated.",
      tone: "success",
    });
  };

  const exportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      note: "Synthetic demo data — no real patient records.",
      settings: draft,
      hours: hoursDraft,
      requests,
      cases,
      patients,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `clinic-demo-export-${todayKey}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Demo data exported",
      description: "JSON file downloaded. Synthetic records only.",
      tone: "success",
    });
  };

  if (status === "loading") {
    return (
      <div className="space-y-5" aria-busy="true">
        <PageHeaderSkeleton />
        <div className="grid gap-4 lg:grid-cols-2">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="dash-card p-5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="mt-2 h-2.5 w-56" />
              <div className="mt-4 space-y-3">
                <Skeleton className="h-11 w-full rounded-dash-control" />
                <Skeleton className="h-11 w-full rounded-dash-control" />
                <Skeleton className="h-11 w-2/3 rounded-dash-control" />
              </div>
            </div>
          ))}
        </div>
        <span className="sr-only">Loading clinic settings…</span>
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-20 dash-fade-in">
      <PageHeader
        eyebrow="Configuration"
        title="Clinic settings"
        description="Profile, opening hours, notification rules and appearance. Hours changes update the live open/closed banner immediately."
        meta={
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-dash-surface-3 px-2.5 py-1 text-[11px] font-medium text-dash-muted">
              <Clock className="size-3" aria-hidden />
              Iraq time · GMT+3
            </span>
            <span className="text-[11px] text-dash-faint">Changes save to this browser</span>
          </>
        }
        actions={
          <Button onClick={save} disabled={!dirty}>
            <Save className="size-4" aria-hidden />
            Save changes
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Clinic profile"
            subtitle="How the clinic appears across the dashboard"
            icon={UserRound}
            tone="primary"
          />
          <CardBody className="space-y-3">
            <div>
              <label className={LABEL} htmlFor="doctor-name">Doctor</label>
              <input
                id="doctor-name"
                value={draft.doctorName}
                onChange={(event) => update("doctorName", event.target.value)}
                className={INPUT}
              />
            </div>
            <div>
              <label className={LABEL} htmlFor="credentials">Credentials</label>
              <input
                id="credentials"
                value={draft.credentials}
                onChange={(event) => update("credentials", event.target.value)}
                className={INPUT}
              />
              <p className={HINT}>Use only verified qualifications — no invented titles.</p>
            </div>
            <div>
              <label className={LABEL} htmlFor="role">Role</label>
              <input
                id="role"
                value={draft.role}
                onChange={(event) => update("role", event.target.value)}
                className={INPUT}
              />
            </div>
            <div>
              <label className={LABEL} htmlFor="hospital">Hospital</label>
              <div className="relative">
                <Building2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-dash-faint" aria-hidden />
                <input
                  id="hospital"
                  value={draft.hospital}
                  onChange={(event) => update("hospital", event.target.value)}
                  className={cx(INPUT, "pl-9")}
                />
              </div>
            </div>
            <div>
              <label className={LABEL} htmlFor="address">Address</label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-dash-faint" aria-hidden />
                <input
                  id="address"
                  value={draft.address}
                  onChange={(event) => update("address", event.target.value)}
                  className={cx(INPUT, "pl-9")}
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={LABEL} htmlFor="phone">Phone</label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-dash-faint" aria-hidden />
                  <input
                    id="phone"
                    value={draft.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    className={cx(INPUT, "pl-9")}
                    inputMode="tel"
                  />
                </div>
              </div>
              <div>
                <label className={LABEL} htmlFor="whatsapp">WhatsApp</label>
                <input
                  id="whatsapp"
                  value={draft.whatsapp}
                  onChange={(event) => update("whatsapp", event.target.value)}
                  className={INPUT}
                  inputMode="tel"
                />
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Clinic hours"
            subtitle="Saturday–Wednesday 16:00–19:30 · Thursday & Friday closed"
            icon={Clock}
            tone="sky"
            action={
              <span className="inline-flex items-center gap-1 rounded-full bg-dash-sky-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-dash-sky-ink">
                GMT+3
              </span>
            }
          />
          <CardBody className="space-y-2">
            {DAY_ORDER.map((day) => {
              const entry = hoursDraft.find((item) => item.day === day) ?? {
                day,
                open: null,
                close: null,
              };
              const open = Boolean(entry.open && entry.close);
              return (
                <div
                  key={day}
                  className={cx(
                    "flex flex-col gap-2 rounded-xl border p-2.5 sm:flex-row sm:items-center sm:justify-between",
                    open ? "border-dash-line bg-dash-surface" : "border-dash-line bg-dash-surface-2",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={cx(
                        "size-1.5 rounded-full",
                        open ? "bg-dash-emerald" : "bg-dash-line-strong",
                      )}
                      aria-hidden
                    />
                    <p className="w-20 text-[12px] font-semibold text-dash-ink-2">
                      {DAY_LABELS[day].long}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={open}
                      aria-label={`${DAY_LABELS[day].long} clinic open`}
                      onClick={() => toggleDay(day)}
                      className={cx(
                        "relative h-6 w-11 shrink-0 rounded-full transition-colors",
                        open ? "bg-dash-primary" : "bg-dash-line-strong",
                      )}
                    >
                      <span
                        className={cx(
                          "absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform",
                          open ? "translate-x-[22px]" : "translate-x-0.5",
                        )}
                      />
                    </button>
                    <input
                      type="time"
                      value={entry.open ?? "16:00"}
                      disabled={!open}
                      onChange={(event) => updateDay(day, { open: event.target.value })}
                      aria-label={`${DAY_LABELS[day].long} opening time`}
                      className="dash-tabular h-9 rounded-lg border border-dash-line bg-dash-surface px-2 text-[12px] text-dash-ink disabled:opacity-40"
                    />
                    <span className="text-[10.5px] text-dash-muted">to</span>
                    <input
                      type="time"
                      value={entry.close ?? "19:30"}
                      disabled={!open}
                      onChange={(event) => updateDay(day, { close: event.target.value })}
                      aria-label={`${DAY_LABELS[day].long} closing time`}
                      className="dash-tabular h-9 rounded-lg border border-dash-line bg-dash-surface px-2 text-[12px] text-dash-ink disabled:opacity-40"
                    />
                    <span
                      className={cx(
                        "w-12 text-[10px] font-semibold",
                        open ? "text-dash-emerald-ink" : "text-dash-faint",
                      )}
                    >
                      {open ? "Open" : "Closed"}
                    </span>
                  </div>
                </div>
              );
            })}

            <div className="mt-2 rounded-xl border border-dash-line bg-dash-surface-2 p-3">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-dash-muted">
                <Timer className="size-3" aria-hidden />
                Live preview
              </p>
              <p className="mt-1 text-[12px] font-medium text-dash-ink" suppressHydrationWarning>
                {preview.state === "open"
                  ? `Open now — closes at ${preview.closesAt}`
                  : `Closed — next clinic ${DAY_LABELS[preview.nextDay].long} ${formatDateKey(preview.nextDateKey, "short")} at ${preview.nextOpen} (in ${formatCountdown(preview.minutesUntil)})`}
              </p>
              {invalidDay ? (
                <p role="alert" className="mt-1 text-[10.5px] font-medium text-dash-rose-ink">
                  {DAY_LABELS[invalidDay.day].long}: closing time must be after opening time.
                </p>
              ) : null}
            </div>
            <p className={HINT}>
              Hours are stored in Iraq local time. The banner and KPI labels update as soon as you
              save.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Notification rules"
            subtitle="What the clinic team gets alerted about"
            icon={Bell}
            tone="amber"
          />
          <CardBody className="space-y-2">
            {NOTIFICATION_RULES.map((rule) => (
              <Toggle
                key={rule.key}
                checked={draft.notifications[rule.key]}
                onChange={(value) => updateNotification(rule.key, value)}
                label={rule.label}
                description={rule.description}
              />
            ))}
            <p className={HINT}>
              Demo only — no messages are sent. Emergency guidance is always shown regardless of
              quiet hours.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Live integrations"
            subtitle="What is actually connected — statuses only, never secrets"
            icon={Plug}
            tone="emerald"
          />
          <CardBody className="space-y-2">
            {integrations === "loading" ? (
              <p className="text-[12px] text-dash-muted">Checking integration status…</p>
            ) : integrations === "error" ? (
              <p className="text-[12px] text-dash-muted">
                Status unavailable — sign in as staff or check the deployment configuration.
              </p>
            ) : (
              INTEGRATION_ROWS.map((row) => {
                const connected = integrations[row.key];
                return (
                  <div
                    key={row.key}
                    className="flex items-start justify-between gap-3 rounded-xl border border-dash-line p-3"
                  >
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-[12px] font-semibold text-dash-ink">
                        <span
                          className={cx(
                            "size-1.5 shrink-0 rounded-full",
                            connected ? "bg-dash-emerald" : "bg-dash-faint",
                          )}
                          aria-hidden
                        />
                        {row.label}
                      </p>
                      <p className="mt-0.5 text-[10.5px] leading-relaxed text-dash-muted">
                        {row.description}
                      </p>
                      <p className="dash-tabular mt-1 text-[10px] text-dash-faint">{row.env}</p>
                    </div>
                    <span
                      className={cx(
                        "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                        connected
                          ? "bg-dash-emerald-soft text-dash-emerald-ink"
                          : "bg-dash-surface-3 text-dash-muted",
                      )}
                    >
                      {connected ? "Connected" : "Not set"}
                    </span>
                  </div>
                );
              })
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Recent activity"
            subtitle="Who changed what — pipeline, case and reminder updates"
            icon={History}
            tone="slate"
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => void exportAudit()}
                disabled={exportingAudit || audit === "loading" || audit === "error" || audit.length === 0}
                title="Download this filtered trail as CSV (up to 1000 rows)"
              >
                <Download className="size-3.5" aria-hidden />
                {exportingAudit ? "Exporting…" : "Export CSV"}
              </Button>
            }
          />
          <CardBody>
            <div className="mb-3">
              <label htmlFor="audit-search" className="sr-only">
                Search activity by reference, staff or detail
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-dash-faint"
                  aria-hidden
                />
                <input
                  id="audit-search"
                  type="search"
                  list="audit-search-options"
                  value={auditSearch}
                  onChange={(event) => setAuditSearch(event.target.value)}
                  placeholder="Search reference, staff or detail"
                  className={`${INPUT} h-9 pl-9 text-[12px]`}
                />
              </div>
              <datalist id="audit-search-options">
                {[
                  ...(auditSuggestions?.references ?? []),
                  ...(auditSuggestions?.actors ?? []),
                ].map((value) => (
                  <option key={value} value={value} />
                ))}
              </datalist>
            </div>
            <div
              role="group"
              aria-label="Filter activity by type"
              className="mb-3 flex flex-wrap gap-1.5"
            >
              {AUDIT_FILTERS.map((filter) => {
                const active = filter === auditFilter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAuditFilter(filter)}
                    className={cx(
                      "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                      active
                        ? "border-dash-primary-strong/40 bg-dash-primary-soft text-dash-primary-ink"
                        : "border-dash-line bg-dash-surface text-dash-muted hover:text-dash-ink",
                    )}
                  >
                    {AUDIT_FILTER_LABELS[filter]}
                  </button>
                );
              })}
            </div>
            {audit === "loading" ? (
              <p className="text-[12px] text-dash-muted">Loading activity…</p>
            ) : audit === "error" ? (
              <p className="text-[12px] text-dash-muted">
                Activity is available to signed-in staff once the clinic database is connected.
              </p>
            ) : audit.length === 0 ? (
              debouncedSearch.trim() ? (
                <EmptyState
                  variant="filtered"
                  compact
                  title={`No activity matches “${debouncedSearch.trim()}”`}
                  description="Try a shorter reference, a staff username, or clear the search to see everything again."
                  action={
                    <Button size="sm" variant="secondary" onClick={() => setAuditSearch("")}>
                      Clear search
                    </Button>
                  }
                />
              ) : auditFilter === "all" ? (
                <EmptyState
                  variant="first-run"
                  compact
                  title="No activity yet"
                  description="Stage changes, case updates, staff changes and reminder deliveries appear here as the team works."
                />
              ) : (
                <EmptyState
                  variant="filtered"
                  compact
                  title={`No ${AUDIT_FILTER_LABELS[auditFilter].toLowerCase()} activity yet`}
                  description={`Nothing has changed in ${AUDIT_FILTER_LABELS[auditFilter].toLowerCase()} since the trail started. Show everything to see the rest of the clinic's work.`}
                  action={
                    <Button size="sm" variant="secondary" onClick={() => setAuditFilter("all")}>
                      Show all activity
                    </Button>
                  }
                />
              )
            ) : (
              <ul className="divide-y divide-dash-line">
                {groupAuditEvents(audit).map((group) => (
                  <AuditRow
                    key={group.key}
                    group={group}
                    onExpand={() => setExpandedAudit((current) => (current === group.key ? null : group.key))}
                    expanded={expandedAudit === group.key}
                  />
                ))}
              </ul>
            )}
            {auditHasMore && audit !== "loading" && audit !== "error" ? (
              <div className="mt-3 flex justify-center">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => void loadOlderAudit()}
                  disabled={loadingOlder}
                >
                  {loadingOlder ? "Loading…" : "Load older activity"}
                </Button>
              </div>
            ) : null}
          </CardBody>
        </Card>

        {staffState !== "hidden" ? (
          <Card>
            <CardHeader
              title="Staff accounts"
              subtitle="Who can sign in to this dashboard"
              icon={Users}
              tone="sky"
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setStaffFormOpen(true)}
                  disabled={staffState === "loading"}
                >
                  <UserPlus className="size-3.5" aria-hidden />
                  Add staff
                </Button>
              }
            />
            <CardBody>
              {staffState === "loading" ? (
                <p className="text-[12px] text-dash-muted">Loading accounts…</p>
              ) : staffState === "error" ? (
                <p className="text-[12px] text-dash-muted">
                  Accounts are unavailable — sign in as an owner with the database connected.
                </p>
              ) : staffState.length === 0 ? (
                <p className="text-[12px] text-dash-muted">No staff accounts yet.</p>
              ) : (
                <ul className="divide-y divide-dash-line">
                  {staffState.map((member) => (
                    <li
                      key={member.id}
                      className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-dash-ink">
                          {member.displayName ?? member.username}
                          <span className="font-normal text-dash-muted"> · {member.username}</span>
                        </p>
                        <p className="mt-0.5 text-[10.5px] text-dash-muted">
                          {member.role} · {member.active ? "active" : "disabled"}
                        </p>
                        {member.events && member.events.length > 0 ? (
                          <AccountHistory staff={member} />
                        ) : null}
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setResetTarget(member);
                            setResetPassword("");
                            setResetConfirm("");
                            setResetError(null);
                          }}
                        >
                          <KeyRound className="size-3.5" aria-hidden />
                          Reset
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => void toggleStaff(member)}>
                          {member.active ? "Disable" : "Enable"}
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardBody>
          </Card>
        ) : null}

        <Card>
          <CardHeader
            title="Appearance"
            subtitle="Clinical white for daylight clinics, dark for night admin"
            icon={Palette}
            tone="violet"
          />
          <CardBody className="space-y-2">
            <div className="grid gap-2 sm:grid-cols-2">
              {(
                [
                  { key: "light", label: "Clinical white", description: "Crisp whites · high contrast" },
                  { key: "dark", label: "Clinical dark", description: "Deep slate · reduced glare" },
                ] as const
              ).map((option) => {
                const active = theme === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setTheme(option.key)}
                    aria-pressed={active}
                    className={cx(
                      "rounded-xl border p-2.5 text-left transition-colors",
                      active
                        ? "border-dash-primary/50 bg-dash-primary-soft/50"
                        : "border-dash-line bg-dash-surface hover:border-dash-line-strong",
                    )}
                  >
                    <div
                      className="h-16 rounded-lg border p-2"
                      style={{
                        background: option.key === "light" ? "#F8FAFC" : "#0B1220",
                        borderColor: option.key === "light" ? "#E2E8F0" : "rgba(255,255,255,0.1)",
                      }}
                      aria-hidden
                    >
                      <div className="flex gap-1.5">
                        <div
                          className="h-10 w-8 rounded"
                          style={{ background: option.key === "light" ? "#FFFFFF" : "#111827" }}
                        />
                        <div className="flex-1 space-y-1 pt-0.5">
                          <div className="h-2 w-2/3 rounded" style={{ background: "#0D9488" }} />
                          <div
                            className="h-1.5 w-full rounded"
                            style={{ background: option.key === "light" ? "#E2E8F0" : "rgba(255,255,255,0.12)" }}
                          />
                          <div
                            className="h-1.5 w-4/5 rounded"
                            style={{ background: option.key === "light" ? "#E2E8F0" : "rgba(255,255,255,0.12)" }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span>
                        <span className="block text-[11.5px] font-semibold text-dash-ink">
                          {option.label}
                        </span>
                        <span className="block text-[10px] text-dash-muted">{option.description}</span>
                      </span>
                      {active ? (
                        <span className="flex size-5 items-center justify-center rounded-full bg-dash-primary-strong text-dash-on-primary">
                          <Check className="size-3" aria-hidden />
                        </span>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className={HINT}>
              The theme is applied instantly and remembered on this device. Both palettes meet WCAG AA
              text contrast.
            </p>
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader
            title="Data & privacy"
            subtitle="This dashboard ships with synthetic records only"
            icon={Database}
            tone="rose"
          />
          <CardBody>
            <div className="grid gap-3 lg:grid-cols-2">
              <div className="rounded-xl border border-dash-line bg-dash-surface-2 p-3.5">
                <p className="text-[12px] font-semibold text-dash-ink">Export demo data</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-dash-muted">
                  Download a JSON snapshot of the current settings, hours, requests, cases and patient
                  directory. Synthetic data only.
                </p>
                <Button variant="secondary" size="sm" className="mt-2.5" onClick={exportData}>
                  <Download className="size-3.5" aria-hidden />
                  Export JSON
                </Button>
              </div>
              <div className="rounded-xl border border-dash-rose/25 bg-dash-rose-soft p-3.5">
                <p className="text-[12px] font-semibold text-dash-rose-ink">Reset demo data</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-dash-rose-ink/80">
                  Restores the original synthetic requests, cases, patients, hours and settings. Your
                  saved theme is kept.
                </p>
                <Button
                  variant="danger"
                  size="sm"
                  className="mt-2.5"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw className="size-3.5" aria-hidden />
                  Reset demo
                </Button>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-dash-line bg-dash-surface-2 p-3.5">
              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-dash-muted">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-dash-primary" aria-hidden />
                <span>
                  <strong className="font-semibold text-dash-ink-2">Clinical data policy:</strong> never
                  enter real patient names, lab results, imaging reports or full medical records into
                  this demo. Use the hospital record system for clinical documents. Patient identifiers
                  are masked by default throughout the dashboard.
                </span>
              </p>
            </div>
          </CardBody>
        </Card>
      </div>

      {dirty ? (
        <div className="sticky bottom-4 z-20">
          <div className="dash-card flex flex-wrap items-center justify-between gap-3 px-4 py-3 shadow-dash-pop">
            <p className="text-[12px] font-medium text-dash-ink">
              Unsaved changes
              <span className="ml-1.5 text-[11px] font-normal text-dash-muted">
                {invalidDay ? "· fix clinic hours before saving" : "· profile, hours or notifications"}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={discard}>
                Discard
              </Button>
              <Button size="sm" onClick={save}>
                <Save className="size-3.5" aria-hidden />
                Save changes
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <Dialog
        open={resetTarget !== null}
        onClose={() => {
          if (!resetBusy) setResetTarget(null);
        }}
        title={resetTarget ? `Reset password — ${resetTarget.username}` : "Reset password"}
        description="The new password is hashed immediately; it is never stored or shown again."
        footer={
          <div className="flex items-center justify-end gap-2">
            <Button variant="ghost" onClick={() => setResetTarget(null)} disabled={resetBusy}>
              Cancel
            </Button>
            <Button
              onClick={() => void submitReset()}
              disabled={
                resetBusy ||
                resetPassword.length < 12 ||
                resetPassword !== resetConfirm
              }
            >
              <KeyRound className="size-3.5" aria-hidden />
              {resetBusy ? "Resetting…" : "Reset password"}
            </Button>
          </div>
        }
      >
        <div className="space-y-3">
          <div>
            <label htmlFor="reset-password" className={LABEL}>
              New password
            </label>
            <input
              id="reset-password"
              type="password"
              value={resetPassword}
              onChange={(event) => setResetPassword(event.target.value)}
              className={INPUT}
              autoComplete="new-password"
            />
            <p className={HINT}>At least 12 characters.</p>
          </div>
          <div>
            <label htmlFor="reset-password-confirm" className={LABEL}>
              Repeat new password
            </label>
            <input
              id="reset-password-confirm"
              type="password"
              value={resetConfirm}
              onChange={(event) => setResetConfirm(event.target.value)}
              className={INPUT}
              autoComplete="new-password"
            />
          </div>
          {resetError ? (
            <p role="alert" className="rounded-xl border border-dash-rose/30 bg-dash-rose-soft px-3 py-2 text-[11.5px] text-dash-rose-ink">
              {resetError}
            </p>
          ) : null}
        </div>
      </Dialog>

      <Dialog
        open={staffFormOpen}
        onClose={() => {
          if (!staffBusy) setStaffFormOpen(false);
        }}
        title="Add a staff member"
        description="They sign in at /admin/login with these credentials."
        footer={
          <div className="flex items-center justify-end gap-2">
            <Button variant="ghost" onClick={() => setStaffFormOpen(false)} disabled={staffBusy}>
              Cancel
            </Button>
            <Button
              onClick={() => void submitStaff()}
              disabled={staffBusy || staffDraft.password.length < 12 || !staffDraft.username}
            >
              <UserPlus className="size-3.5" aria-hidden />
              {staffBusy ? "Creating…" : "Create account"}
            </Button>
          </div>
        }
      >
        <div className="space-y-3">
          <div>
            <label htmlFor="new-staff-username" className={LABEL}>
              Username
            </label>
            <input
              id="new-staff-username"
              value={staffDraft.username}
              onChange={(event) => setStaffDraft({ ...staffDraft, username: event.target.value })}
              className={INPUT}
              autoComplete="off"
              spellCheck={false}
              placeholder="nurse.ahmed"
            />
            <p className={HINT}>3–60 characters: a–z, 0–9, dot, underscore or hyphen.</p>
          </div>
          <div>
            <label htmlFor="new-staff-display" className={LABEL}>
              Display name (optional)
            </label>
            <input
              id="new-staff-display"
              value={staffDraft.displayName}
              onChange={(event) => setStaffDraft({ ...staffDraft, displayName: event.target.value })}
              className={INPUT}
              placeholder="Ahmed (reception)"
            />
          </div>
          <div>
            <label htmlFor="new-staff-password" className={LABEL}>
              Temporary password
            </label>
            <input
              id="new-staff-password"
              type="password"
              value={staffDraft.password}
              onChange={(event) => setStaffDraft({ ...staffDraft, password: event.target.value })}
              className={INPUT}
              autoComplete="new-password"
            />
            <p className={HINT}>
              At least 12 characters. Share it privately — there is no email reset yet.
            </p>
          </div>
          <div>
            <label htmlFor="new-staff-role" className={LABEL}>
              Role
            </label>
            <select
              id="new-staff-role"
              value={staffDraft.role}
              onChange={(event) => setStaffDraft({ ...staffDraft, role: event.target.value })}
              className={INPUT}
            >
              <option value="staff">Staff</option>
              <option value="owner">Owner — can manage accounts</option>
            </select>
          </div>
          {staffError ? (
            <p role="alert" className="rounded-xl border border-dash-rose/30 bg-dash-rose-soft px-3 py-2 text-[11.5px] text-dash-rose-ink">
              {staffError}
            </p>
          ) : null}
        </div>
      </Dialog>

      <Dialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset demo data?"
        description="This restores the original synthetic clinic state. It cannot be undone."
        footer={
          <div className="flex items-center justify-end gap-2">
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                resetDemo();
                setDraft(DEFAULT_SETTINGS);
                setHoursDraft(DEFAULT_CLINIC_HOURS.map((entry) => ({ ...entry })));
                setConfirmReset(false);
                toast({
                  title: "Demo data reset",
                  description: "Synthetic requests, cases, patients and hours restored.",
                  tone: "success",
                });
              }}
            >
              <RotateCcw className="size-3.5" aria-hidden />
              Reset demo
            </Button>
          </div>
        }
      >
        <p className="text-[12.5px] leading-relaxed text-dash-muted">
          Any requests you logged, stage changes and reminder toggles in this browser will be
          discarded. Theme preference is kept.
        </p>
      </Dialog>
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-dash-line p-3">
      <div className="min-w-0">
        <p className="text-[12px] font-semibold text-dash-ink">{label}</p>
        <p className="mt-0.5 text-[10.5px] leading-relaxed text-dash-muted">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cx(
          "relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-dash-primary" : "bg-dash-line-strong",
        )}
      >
        <span
          className={cx(
            "absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-[22px]" : "translate-x-0.5",
          )}
        />
      </button>
    </div>
  );
}

/**
 * Per-account change history.
 *
 * Same action vocabulary and ordering as the global audit feed, narrowed to one
 * account, with the detail line the feed keeps for every row.
 */
function AccountHistory({ staff }: { staff: StaffView }) {
  const events = staff.events ?? [];
  const latest = latestStaffEvent(events);
  if (!latest) return null;

  return (
    <details className="mt-1">
      <summary className="cursor-pointer text-[10.5px] font-semibold text-dash-primary-ink underline underline-offset-2">
        {events.length === 1 ? "1 account change" : `${events.length} account changes`}
        {" · last "}
        {formatRelativeTime(latest.at)}
      </summary>
      <ol className="mt-1 space-y-0.5 border-l border-dash-line pl-2">
        {events.map((event, index) => (
          <li key={`${staff.id}-event-${index}`} className="text-[10.5px] text-dash-muted">
            <span className="dash-tabular text-dash-faint">{formatRelativeTime(event.at)}</span>
            {" · "}
            {auditActionLabel(event.action)}
            {" · "}
            {event.actor}
            {event.detail ? (
              <>
                {" · "}
                <span className="text-dash-faint">{event.detail}</span>
              </>
            ) : null}
          </li>
        ))}
      </ol>
    </details>
  );
}

/**
 * One line of the audit feed.
 *
 * A group is a run of adjacent rows about the same entity and action; the newest
 * row is the headline and the rest sit behind a disclosure.
 */
function AuditRow({
  group,
  expanded,
  onExpand,
}: {
  group: AuditGroup<AuditEventView>;
  expanded: boolean;
  onExpand: () => void;
}) {
  const { newest, older, count } = group;

  return (
    <li className="flex items-start justify-between gap-3 py-2 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <p className="dash-tabular text-[12px] font-medium text-dash-ink">
          {entityHref(newest.entityType, newest.entityRef) ? (
            <Link
              href={entityHref(newest.entityType, newest.entityRef) as string}
              aria-label={entityLinkLabel(newest.entityType, newest.entityRef)}
              className="underline decoration-dash-line-strong underline-offset-2 hover:decoration-current"
            >
              {newest.entityRef}
            </Link>
          ) : (
            newest.entityRef
          )}
          {" · "}
          {auditActionLabel(newest.action)}
          <span className="font-normal text-dash-faint">{auditGroupSuffix(count)}</span>
        </p>
        <p className="mt-0.5 text-[10.5px] text-dash-muted">
          {newest.detail ?? "Updated"} · {newest.actor ?? "staff"}
        </p>
        {older.length > 0 ? (
          <>
            <button
              type="button"
              onClick={onExpand}
              aria-expanded={expanded}
              className="mt-1 text-[10.5px] font-semibold text-dash-primary-ink underline underline-offset-2"
            >
              {expanded ? "Hide earlier changes" : `Show ${older.length} earlier`}
            </button>
            {expanded ? (
              <ol className="mt-1 space-y-0.5 border-l border-dash-line pl-2">
                {older.map((event) => (
                  <li key={event.id} className="text-[10.5px] text-dash-muted">
                    <span className="dash-tabular text-dash-faint">
                      {formatRelativeTime(event.createdAt)}
                    </span>
                    {" · "}
                    {auditActionLabel(event.action)}
                    {event.detail ? (
                      <>
                        {" · "}
                        <span className="text-dash-faint">{event.detail}</span>
                      </>
                    ) : null}
                  </li>
                ))}
              </ol>
            ) : null}
          </>
        ) : null}
      </div>
      <span className="shrink-0 text-[10px] text-dash-faint">
        {formatRelativeTime(newest.createdAt)}
      </span>
    </li>
  );
}
