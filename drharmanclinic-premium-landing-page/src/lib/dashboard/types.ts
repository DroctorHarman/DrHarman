/**
 * Domain types for the clinical operations dashboard.
 * All patient data shipped in this app is synthetic / anonymised — never real
 * medical records. IDs are masked in the UI by design (see lib/format).
 */

export const CONDITION_KEYS = [
  "gallbladder",
  "hernia",
  "colorectal",
  "thyroid",
  "breast",
  "bariatric",
  "ogd",
  "colonoscopy",
  "unsure",
] as const;

export type ConditionKey = (typeof CONDITION_KEYS)[number];

export type Tone =
  | "primary"
  | "sky"
  | "indigo"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "slate";

export type ConditionMeta = {
  label: string;
  short: string;
  /** CSS custom property used for dots, bars and chart series. */
  color: string;
  tone: Tone;
  /** Used by the conditions analytics page. */
  family: "surgery" | "endoscopy" | "unsure";
};

export const CONDITION_META: Record<ConditionKey, ConditionMeta> = {
  gallbladder: {
    label: "Gallbladder & Bile Duct",
    short: "Gallbladder",
    color: "var(--color-dash-primary)",
    tone: "primary",
    family: "surgery",
  },
  hernia: {
    label: "Hernia Repair",
    short: "Hernia",
    color: "var(--color-dash-indigo)",
    tone: "indigo",
    family: "surgery",
  },
  colorectal: {
    label: "Colorectal & Laser Proctology",
    short: "Colorectal",
    color: "var(--color-dash-violet)",
    tone: "violet",
    family: "surgery",
  },
  thyroid: {
    label: "Thyroid & Parathyroid",
    short: "Thyroid",
    color: "var(--color-dash-amber)",
    tone: "amber",
    family: "surgery",
  },
  breast: {
    label: "Breast Surgery",
    short: "Breast",
    color: "var(--color-dash-rose)",
    tone: "rose",
    family: "surgery",
  },
  bariatric: {
    label: "Weight-Loss Surgery",
    short: "Weight-loss",
    color: "var(--color-dash-emerald)",
    tone: "emerald",
    family: "surgery",
  },
  ogd: {
    label: "OGD (Upper Endoscopy)",
    short: "OGD",
    color: "var(--color-dash-sky)",
    tone: "sky",
    family: "endoscopy",
  },
  colonoscopy: {
    label: "Colonoscopy",
    short: "Colonoscopy",
    color: "var(--color-dash-sky)",
    tone: "sky",
    family: "endoscopy",
  },
  unsure: {
    label: "Not sure what I need",
    short: "Not sure",
    color: "var(--color-dash-slate-ink)",
    tone: "slate",
    family: "unsure",
  },
};

