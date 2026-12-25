"use client";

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

import {
  DEFAULT_CLINIC_HOURS,
  getIraqNow,
  type DayHours,
} from "@/lib/dashboard/clinic-hours";
import { createMockClinicData } from "@/lib/dashboard/mock-data";
import {
  caseStageEndpoint,
  rowsToCases,
  stagePatchBody,
  type CaseRow,
} from "@/lib/dashboard/case-sync";
import {
  patientEndpoint,
  rowsToPatients,
  type PatientDbRow,
} from "@/lib/dashboard/patient-sync";
import { rowsToRequests, stageEndpoint, type PipelineRow } from "@/lib/dashboard/pipeline-sync";
import {
  DEFAULT_SETTINGS,
  type ClinicSettings,
  type NewRequestInput,
} from "@/lib/dashboard/settings";
import { STORAGE_KEYS, readJson, removeKey, writeJson } from "@/lib/dashboard/storage";
import {
  NEXT_REQUEST_STATUS,
  NEXT_STAGE_STATE,
  type AppointmentRequest,
  type CaseStageKey,
  type ClinicData,
  type Patient,
  type RequestStatus,
  type ScheduleAppointment,
  type StageState,
  type SurgicalCase,
} from "@/lib/dashboard/types";

export type LoadStatus = "loading" | "ready" | "error";
export type DemoMode = "default" | "empty" | "error";
export type SyncMode = "local" | "server";

type ClinicState = {
  requests: AppointmentRequest[];
  schedule: ScheduleAppointment[];
  cases: SurgicalCase[];
  patients: Patient[];
  hours: DayHours[];
  settings: ClinicSettings;
};

type StoredState = ClinicState & { savedAt: string };

type ClinicContextValue = ClinicState & {
  status: LoadStatus;
  demo: DemoMode;
  /** `server` when real appointment rows were loaded; `local` for the demo shell. */
  syncMode: SyncMode;
  /** Set when a stage write failed and was rolled back. */
  syncError: string | null;
  clearSyncError: () => void;
  /** `server` when real case rows were loaded; `local` for the demo shell. */
  caseSyncMode: SyncMode;
  caseSyncError: string | null;
  clearCaseSyncError: () => void;
  /** `server` when real patient rows were loaded; `local` for the demo shell. */
  patientSyncMode: SyncMode;
  patientSyncError: string | null;
  clearPatientSyncError: () => void;
  now: Date;
  reload: () => void;
  advanceRequest: (id: string) => void;
  setRequestStatus: (id: string, status: RequestStatus) => void;
  addRequest: (input: NewRequestInput) => AppointmentRequest;
  setCaseStage: (caseId: string, stage: CaseStageKey, value: StageState) => void;
  cycleCaseStage: (caseId: string, stage: CaseStageKey) => void;
  moveCaseStage: (caseId: string, stage: CaseStageKey, state: StageState) => void;
  toggleReminder: (patientId: string) => void;
  setHours: (hours: DayHours[]) => void;
  saveSettings: (settings: ClinicSettings) => void;
  resetDemo: () => void;
};

const ClinicContext = createContext<ClinicContextValue | null>(null);

const NEXT_STAGE = NEXT_STAGE_STATE;

function buildInitialState(now: Date): ClinicState {
  const data: ClinicData = createMockClinicData(now);
  return {
    ...data,
    hours: DEFAULT_CLINIC_HOURS.map((entry) => ({ ...entry })),
    settings: { ...DEFAULT_SETTINGS, notifications: { ...DEFAULT_SETTINGS.notifications } },
  };
}

function normalizeStored(stored: StoredState, fallback: ClinicState): ClinicState {
  return {
    requests: Array.isArray(stored.requests) ? stored.requests : fallback.requests,
    schedule: Array.isArray(stored.schedule) ? stored.schedule : fallback.schedule,
    cases: Array.isArray(stored.cases) ? stored.cases : fallback.cases,
    patients: Array.isArray(stored.patients) ? stored.patients : fallback.patients,
    hours:
      Array.isArray(stored.hours) && stored.hours.length === 7 ? stored.hours : fallback.hours,
    settings: {
      ...fallback.settings,
      ...stored.settings,
      notifications: {
        ...fallback.settings.notifications,
        ...(stored.settings?.notifications ?? {}),
      },
    },
  };
}

