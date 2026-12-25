import { addDaysToKey, getIraqNow } from "./clinic-hours";
import { formatDateKey } from "./format";
import type {
  Analytics,
  AppointmentRequest,
  CaseStageKey,
  ClinicData,
  ConditionKey,
  Patient,
  ProcedureKey,
  RequestChannel,
  RequestStatus,
  ScheduleAppointment,
  ScheduleType,
  SurgicalCase,
} from "./types";

/**
 * SYNTHETIC CLINICAL DATA.
 * Every name, phone number and clinical detail below is fictional. This module
 * exists to demonstrate workflows — it must never be replaced with real patient
 * records, lab results or identifiers. Dates are generated relative to "now"
 * (Iraq time) so the demo always looks live.
 */

type PatientSeed = Omit<Patient, "id" | "lastVisitDateKey" | "followUpDateKey"> & {
  idSuffix: string;
  lastVisitOffset: number | null;
  followUpOffset: number | null;
};

const PATIENT_SEEDS: PatientSeed[] = [
  {
    idSuffix: "4821",
    name: "Aryan K.",
    age: 34,
    sex: "F",
    phone: "+964 750 214 8830",
    conditions: ["gallbladder"],
    lastVisitOffset: -12,
    followUpOffset: 4,
    endoscopy: "none",
    biopsy: "none",
    reminderEnabled: true,
    notesCount: 3,
  },
  {
    idSuffix: "5177",
    name: "Zhino M.",
    age: 41,
    sex: "F",
    phone: "+964 750 441 2296",
    conditions: ["hernia"],
    lastVisitOffset: -30,
    followUpOffset: 2,
    endoscopy: "none",
    biopsy: "none",
    reminderEnabled: true,
    notesCount: 2,
  },
  {
    idSuffix: "6034",
    name: "Sara H.",
    age: 29,
    sex: "F",
    phone: "+964 750 908 5512",
    conditions: ["colorectal"],
    lastVisitOffset: -5,
    followUpOffset: 9,
    endoscopy: "completed",
    biopsy: "result_ready",
    reminderEnabled: true,
    notesCount: 5,
  },
  {
    idSuffix: "3390",
    name: "Omar A.",
    age: 52,
    sex: "M",
    phone: "+964 750 672 1184",
    conditions: ["gallbladder"],
    lastVisitOffset: -2,
    followUpOffset: 12,
    endoscopy: "none",
    biopsy: "none",
    reminderEnabled: false,
    notesCount: 1,
  },
  {
    idSuffix: "7712",
    name: "Dilan R.",
    age: 37,
    sex: "F",
    phone: "+964 750 335 9071",
    conditions: ["thyroid"],
    lastVisitOffset: -18,
    followUpOffset: 1,
    endoscopy: "none",
    biopsy: "none",
    reminderEnabled: true,
    notesCount: 4,
  },
  {
    idSuffix: "2245",
    name: "Hiwa S.",
    age: 45,
    sex: "M",
    phone: "+964 750 887 3640",
    conditions: ["bariatric"],
    lastVisitOffset: -40,
    followUpOffset: 6,
    endoscopy: "ogd_booked",
    biopsy: "none",
    reminderEnabled: true,
    notesCount: 6,
  },
  {
    idSuffix: "8891",
    name: "Rozhgar A.",
    age: 31,
    sex: "F",
    phone: "+964 750 129 4408",
    conditions: ["breast"],
    lastVisitOffset: -7,
    followUpOffset: 3,
    endoscopy: "none",
    biopsy: "pending",
    reminderEnabled: true,
    notesCount: 2,
  },
  {
    idSuffix: "1902",
    name: "Shaho M.",
    age: 58,
    sex: "M",
    phone: "+964 750 564 7719",
    conditions: ["colorectal", "colonoscopy"],
    lastVisitOffset: -60,
    followUpOffset: -2,
    endoscopy: "completed",
    biopsy: "result_ready",
    reminderEnabled: false,
    notesCount: 7,
  },
  {
    idSuffix: "4456",
    name: "Avin F.",
    age: 26,
    sex: "F",
    phone: "+964 750 203 6654",
    conditions: ["ogd"],
    lastVisitOffset: -1,
    followUpOffset: 14,
    endoscopy: "ogd_booked",
    biopsy: "none",
    reminderEnabled: true,
    notesCount: 1,
  },
  {
    idSuffix: "9923",
    name: "Karwan I.",
    age: 47,
    sex: "M",
    phone: "+964 750 718 2290",
    conditions: ["gallbladder"],
    lastVisitOffset: -9,
    followUpOffset: 5,
    endoscopy: "none",
    biopsy: "none",
    reminderEnabled: true,
    notesCount: 3,
  },
  {
    idSuffix: "6618",
    name: "Lezan Q.",
    age: 39,
    sex: "F",
    phone: "+964 750 391 8845",
    conditions: ["hernia"],
    lastVisitOffset: -22,
    followUpOffset: 8,
    endoscopy: "none",
    biopsy: "none",
    reminderEnabled: false,
    notesCount: 2,
  },
  {
    idSuffix: "3077",
    name: "Bashar N.",
    age: 61,
    sex: "M",
    phone: "+964 750 845 1123",
    conditions: ["colonoscopy"],
    lastVisitOffset: -3,
    followUpOffset: 10,
    endoscopy: "colonoscopy_booked",
    biopsy: "none",
    reminderEnabled: true,
    notesCount: 4,
  },
  {
    idSuffix: "5580",
    name: "Soma F.",
    age: 33,
    sex: "F",
    phone: "+964 750 467 9902",
    conditions: ["bariatric"],
    lastVisitOffset: -15,
    followUpOffset: 2,
    endoscopy: "ogd_booked",
    biopsy: "none",
    reminderEnabled: true,
    notesCount: 3,
  },
  {
    idSuffix: "7139",
    name: "Rawa D.",
    age: 44,
    sex: "F",
    phone: "+964 750 956 3378",
    conditions: ["thyroid"],
    lastVisitOffset: -35,
    followUpOffset: 7,
    endoscopy: "none",
    biopsy: "none",
    reminderEnabled: true,
    notesCount: 5,
  },
  {
    idSuffix: "8264",
    name: "Bnar S.",
    age: 28,
    sex: "F",
    phone: "+964 750 180 5576",
    conditions: ["breast"],
    lastVisitOffset: -4,
    followUpOffset: 1,
    endoscopy: "none",
    biopsy: "pending",
    reminderEnabled: true,
    notesCount: 2,
  },
  {
    idSuffix: "2451",
    name: "Alan G.",
    age: 50,
    sex: "M",
    phone: "+964 750 622 8891",
    conditions: ["gallbladder"],
    lastVisitOffset: -11,
    followUpOffset: 3,
    endoscopy: "none",
    biopsy: "none",
    reminderEnabled: false,
    notesCount: 2,
  },
];