export const REQUEST_STATUSES = [
  "new",
  "reviewed",
  "callback",
  "confirmed",
  "completed",
  "no_show",
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const REQUEST_STATUS_META: Record<
  RequestStatus,
  { label: string; short: string; tone: Tone; description: string }
> = {
  new: {
    label: "New",
    short: "New",
    tone: "amber",
    description: "Received from the website, WhatsApp or phone — not yet read.",
  },
  reviewed: {
    label: "Reviewed",
    short: "Reviewed",
    tone: "sky",
    description: "Clinic has read the request and checked the clinical fit.",
  },
  callback: {
    label: "Callback pending",
    short: "Callback",
    tone: "violet",
    description: "Waiting on the patient to confirm a slot by phone.",
  },
  confirmed: {
    label: "Confirmed",
    short: "Confirmed",
    tone: "emerald",
    description: "Slot agreed with the patient and added to the clinic list.",
  },
  completed: {
    label: "Completed",
    short: "Completed",
    tone: "slate",
    description: "Patient was seen in clinic.",
  },
  no_show: {
    label: "No-show",
    short: "No-show",
    tone: "rose",
    description: "Patient did not attend — rebook or close the request.",
  },
};

/**
 * Backward path for keyboard-accessible moves. A no-show returns to New for
 * rebooking; a completed visit can be corrected to Confirmed.
 */
export const PREV_REQUEST_STATUS: Record<RequestStatus, RequestStatus> = {
  new: "new",
  reviewed: "new",
  callback: "reviewed",
  confirmed: "callback",
  completed: "confirmed",
  no_show: "new",
};

export const PENDING_STATUSES: RequestStatus[] = ["new", "reviewed", "callback"];

/** Forward path through the pipeline; no-shows return to New for rebooking. */
export const NEXT_REQUEST_STATUS: Record<RequestStatus, RequestStatus> = {
  new: "reviewed",
  reviewed: "callback",
  callback: "confirmed",
  confirmed: "completed",
  completed: "completed",
  no_show: "new",
};

export type RequestChannel = "Website" | "WhatsApp" | "Phone" | "Walk-in";

export type AppointmentRequest = {
  id: string;
  /** Present only for requests backed by a real `appointments` row. */
  dbId?: number;
  patientId: string;
  patientName: string;
  phone: string;
  condition: ConditionKey;
  note: string;
  preferredDateKey: string;
  preferredTime: string;
  status: RequestStatus;
  receivedAt: string;
  channel: RequestChannel;
  urgency: "routine" | "soon";
};

export type ScheduleType = "Consultation" | "Follow-up" | "Procedure" | "Endoscopy";
export type ScheduleStatus = "confirmed" | "checked_in" | "completed" | "pending";

export type ScheduleAppointment = {
  id: string;
  dateKey: string;
  time: string;
  patientId: string;
  patientName: string;
  type: ScheduleType;
  condition: ConditionKey;
  status: ScheduleStatus;
  note?: string;
};

export const PROCEDURE_KEYS = [
  "lap_chole",
  "hernia_mesh",
  "laser_proctology",
  "thyroidectomy",
  "breast_surgery",
  "sleeve",
  "bypass",
  "ogd",
  "colonoscopy",
] as const;

export type ProcedureKey = (typeof PROCEDURE_KEYS)[number];

export type ProcedureFocus =
  | "laparoscopic"
  | "endoscopy"
  | "bariatric"
  | "thyroid"
  | "breast"
  | "colorectal";

export const PROCEDURE_FOCUS_META: Record<ProcedureFocus, { label: string; blurb: string }> = {
  laparoscopic: { label: "Laparoscopic", blurb: "Keyhole abdominal surgery" },
  endoscopy: { label: "Endoscopy", blurb: "OGD & colonoscopy" },
  bariatric: { label: "Bariatric", blurb: "Sleeve & bypass" },
  thyroid: { label: "Thyroid", blurb: "Thyroid & parathyroid" },
  breast: { label: "Breast", blurb: "Breast surgery" },
  colorectal: { label: "Colorectal", blurb: "Laser proctology" },
};

export type ProcedureMeta = {
  label: string;
  short: string;
  focus: ProcedureFocus;
  approach: "Laparoscopic" | "Open" | "Endoscopic" | "Laser";
  color: string;
  tone: Tone;
};

export const PROCEDURE_META: Record<ProcedureKey, ProcedureMeta> = {
  lap_chole: {
    label: "Laparoscopic cholecystectomy",
    short: "Cholecystectomy",
    focus: "laparoscopic",
    approach: "Laparoscopic",
    color: "var(--color-dash-primary)",
    tone: "primary",
  },
  hernia_mesh: {
    label: "Hernia mesh repair",
    short: "Hernia repair",
    focus: "laparoscopic",
    approach: "Laparoscopic",
    color: "var(--color-dash-indigo)",
    tone: "indigo",
  },
  laser_proctology: {
    label: "Laser proctology",
    short: "Laser proctology",
    focus: "colorectal",
    approach: "Laser",
    color: "var(--color-dash-violet)",
    tone: "violet",
  },
  thyroidectomy: {
    label: "Thyroidectomy",
    short: "Thyroidectomy",
    focus: "thyroid",
    approach: "Open",
    color: "var(--color-dash-amber)",
    tone: "amber",
  },
  breast_surgery: {
    label: "Breast surgery",
    short: "Breast surgery",
    focus: "breast",
    approach: "Open",
    color: "var(--color-dash-rose)",
    tone: "rose",
  },
  sleeve: {
    label: "Sleeve gastrectomy",
    short: "Sleeve",
    focus: "bariatric",
    approach: "Laparoscopic",
    color: "var(--color-dash-emerald)",
    tone: "emerald",
  },
  bypass: {
    label: "Gastric bypass",
    short: "Bypass",
    focus: "bariatric",
    approach: "Laparoscopic",
    color: "var(--color-dash-emerald)",
    tone: "emerald",
  },
  ogd: {
    label: "OGD (upper endoscopy)",
    short: "OGD",
    focus: "endoscopy",
    approach: "Endoscopic",
    color: "var(--color-dash-sky)",
    tone: "sky",
  },
  colonoscopy: {
    label: "Colonoscopy",
    short: "Colonoscopy",
    focus: "endoscopy",
    approach: "Endoscopic",
    color: "var(--color-dash-sky)",
    tone: "sky",
  },
};

export type StageState = "pending" | "in_progress" | "complete" | "blocked";

export type CaseStageKey = "preOp" | "consent" | "theatre" | "followUp";

/** Human labels and tones for a single case stage. */
export const STAGE_STATE_META: Record<StageState, { label: string; tone: Tone }> = {
  pending: { label: "Pending", tone: "slate" },
  in_progress: { label: "In progress", tone: "sky" },
  complete: { label: "Complete", tone: "emerald" },
  blocked: { label: "Blocked", tone: "rose" },
};

/**
 * Forward path for keyboard-accessible stage moves. A completed stage is
 * terminal; a blocked stage returns to Pending so it can be worked again.
 */
export const NEXT_STAGE_STATE: Record<StageState, StageState> = {
  pending: "in_progress",
  in_progress: "complete",
  complete: "complete",
  blocked: "pending",
};

/** Backward path for keyboard-accessible stage moves. */
export const PREV_STAGE_STATE: Record<StageState, StageState> = {
  pending: "pending",
  in_progress: "pending",
  complete: "in_progress",
  blocked: "pending",
};

export const CASE_STAGE_META: Record<
  CaseStageKey,
  { label: string; description: string }
> = {
  preOp: { label: "Pre-op assessment", description: "Anaesthesia review, bloods, imaging" },
  consent: { label: "Consent", description: "Signed procedure-specific consent" },
  theatre: { label: "Theatre", description: "CMC Private Hospital operating theatre" },
  followUp: { label: "Post-op follow-up", description: "Wound review and recovery check" },
};

export type SurgicalCase = {
  id: string;
  /** Present only for cases backed by a real `surgical_cases` row. */
  dbId?: number;
  patientId: string;
  patientName: string;
  procedure: ProcedureKey;
  dateKey: string;
  time: string;
  theatre: "CMC Theatre 1" | "CMC Theatre 2" | "Endoscopy suite";
  stages: Record<CaseStageKey, StageState>;
  followUpDateKey: string | null;
  notes: string;
  anaesthetist: string;
};

export type EndoscopyStatus = "none" | "ogd_booked" | "colonoscopy_booked" | "completed";
export type BiopsyStatus = "none" | "pending" | "result_ready";

export const ENDOSCOPY_META: Record<EndoscopyStatus, { label: string; tone: Tone }> = {
  none: { label: "None", tone: "slate" },
  ogd_booked: { label: "OGD booked", tone: "sky" },
  colonoscopy_booked: { label: "Colonoscopy booked", tone: "sky" },
  completed: { label: "Endoscopy done", tone: "emerald" },
};

export const BIOPSY_META: Record<BiopsyStatus, { label: string; tone: Tone }> = {
  none: { label: "No biopsy", tone: "slate" },
  pending: { label: "Biopsy pending", tone: "amber" },
  result_ready: { label: "Result ready", tone: "emerald" },
};

export type Patient = {
  id: string;
  /** Present only for patients backed by a real `patients` row. */
  dbId?: number;
  name: string;
  age: number;
  sex: "F" | "M";
  phone: string;
  conditions: ConditionKey[];
  lastVisitDateKey: string | null;
  followUpDateKey: string | null;
  endoscopy: EndoscopyStatus;
  biopsy: BiopsyStatus;
  reminderEnabled: boolean;
  notesCount: number;
};

export type ClinicData = {
  requests: AppointmentRequest[];
  schedule: ScheduleAppointment[];
  cases: SurgicalCase[];
  patients: Patient[];
};

export type WeeklyVolumePoint = {
  label: string;
  weekOf: string;
  requests: number;
  confirmed: number;
};

export type ConditionDemandPoint = {
  condition: ConditionKey;
  requests: number;
  conversion: number;
};

export type QuestionInsight = {
  question: string;
  asks: number;
  trend: number;
  condition: ConditionKey;
};

export type Analytics = {
  weeklyVolume: WeeklyVolumePoint[];
  procedureMix: { label: string; value: number; color: string }[];
  endoscopy: { ogd: number; colonoscopy: number };
  funnel: { stage: string; value: number; hint: string }[];
  conditionDemand: ConditionDemandPoint[];
  questions: QuestionInsight[];
  cardTaps: number;
  cardTapsToRequests: number;
  conversionRate: number;
  periodLabel: string;
};
