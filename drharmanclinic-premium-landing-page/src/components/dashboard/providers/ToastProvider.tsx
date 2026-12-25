"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { cx } from "@/lib/dashboard/cx";

type ToastTone = "success" | "info" | "warning";

export type ToastInput = {
  title: string;
  description?: string;
  tone?: ToastTone;
};

type ToastRecord = ToastInput & { id: number };

type ToastContextValue = {
  toast: (input: ToastInput) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const TONE_STYLES: Record<ToastTone, { wrap: string; icon: string }> = {
  success: {
    wrap: "border-dash-emerald/30 bg-dash-surface",
    icon: "bg-dash-emerald-soft text-dash-emerald-ink",
  },
  info: {
    wrap: "border-dash-sky/30 bg-dash-surface",
    icon: "bg-dash-sky-soft text-dash-sky-ink",
  },
  warning: {
    wrap: "border-dash-amber/30 bg-dash-surface",
    icon: "bg-dash-amber-soft text-dash-amber-ink",
  },
};

const TONE_ICON: Record<ToastTone, typeof Info> = {
  success: CheckCircle2,
  info: Info,
  warning: TriangleAlert,
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const timers = useRef<number[]>([]);
  const counter = useRef(0);
  const reduceMotion = useReducedMotion();

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (input: ToastInput) => {
      counter.current += 1;
      const id = counter.current;
      setToasts((prev) => [...prev.slice(-2), { ...input, id }]);
      const timer = window.setTimeout(() => dismiss(id), 4200);
      timers.current.push(timer);
    },
    [dismiss],
  );

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[90] flex flex-col items-end gap-2 sm:inset-x-auto sm:right-5 sm:bottom-5"
      >
        <AnimatePresence initial={false}>
          {toasts.map((item) => {
            const tone = item.tone ?? "success";
            const styles = TONE_STYLES[tone];
            const Icon = TONE_ICON[tone];
            return (
              <motion.div
                key={item.id}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                className={cx(
                  "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-dash-control border p-3.5 shadow-dash-pop",
                  styles.wrap,
                )}
              >
                <span
                  className={cx(
                    "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full",
                    styles.icon,
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-dash-ink">{item.title}</p>
                  {item.description ? (
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-dash-muted">
                      {item.description}
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  className="rounded-md p-1 text-dash-faint transition-colors hover:bg-dash-surface-3 hover:text-dash-ink"
                  aria-label="Dismiss notification"
                >
                  <X className="size-3.5" aria-hidden />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside <ToastProvider>");
  return context;
}
