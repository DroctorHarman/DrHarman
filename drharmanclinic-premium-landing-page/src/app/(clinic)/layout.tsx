import { MotionConfig } from "framer-motion";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { AppShell } from "@/components/dashboard/shell/AppShell";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { ClinicProvider } from "@/components/dashboard/providers/ClinicProvider";
import { ToastProvider } from "@/components/dashboard/providers/ToastProvider";
import {
  THEME_BOOT_SCRIPT,
  ThemeProvider,
} from "@/components/dashboard/theme/ThemeProvider";
import "@/styles/dashboard-tokens.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Clinic Operations — Dr. Harman Saber Nanekeli",
  description:
    "Clinical practice and patient operations dashboard for Dr. Harman Saber Nanekeli, CMC Private Hospital, Erbil. Synthetic demo data only.",
  robots: { index: false, follow: false, nocache: true },
};

/**
 * The dashboard lives in a route group so its URLs stay exactly as specified
 * (`/dashboard`, `/appointments`, `/procedures`, `/patients`, `/conditions`,
 * `/settings`) without polluting the public `[lang]` site tree.
 */
export default async function ClinicLayout({ children }: { children: ReactNode }) {
  // Fail-closed in production: once ADMIN_PASSWORD is set, the dashboard
  // requires the same staff session as /admin. Local/demo mode (no password
  // configured) stays open so the synthetic preview remains usable.
  if (isAdminConfigured() && !(await isAdminAuthenticated())) {
    redirect("/admin/login?next=%2Fdashboard");
  }

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      <ThemeProvider>
        <ClinicProvider>
          <ToastProvider>
            <MotionConfig reducedMotion="user">
              <AppShell>{children}</AppShell>
            </MotionConfig>
          </ToastProvider>
        </ClinicProvider>
      </ThemeProvider>
    </>
  );
}