type RequestSeed = {
  patientSuffix: string;
  condition: ConditionKey;
  note: string;
  preferredOffset: number;
  preferredTime: string;
  status: RequestStatus;
  minutesAgo: number;
  channel: RequestChannel;
  urgency: "routine" | "soon";
};

const REQUEST_SEEDS: RequestSeed[] = [
  {
    patientSuffix: "4821",
    condition: "gallbladder",
    note: "Right upper abdominal pain after fatty meals for three weeks. Ultrasound done privately.",
    preferredOffset: 2,
    preferredTime: "16:30",
    status: "new",
    minutesAgo: 8,
    channel: "Website",
    urgency: "soon",
  },
  {
    patientSuffix: "5177",
    condition: "hernia",
    note: "Groin lump that appears when standing. No pain at rest.",
    preferredOffset: 2,
    preferredTime: "17:00",
    status: "new",
    minutesAgo: 22,
    channel: "WhatsApp",
    urgency: "routine",
  },
  {
    patientSuffix: "6034",
    condition: "colorectal",
    note: "Bright red bleeding during bowel movements for two months. No weight loss.",
    preferredOffset: 3,
    preferredTime: "16:00",
    status: "new",
    minutesAgo: 47,
    channel: "Website",
    urgency: "soon",
  },
  {
    patientSuffix: "3390",
    condition: "gallbladder",
    note: "Two attacks of severe RUQ pain this month, both at night. Likes to discuss keyhole surgery.",
    preferredOffset: 4,
    preferredTime: "18:00",
    status: "new",
    minutesAgo: 95,
    channel: "Phone",
    urgency: "soon",
  },
  {
    patientSuffix: "7712",
    condition: "thyroid",
    note: "Neck swelling noticed six months ago. No difficulty swallowing or breathing.",
    preferredOffset: 5,
    preferredTime: "16:30",
    status: "new",
    minutesAgo: 140,
    channel: "Website",
    urgency: "routine",
  },
  {
    patientSuffix: "2245",
    condition: "bariatric",
    note: "BMI 43, previous diet attempts. Would like to understand surgical options and risks.",
    preferredOffset: 3,
    preferredTime: "17:30",
    status: "reviewed",
    minutesAgo: 210,
    channel: "Website",
    urgency: "routine",
  },
  {
    patientSuffix: "8891",
    condition: "breast",
    note: "Lump in left breast found on self-examination. No nipple discharge.",
    preferredOffset: 2,
    preferredTime: "18:30",
    status: "reviewed",
    minutesAgo: 300,
    channel: "Phone",
    urgency: "soon",
  },
  {
    patientSuffix: "1902",
    condition: "colorectal",
    note: "Change in bowel habit for six weeks with occasional blood mixed with stool.",
    preferredOffset: 4,
    preferredTime: "16:00",
    status: "reviewed",
    minutesAgo: 420,
    channel: "Website",
    urgency: "soon",
  },
  {
    patientSuffix: "4456",
    condition: "ogd",
    note: "Heartburn most nights, worse lying down. Would like to discuss endoscopy.",
    preferredOffset: 2,
    preferredTime: "19:00",
    status: "reviewed",
    minutesAgo: 600,
    channel: "WhatsApp",
    urgency: "routine",
  },
  {
    patientSuffix: "9923",
    condition: "gallbladder",
    note: "Known gallstones, now with bloating and intolerance to fatty food.",
    preferredOffset: 5,
    preferredTime: "17:00",
    status: "callback",
    minutesAgo: 900,
    channel: "Website",
    urgency: "routine",
  },
  {
    patientSuffix: "6618",
    condition: "hernia",
    note: "Umbilical hernia, enlarging slowly. Works as a teacher, needs a Saturday slot.",
    preferredOffset: 6,
    preferredTime: "16:00",
    status: "callback",
    minutesAgo: 1200,
    channel: "Phone",
    urgency: "routine",
  },
  {
    patientSuffix: "3077",
    condition: "colonoscopy",
    note: "Family history of bowel cancer. Requesting screening colonoscopy.",
    preferredOffset: 7,
    preferredTime: "17:30",
    status: "callback",
    minutesAgo: 1500,
    channel: "Website",
    urgency: "routine",
  },
  {
    patientSuffix: "5580",
    condition: "bariatric",
    note: "Referred by physician for weight-loss surgery assessment.",
    preferredOffset: 3,
    preferredTime: "16:30",
    status: "confirmed",
    minutesAgo: 1800,
    channel: "Phone",
    urgency: "routine",
  },
  {
    patientSuffix: "7139",
    condition: "thyroid",
    note: "Thyroid nodule on ultrasound. Requesting surgical review.",
    preferredOffset: 2,
    preferredTime: "18:00",
    status: "confirmed",
    minutesAgo: 2400,
    channel: "Website",
    urgency: "routine",
  },
  {
    patientSuffix: "8264",
    condition: "breast",
    note: "Follow-up of breast lump; biopsy result available to discuss in clinic.",
    preferredOffset: 2,
    preferredTime: "19:00",
    status: "confirmed",
    minutesAgo: 2880,
    channel: "WhatsApp",
    urgency: "soon",
  },
  {
    patientSuffix: "2451",
    condition: "gallbladder",
    note: "Recurrent biliary colic, would like to be added to the next surgical list.",
    preferredOffset: 4,
    preferredTime: "18:30",
    status: "confirmed",
    minutesAgo: 3600,
    channel: "Website",
    urgency: "routine",
  },
  {
    patientSuffix: "4821",
    condition: "unsure",
    note: "Not sure which service I need — persistent bloating and early fullness after meals.",
    preferredOffset: 5,
    preferredTime: "16:00",
    status: "confirmed",
    minutesAgo: 4300,
    channel: "Website",
    urgency: "routine",
  },
  {
    patientSuffix: "6034",
    condition: "colorectal",
    note: "Post-laser review, wound healing well. Requesting a follow-up slot.",
    preferredOffset: 6,
    preferredTime: "17:00",
    status: "confirmed",
    minutesAgo: 5000,
    channel: "Phone",
    urgency: "routine",
  },
  {
    patientSuffix: "5177",
    condition: "hernia",
    note: "Seen in clinic, mesh repair discussed. Declined surgery for now.",
    preferredOffset: -3,
    preferredTime: "16:30",
    status: "completed",
    minutesAgo: 6000,
    channel: "Website",
    urgency: "routine",
  },
  {
    patientSuffix: "3390",
    condition: "gallbladder",
    note: "Seen in clinic and listed for laparoscopic cholecystectomy.",
    preferredOffset: -5,
    preferredTime: "17:30",
    status: "completed",
    minutesAgo: 7200,
    channel: "Website",
    urgency: "soon",
  },
  {
    patientSuffix: "4456",
    condition: "ogd",
    note: "Attended for upper endoscopy. Follow-up arranged.",
    preferredOffset: -8,
    preferredTime: "16:00",
    status: "completed",
    minutesAgo: 8600,
    channel: "Phone",
    urgency: "routine",
  },
  {
    patientSuffix: "6618",
    condition: "hernia",
    note: "Did not attend the Saturday slot. Needs a callback to rebook.",
    preferredOffset: -6,
    preferredTime: "18:00",
    status: "no_show",
    minutesAgo: 10000,
    channel: "Website",
    urgency: "routine",
  },
];

