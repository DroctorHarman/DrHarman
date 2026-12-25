import {
  Activity,
  BellRing,
  CalendarDays,
  LayoutDashboard,
  Scissors,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavChild = {
  href: string;
  label: string;
};

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  children?: NavChild[];
  badge?: "pending" | "followups" | "reminders";
};

/** What a badge chip is counting, plus anything that makes it urgent. */
export type NavBadgeContext = {
  count: number;
  /** Requests past the stale threshold — only meaningful for the pending badge. */
  overdue?: number;
};

/**
 * Accessible wording for a nav badge. The visible chip is a bare number, which
 * reads as noise out of context, so each kind names itself — and the pending
 * badge says how much of its count has been sitting too long.
 */
export const NAV_BADGE_LABELS: Record<
  NonNullable<NavItem["badge"]>,
  (context: NavBadgeContext) => string
> = {
  pending: ({ count, overdue = 0 }) =>
    `${count} pending confirmation${count === 1 ? "" : "s"}${
      overdue > 0 ? `, ${overdue} overdue` : ""
    }`,
  followups: ({ count, overdue = 0 }) =>
    `${count} follow-up${count === 1 ? "" : "s"} due within 7 days${
      overdue > 0 ? `, ${overdue} overdue` : ""
    }`,
  reminders: ({ count }) => `${count} reminder${count === 1 ? "" : "s"} waiting`,
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Workspace",
    items: [
      { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
      { href: "/ops", label: "Operations health", icon: BellRing, badge: "reminders" },
      { href: "/appointments", label: "Appointments", icon: CalendarDays, badge: "pending" },
      {
        href: "/procedures",
        label: "Procedures & Endoscopy",
        icon: Scissors,
        children: [
          { href: "/procedures/laparoscopic", label: "Laparoscopic" },
          { href: "/procedures/endoscopy", label: "Endoscopy" },
          { href: "/procedures/bariatric", label: "Bariatric" },
          { href: "/procedures/thyroid", label: "Thyroid" },
          { href: "/procedures/breast", label: "Breast" },
          { href: "/procedures/colorectal", label: "Colorectal" },
        ],
      },
      { href: "/patients", label: "Patients", icon: Users, badge: "followups" },
    ],
  },
  {
    label: "Insights",
    items: [{ href: "/conditions", label: "Conditions analytics", icon: Activity }],
  },
  {
    label: "Clinic",
    items: [{ href: "/settings", label: "Settings", icon: Settings }],
  },
];

export type RouteMeta = {
  title: string;
  eyebrow: string;
};

const ROUTE_META: { prefix: string; meta: RouteMeta }[] = [
  { prefix: "/dashboard", meta: { title: "Clinic overview", eyebrow: "Operations" } },
  { prefix: "/ops", meta: { title: "Operations health", eyebrow: "Reminder queue" } },
  { prefix: "/appointments", meta: { title: "Appointment requests", eyebrow: "Booking pipeline" } },
  { prefix: "/procedures", meta: { title: "Procedures & endoscopy", eyebrow: "Case registry" } },
  { prefix: "/patients", meta: { title: "Patient directory", eyebrow: "Follow-up" } },
  { prefix: "/conditions", meta: { title: "Conditions analytics", eyebrow: "Patient education" } },
  { prefix: "/settings", meta: { title: "Clinic settings", eyebrow: "Configuration" } },
];

export function getRouteMeta(pathname: string): RouteMeta {
  const match = ROUTE_META.find((entry) => pathname.startsWith(entry.prefix));
  return match?.meta ?? { title: "Clinic operations", eyebrow: "Dr. Harman" };
}
