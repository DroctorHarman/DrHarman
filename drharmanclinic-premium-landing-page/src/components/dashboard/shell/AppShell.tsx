"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import { STORAGE_KEYS, readString, writeString } from "@/lib/dashboard/storage";
import { cx } from "@/lib/dashboard/cx";

import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Sidebar width is a browser-only preference; reading it post-mount keeps
    // server HTML deterministic (avoids a hydration mismatch).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCollapsed(readString(STORAGE_KEYS.sidebar) === "1");
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const toggleCollapse = useCallback(() => {
    setCollapsed((current) => {
      const next = !current;
      writeString(STORAGE_KEYS.sidebar, next ? "1" : "0");
      return next;
    });
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <div className="dash-root flex min-h-dvh">
      <a
        href="#clinic-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-dash-control focus:bg-dash-primary-strong focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-dash-on-primary"
      >
        Skip to clinic content
      </a>

      <div className="sticky top-0 hidden h-dvh shrink-0 lg:block">
        <Sidebar collapsed={collapsed} onToggleCollapse={toggleCollapse} />
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-nav"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <button
              type="button"
              aria-label="Close navigation"
              onClick={closeMobile}
              className="absolute inset-0 h-full w-full bg-slate-950/45 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Clinic navigation"
              className="absolute inset-y-0 left-0 w-[280px] max-w-[86vw] shadow-dash-pop"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            >
              <Sidebar mobile onNavigate={closeMobile} />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setMobileOpen(true)} />
        <main
          id="clinic-main"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1500px] flex-1 px-4 pb-16 pt-5 focus:outline-none sm:px-6 lg:px-8"
        >
          {children}
        </main>
        <footer className="border-t border-dash-line px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1500px] flex-col gap-1 text-[10.5px] text-dash-faint sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-dash-emerald" aria-hidden />
              Synthetic demo data · no real patient records
            </p>
            <p className={cx("dash-tabular")}>
              Dr. Harman Saber Nanekeli · CMC Private Hospital, Erbil · +964 750 357 7951
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