export function ClinicProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ClinicState>(() => buildInitialState(new Date()));
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [demo, setDemo] = useState<DemoMode>("default");
  const [now, setNow] = useState<Date>(() => new Date());
  const [syncMode, setSyncMode] = useState<SyncMode>("local");
  const [syncError, setSyncError] = useState<string | null>(null);
  const [caseSyncMode, setCaseSyncMode] = useState<SyncMode>("local");
  const [caseSyncError, setCaseSyncError] = useState<string | null>(null);
  const [patientSyncMode, setPatientSyncMode] = useState<SyncMode>("local");
  const [patientSyncError, setPatientSyncError] = useState<string | null>(null);
  const hydratedRef = useRef(false);
  const requestsRef = useRef<AppointmentRequest[]>([]);
  const casesRef = useRef<SurgicalCase[]>([]);
  const patientsRef = useRef<Patient[]>([]);
  const reloadTimer = useRef<number | null>(null);

  // Simulated async load + optional demo states (?demo=empty | ?demo=error).
  // Browser-only hydration: stored clinic state and the demo flag must be read
  // after mount so server HTML matches the first client render.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("demo");
    const mode: DemoMode = requested === "empty" || requested === "error" ? requested : "default";
    setDemo(mode);

    if (mode === "error") {
      hydratedRef.current = true;
      setStatus("error");
      return;
    }

    if (mode === "empty") {
      setState((prev) => ({ ...prev, requests: [], schedule: [], cases: [], patients: [] }));
      hydratedRef.current = true;
      setStatus("ready");
      return;
    }

    const stored = readJson<StoredState | null>(STORAGE_KEYS.state, null);
    if (stored && stored.savedAt === getIraqNow().dateKey) {
      setState((prev) => normalizeStored(stored, prev));
    }
    hydratedRef.current = true;

    const timer = window.setTimeout(() => setStatus("ready"), 520);
    return () => window.clearTimeout(timer);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Persist the working state for the current clinic day only.
  useEffect(() => {
    if (!hydratedRef.current || demo !== "default") return;
    writeJson(STORAGE_KEYS.state, { ...state, savedAt: getIraqNow().dateKey });
  }, [state, demo]);

  // Shared clock for live status + countdowns (30s is plenty for minute labels).
  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(interval);
  }, []);

  // Keep the latest requests readable from callbacks without re-creating them.
  useEffect(() => {
    requestsRef.current = state.requests;
    casesRef.current = state.cases;
    patientsRef.current = state.patients;
  }, [state.requests, state.cases, state.patients]);

  // Real pipeline: when a staff session exists, `/api/appointments` returns the
  // clinic's own rows and they become authoritative for the appointment board.
  // Unauthenticated (demo/preview) calls return 401 and the synthetic shell stays.
  useEffect(() => {
    if (demo !== "default" || status !== "ready") return;
    if (typeof fetch !== "function") return;

    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch("/api/appointments", { cache: "no-store" });
        if (cancelled) return;
        if (!response.ok) {
          setSyncMode("local");
          return;
        }
        const payload = (await response.json()) as { appointments?: PipelineRow[] };
        const rows = Array.isArray(payload.appointments) ? payload.appointments : [];
        if (cancelled) return;
        if (rows.length === 0) {
          setSyncMode("local");
          return;
        }
        setState((prev) => ({ ...prev, requests: rowsToRequests(rows) }));
        setSyncMode("server");
      } catch {
        if (!cancelled) setSyncMode("local");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [demo, status]);

  // Same pattern for the case registry: real rows win when a session exists.
  useEffect(() => {
    if (demo !== "default" || status !== "ready") return;
    if (typeof fetch !== "function") return;

    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch("/api/admin/cases", { cache: "no-store" });
        if (cancelled) return;
        if (!response.ok) {
          setCaseSyncMode("local");
          return;
        }
        const payload = (await response.json()) as { cases?: CaseRow[] };
        const rows = Array.isArray(payload.cases) ? payload.cases : [];
        if (cancelled) return;
        if (rows.length === 0) {
          setCaseSyncMode("local");
          return;
        }
        setState((prev) => ({ ...prev, cases: rowsToCases(rows) }));
        setCaseSyncMode("server");
      } catch {
        if (!cancelled) setCaseSyncMode("local");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [demo, status]);

  // Patient directory: real rows replace the synthetic list when signed in.
  useEffect(() => {
    if (demo !== "default" || status !== "ready") return;
    if (typeof fetch !== "function") return;

    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch("/api/admin/patients", { cache: "no-store" });
        if (cancelled) return;
        if (!response.ok) {
          setPatientSyncMode("local");
          return;
        }
        const payload = (await response.json()) as { patients?: PatientDbRow[] };
        const rows = Array.isArray(payload.patients) ? payload.patients : [];
        if (cancelled) return;
        if (rows.length === 0) {
          setPatientSyncMode("local");
          return;
        }
        setState((prev) => ({ ...prev, patients: rowsToPatients(rows) }));
        setPatientSyncMode("server");
      } catch {
        if (!cancelled) setPatientSyncMode("local");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [demo, status]);

  useEffect(
    () => () => {
      if (reloadTimer.current) window.clearTimeout(reloadTimer.current);
    },
    [],
  );

  const reload = useCallback(() => {
    setStatus("loading");
    if (reloadTimer.current) window.clearTimeout(reloadTimer.current);
    reloadTimer.current = window.setTimeout(() => setStatus("ready"), 620);
  }, []);

  const persistStage = useCallback(
    async (id: string, next: RequestStatus, previous: RequestStatus) => {
      const endpoint = stageEndpoint(id);
      // Synthetic demo request: local state is the only store.
      if (!endpoint) return;
      try {
        const response = await fetch(endpoint, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: next }),
        });
        if (!response.ok) throw new Error(`stage update failed (${response.status})`);
        setSyncError(null);
      } catch {
        // Roll back: the board must never show a stage the server rejected.
        setState((prev) => ({
          ...prev,
          requests: prev.requests.map((request) =>
            request.id === id ? { ...request, status: previous } : request,
          ),
        }));
        setSyncError(
          "That stage change was not saved, so it has been rolled back. Check the connection and try again.",
        );
      }
    },
    [],
  );

  const setRequestStatus = useCallback(
    (id: string, next: RequestStatus) => {
      const current = requestsRef.current.find((request) => request.id === id);
      if (!current || current.status === next) return;
      setState((prev) => ({
        ...prev,
        requests: prev.requests.map((request) =>
          request.id === id ? { ...request, status: next } : request,
        ),
      }));
      void persistStage(id, next, current.status);
    },
    [persistStage],
  );

  const advanceRequest = useCallback(
    (id: string) => {
      const current = requestsRef.current.find((request) => request.id === id);
      if (!current) return;
      setRequestStatus(id, NEXT_REQUEST_STATUS[current.status]);
    },
    [setRequestStatus],
  );

  const addRequest = useCallback((input: NewRequestInput) => {
    const request: AppointmentRequest = {
      id: `REQ-${String(Date.now()).slice(-5)}`,
      patientId: `PT-${String(Date.now()).slice(-4)}`,
      patientName: input.patientName.trim(),
      phone: input.phone.trim(),
      condition: input.condition,
      note: input.note.trim(),
      preferredDateKey: input.preferredDateKey,
      preferredTime: input.preferredTime,
      status: "new",
      receivedAt: new Date().toISOString(),
      channel: input.channel,
      urgency: "routine",
    };
    setState((prev) => ({ ...prev, requests: [request, ...prev.requests] }));
    return request;
  }, []);

  const persistCaseStage = useCallback(
    async (caseId: string, stage: CaseStageKey, value: StageState, previous: StageState) => {
      const endpoint = caseStageEndpoint(caseId);
      if (!endpoint) return;
      try {
        const response = await fetch(endpoint, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(stagePatchBody(stage, value)),
        });
        if (!response.ok) throw new Error(`stage update failed (${response.status})`);
        setCaseSyncError(null);
      } catch {
        // Roll back so the theatre board never shows an unsaved stage.
        setState((prev) => ({
          ...prev,
          cases: prev.cases.map((item) =>
            item.id === caseId
              ? { ...item, stages: { ...item.stages, [stage]: previous } }
              : item,
          ),
        }));
        setCaseSyncError(
          "That case update was not saved, so it has been rolled back. Check the connection and try again.",
        );
      }
    },
    [],
  );

  const setCaseStage = useCallback(
    (caseId: string, stage: CaseStageKey, value: StageState) => {
      const current = casesRef.current.find((item) => item.id === caseId);
      if (!current || current.stages[stage] === value) return;
      const previous = current.stages[stage];
      setState((prev) => ({
        ...prev,
        cases: prev.cases.map((item) =>
          item.id === caseId
            ? { ...item, stages: { ...item.stages, [stage]: value } }
            : item,
        ),
      }));
      void persistCaseStage(caseId, stage, value, previous);
    },
    [persistCaseStage],
  );

  const moveCaseStage = useCallback(
    (caseId: string, stage: CaseStageKey, state: StageState) => {
      setCaseStage(caseId, stage, state);
    },
    [setCaseStage],
  );

  const cycleCaseStage = useCallback(
    (caseId: string, stage: CaseStageKey) => {
      const current = casesRef.current.find((item) => item.id === caseId);
      if (!current) return;
      setCaseStage(caseId, stage, NEXT_STAGE[current.stages[stage]]);
    },
    [setCaseStage],
  );

  const persistReminder = useCallback(async (patientId: string, enabled: boolean) => {
    const endpoint = patientEndpoint(patientId);
    if (!endpoint) return;
    try {
      const response = await fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reminderEnabled: enabled }),
      });
      if (!response.ok) throw new Error(`reminder update failed (${response.status})`);
      setPatientSyncError(null);
    } catch {
      // Roll back so the toggle reflects what was actually saved.
      setState((prev) => ({
        ...prev,
        patients: prev.patients.map((patient) =>
          patient.id === patientId ? { ...patient, reminderEnabled: !enabled } : patient,
        ),
      }));
      setPatientSyncError(
        "That reminder change was not saved, so it has been rolled back. Check the connection and try again.",
      );
    }
  }, []);

  const toggleReminder = useCallback(
    (patientId: string) => {
      const current = patientsRef.current.find((patient) => patient.id === patientId);
      if (!current) return;
      const next = !current.reminderEnabled;
      setState((prev) => ({
        ...prev,
        patients: prev.patients.map((patient) =>
          patient.id === patientId ? { ...patient, reminderEnabled: next } : patient,
        ),
      }));
      void persistReminder(patientId, next);
    },
    [persistReminder],
  );

  const setHours = useCallback((hours: DayHours[]) => {
    setState((prev) => ({ ...prev, hours: hours.map((entry) => ({ ...entry })) }));
  }, []);

  const saveSettings = useCallback((settings: ClinicSettings) => {
    setState((prev) => ({
      ...prev,
      settings: { ...settings, notifications: { ...settings.notifications } },
    }));
  }, []);

  const resetDemo = useCallback(() => {
    removeKey(STORAGE_KEYS.state);
    setState(buildInitialState(new Date()));
    setDemo("default");
    setStatus("ready");
    setSyncMode("local");
    setSyncError(null);
    setCaseSyncMode("local");
    setCaseSyncError(null);
    setPatientSyncMode("local");
    setPatientSyncError(null);
    setNow(new Date());
  }, []);

  const clearSyncError = useCallback(() => setSyncError(null), []);
  const clearCaseSyncError = useCallback(() => setCaseSyncError(null), []);
  const clearPatientSyncError = useCallback(() => setPatientSyncError(null), []);

  const value = useMemo<ClinicContextValue>(
    () => ({
      ...state,
      status,
      demo,
      syncMode,
      syncError,
      clearSyncError,
      caseSyncMode,
      caseSyncError,
      clearCaseSyncError,
      patientSyncMode,
      patientSyncError,
      clearPatientSyncError,
      now,
      reload,
      advanceRequest,
      setRequestStatus,
      addRequest,
      setCaseStage,
      cycleCaseStage,
      moveCaseStage,
      toggleReminder,
      setHours,
      saveSettings,
      resetDemo,
    }),
    [
      state,
      status,
      demo,
      syncMode,
      syncError,
      clearSyncError,
      caseSyncMode,
      caseSyncError,
      clearCaseSyncError,
      patientSyncMode,
      patientSyncError,
      clearPatientSyncError,
      now,
      reload,
      advanceRequest,
      setRequestStatus,
      addRequest,
      setCaseStage,
      cycleCaseStage,
      moveCaseStage,
      toggleReminder,
      setHours,
      saveSettings,
      resetDemo,
    ],
  );

  return <ClinicContext.Provider value={value}>{children}</ClinicContext.Provider>;
}

export function useClinic(): ClinicContextValue {
  const context = useContext(ClinicContext);
  if (!context) throw new Error("useClinic must be used inside <ClinicProvider>");
  return context;
}