type CaseSeed = {
  id: string;
  patientSuffix: string;
  procedure: ProcedureKey;
  dayOffset: number;
  time: string;
  theatre: SurgicalCase["theatre"];
  stages: SurgicalCase["stages"];
  followUpOffset: number | null;
  notes: string;
  anaesthetist: string;
};

const CASE_SEEDS: CaseSeed[] = [
  {
    id: "SG-118",
    patientSuffix: "4821",
    procedure: "lap_chole",
    dayOffset: 2,
    time: "16:00",
    theatre: "CMC Theatre 1",
    stages: { preOp: "complete", consent: "in_progress", theatre: "pending", followUp: "pending" },
    followUpOffset: 16,
    notes: "Day-case list. Patient asked about return to office work.",
    anaesthetist: "Dr. Sherzad A.",
  },
  {
    id: "SG-119",
    patientSuffix: "5177",
    procedure: "hernia_mesh",
    dayOffset: 3,
    time: "17:00",
    theatre: "CMC Theatre 1",
    stages: { preOp: "complete", consent: "complete", theatre: "pending", followUp: "pending" },
    followUpOffset: 17,
    notes: "Consent signed. Mesh repair discussed.",
    anaesthetist: "Dr. Lanja M.",
  },
  {
    id: "SG-120",
    patientSuffix: "4456",
    procedure: "ogd",
    dayOffset: 1,
    time: "16:30",
    theatre: "Endoscopy suite",
    stages: { preOp: "complete", consent: "complete", theatre: "pending", followUp: "pending" },
    followUpOffset: 15,
    notes: "Fasting instructions sent by WhatsApp.",
    anaesthetist: "Dr. Sherzad A.",
  },
  {
    id: "SG-121",
    patientSuffix: "3077",
    procedure: "colonoscopy",
    dayOffset: 4,
    time: "17:30",
    theatre: "Endoscopy suite",
    stages: { preOp: "in_progress", consent: "pending", theatre: "pending", followUp: "pending" },
    followUpOffset: 18,
    notes: "Bowel prep plan to be confirmed at pre-op call.",
    anaesthetist: "Dr. Lanja M.",
  },
  {
    id: "SG-122",
    patientSuffix: "6034",
    procedure: "laser_proctology",
    dayOffset: 2,
    time: "18:00",
    theatre: "CMC Theatre 2",
    stages: { preOp: "complete", consent: "complete", theatre: "pending", followUp: "pending" },
    followUpOffset: 16,
    notes: "Laser proctology — day case.",
    anaesthetist: "Dr. Sherzad A.",
  },
  {
    id: "SG-123",
    patientSuffix: "7712",
    procedure: "thyroidectomy",
    dayOffset: 5,
    time: "16:00",
    theatre: "CMC Theatre 1",
    stages: { preOp: "in_progress", consent: "pending", theatre: "pending", followUp: "pending" },
    followUpOffset: 19,
    notes: "Vocal cord check documented. Awaiting anaesthesia review.",
    anaesthetist: "Dr. Lanja M.",
  },
  {
    id: "SG-124",
    patientSuffix: "8891",
    procedure: "breast_surgery",
    dayOffset: 6,
    time: "17:00",
    theatre: "CMC Theatre 2",
    stages: { preOp: "complete", consent: "in_progress", theatre: "pending", followUp: "pending" },
    followUpOffset: 20,
    notes: "Consent discussion booked before the list.",
    anaesthetist: "Dr. Sherzad A.",
  },
  {
    id: "SG-125",
    patientSuffix: "2245",
    procedure: "sleeve",
    dayOffset: 7,
    time: "16:00",
    theatre: "CMC Theatre 1",
    stages: { preOp: "complete", consent: "pending", theatre: "pending", followUp: "pending" },
    followUpOffset: 21,
    notes: "Bariatric pathway — dietitian review complete.",
    anaesthetist: "Dr. Lanja M.",
  },
  {
    id: "SG-126",
    patientSuffix: "5580",
    procedure: "bypass",
    dayOffset: 9,
    time: "16:00",
    theatre: "CMC Theatre 1",
    stages: { preOp: "in_progress", consent: "pending", theatre: "pending", followUp: "pending" },
    followUpOffset: 23,
    notes: "Upper endoscopy booked before bypass.",
    anaesthetist: "Dr. Sherzad A.",
  },
  {
    id: "SG-127",
    patientSuffix: "9923",
    procedure: "lap_chole",
    dayOffset: 3,
    time: "18:30",
    theatre: "CMC Theatre 2",
    stages: { preOp: "complete", consent: "complete", theatre: "pending", followUp: "pending" },
    followUpOffset: 17,
    notes: "Second case on the evening list.",
    anaesthetist: "Dr. Lanja M.",
  },
  {
    id: "SG-128",
    patientSuffix: "6618",
    procedure: "hernia_mesh",
    dayOffset: 8,
    time: "17:00",
    theatre: "CMC Theatre 2",
    stages: { preOp: "pending", consent: "pending", theatre: "pending", followUp: "pending" },
    followUpOffset: 22,
    notes: "Rebooked after no-show. Pre-op call pending.",
    anaesthetist: "Dr. Sherzad A.",
  },
  {
    id: "SG-129",
    patientSuffix: "7139",
    procedure: "ogd",
    dayOffset: -1,
    time: "16:30",
    theatre: "Endoscopy suite",
    stages: { preOp: "complete", consent: "complete", theatre: "complete", followUp: "in_progress" },
    followUpOffset: 13,
    notes: "Completed. Follow-up review booked.",
    anaesthetist: "Dr. Lanja M.",
  },
  {
    id: "SG-130",
    patientSuffix: "1902",
    procedure: "colonoscopy",
    dayOffset: -6,
    time: "17:00",
    theatre: "Endoscopy suite",
    stages: { preOp: "complete", consent: "complete", theatre: "complete", followUp: "complete" },
    followUpOffset: -2,
    notes: "Completed — biopsy result discussed in clinic.",
    anaesthetist: "Dr. Sherzad A.",
  },
  {
    id: "SG-131",
    patientSuffix: "2451",
    procedure: "lap_chole",
    dayOffset: 10,
    time: "18:00",
    theatre: "CMC Theatre 1",
    stages: { preOp: "pending", consent: "pending", theatre: "pending", followUp: "pending" },
    followUpOffset: 24,
    notes: "Added to waiting list for the next available slot.",
    anaesthetist: "Dr. Lanja M.",
  },
  {
    id: "SG-132",
    patientSuffix: "8264",
    procedure: "breast_surgery",
    dayOffset: 11,
    time: "16:30",
    theatre: "CMC Theatre 2",
    stages: { preOp: "pending", consent: "pending", theatre: "pending", followUp: "pending" },
    followUpOffset: 25,
    notes: "Awaiting imaging review before the list.",
    anaesthetist: "Dr. Sherzad A.",
  },
];

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SESSION_START_MINUTES = 16 * 60;
const SESSION_END_MINUTES = 19 * 60 + 30;
const SLOT_MINUTES = 15;

function buildSchedule(
  todayKey: string,
  openDays: { dateKey: string; day: string }[],
  patients: Patient[],
): ScheduleAppointment[] {
  const appointments: ScheduleAppointment[] = [];

  openDays.forEach((day, dayIndex) => {
    const random = mulberry32(20261224 + dayIndex * 97);
    const isPast = day.dateKey < todayKey;
    const isToday = day.dateKey === todayKey;
    const count = 9 + (dayIndex % 4);

    const slotCount = Math.floor((SESSION_END_MINUTES - SESSION_START_MINUTES) / SLOT_MINUTES) + 1;
    const slots = Array.from({ length: slotCount }, (_, index) => index);
    for (let i = slots.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }
    const chosen = slots.slice(0, count).sort((a, b) => a - b);

    chosen.forEach((slot, index) => {
      const minutes = SESSION_START_MINUTES + slot * SLOT_MINUTES;
      const time = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(
        minutes % 60,
      ).padStart(2, "0")}`;
      const patient = patients[(dayIndex * 5 + index) % patients.length];
      const hasEndoscopy = patient.endoscopy !== "none";
      const type: ScheduleType =
        hasEndoscopy && index % 4 === 0
          ? "Endoscopy"
          : index % 7 === 3
            ? "Follow-up"
            : index % 9 === 5
              ? "Procedure"
              : "Consultation";

      const status: ScheduleAppointment["status"] = isPast
        ? "completed"
        : isToday
          ? index < 3
            ? "checked_in"
            : "confirmed"
          : index % 8 === 0
            ? "pending"
            : "confirmed";

      appointments.push({
        id: `APT-${day.dateKey}-${time.replace(":", "")}`,
        dateKey: day.dateKey,
        time,
        patientId: patient.id,
        patientName: patient.name,
        type,
        condition: patient.conditions[0],
        status,
        note:
          index % 5 === 0
            ? "Bring previous imaging report."
            : index % 6 === 0
              ? "Interpreter requested (Kurdish Sorani)."
              : undefined,
      });
    });
  });

  return appointments;
}

export function createMockClinicData(now: Date = new Date()): ClinicData {
  const todayKey = getIraqNow(now).dateKey;
  const day = (offset: number) => addDaysToKey(todayKey, offset);

  const patients: Patient[] = PATIENT_SEEDS.map((seed) => ({
    id: `PT-${seed.idSuffix}`,
    name: seed.name,
    age: seed.age,
    sex: seed.sex,
    phone: seed.phone,
    conditions: seed.conditions,
    lastVisitDateKey: seed.lastVisitOffset === null ? null : day(seed.lastVisitOffset),
    followUpDateKey: seed.followUpOffset === null ? null : day(seed.followUpOffset),
    endoscopy: seed.endoscopy,
    biopsy: seed.biopsy,
    reminderEnabled: seed.reminderEnabled,
    notesCount: seed.notesCount,
  }));

  const patientBySuffix = new Map(
    PATIENT_SEEDS.map((seed) => [seed.idSuffix, patients.find((p) => p.id === `PT-${seed.idSuffix}`)!]),
  );

  const requests: AppointmentRequest[] = REQUEST_SEEDS.map((seed, index) => {
    const patient = patientBySuffix.get(seed.patientSuffix);
    if (!patient) throw new Error(`Unknown patient seed: ${seed.patientSuffix}`);
    return {
      id: `REQ-${2041 + index}`,
      patientId: patient.id,
      patientName: patient.name,
      phone: patient.phone,
      condition: seed.condition,
      note: seed.note,
      preferredDateKey: day(seed.preferredOffset),
      preferredTime: seed.preferredTime,
      status: seed.status,
      receivedAt: new Date(now.getTime() - seed.minutesAgo * 60_000).toISOString(),
      channel: seed.channel,
      urgency: seed.urgency,
    };
  });

  const cases: SurgicalCase[] = CASE_SEEDS.map((seed) => {
    const patient = patientBySuffix.get(seed.patientSuffix);
    if (!patient) throw new Error(`Unknown patient seed: ${seed.patientSuffix}`);
    return {
      id: seed.id,
      patientId: patient.id,
      patientName: patient.name,
      procedure: seed.procedure,
      dateKey: day(seed.dayOffset),
      time: seed.time,
      theatre: seed.theatre,
      stages: seed.stages,
      followUpDateKey: seed.followUpOffset === null ? null : day(seed.followUpOffset),
      notes: seed.notes,
      anaesthetist: seed.anaesthetist,
    };
  });

  const openDayKeys = Array.from(new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]))
    .map((offset) => ({ offset, dateKey: day(offset) }))
    .filter(({ dateKey }) => {
      const weekday = new Date(`${dateKey}T00:00:00Z`).getUTCDay();
      return weekday !== 4 && weekday !== 5; // Thu/Fri closed
    })
    .map(({ dateKey }) => ({ dateKey, day: "" }));

  const schedule = buildSchedule(todayKey, openDayKeys, patients);

  return { requests, schedule, cases, patients };
}

export function createMockAnalytics(now: Date = new Date()): Analytics {
  const todayKey = getIraqNow(now).dateKey;
  const requests = [28, 34, 31, 42, 38, 46, 41, 52];
  const confirmed = [19, 24, 22, 30, 27, 33, 29, 37];

  const weeklyVolume = requests.map((requestCount, index) => {
    const weekStart = addDaysToKey(todayKey, -7 * (7 - index));
    return {
      label: formatDateKey(weekStart, "short"),
      weekOf: weekStart,
      requests: requestCount,
      confirmed: confirmed[index],
    };
  });

  return {
    weeklyVolume,
    procedureMix: [
      { label: "Gallbladder", value: 34, color: "var(--color-dash-primary)" },
      { label: "Hernia", value: 21, color: "var(--color-dash-indigo)" },
      { label: "Colorectal / Laser", value: 14, color: "var(--color-dash-violet)" },
      { label: "Thyroid", value: 9, color: "var(--color-dash-amber)" },
      { label: "Breast", value: 7, color: "var(--color-dash-rose)" },
      { label: "Bariatric", value: 11, color: "var(--color-dash-emerald)" },
    ],
    endoscopy: { ogd: 62, colonoscopy: 38 },
    funnel: [
      { stage: "Request", value: 312, hint: "All channels, last 8 weeks" },
      { stage: "Reviewed", value: 268, hint: "Read by clinic staff" },
      { stage: "Confirmed", value: 214, hint: "Slot agreed with patient" },
      { stage: "Completed", value: 189, hint: "Attended clinic" },
    ],
    conditionDemand: [
      { condition: "gallbladder", requests: 74, conversion: 24.1 },
      { condition: "hernia", requests: 48, conversion: 19.6 },
      { condition: "colorectal", requests: 38, conversion: 17.8 },
      { condition: "ogd", requests: 33, conversion: 20.1 },
      { condition: "thyroid", requests: 28, conversion: 15.2 },
      { condition: "bariatric", requests: 25, conversion: 23.5 },
      { condition: "colonoscopy", requests: 24, conversion: 18.3 },
      { condition: "breast", requests: 22, conversion: 13.4 },
      { condition: "unsure", requests: 20, conversion: 9.7 },
    ],
    questions: [
      { question: "Is keyhole surgery painful?", asks: 84, trend: 12, condition: "gallbladder" },
      { question: "Do I need a diagnosis before booking?", asks: 71, trend: 9, condition: "unsure" },
      { question: "How long is recovery after gallbladder surgery?", asks: 63, trend: 4, condition: "gallbladder" },
      { question: "Will my hernia come back after mesh repair?", asks: 52, trend: 7, condition: "hernia" },
      { question: "Is laser treatment for piles painful?", asks: 44, trend: 11, condition: "colorectal" },
      { question: "When can I eat normally after a sleeve?", asks: 38, trend: 6, condition: "bariatric" },
      { question: "Do I need to stop blood thinners before endoscopy?", asks: 33, trend: 3, condition: "ogd" },
    ],
    cardTaps: 1840,
    cardTapsToRequests: 312,
    conversionRate: 17.0,
    periodLabel: "Last 8 weeks · all channels",
  };
}

export const CASE_STAGE_ORDER: CaseStageKey[] = ["preOp", "consent", "theatre", "followUp"];
