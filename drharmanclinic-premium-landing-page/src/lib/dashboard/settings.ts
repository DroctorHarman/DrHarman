import type { ConditionKey } from "./types";

export type NotificationRules = {
  newRequest: boolean;
  callbackReminder: boolean;
  followUpDue: boolean;
  dailySummary: boolean;
  quietHours: boolean;
};

export type ClinicSettings = {
  doctorName: string;
  credentials: string;
  role: string;
  hospital: string;
  address: string;
  phone: string;
  whatsapp: string;
  timezone: string;
  notifications: NotificationRules;
};

export const DEFAULT_SETTINGS: ClinicSettings = {
  doctorName: "Dr. Harman Saber Nanekeli",
  credentials: "MBChB, FICMS-GS, FICS, FMAS, DMAS, FGIE, FLBS",
  role: "Senior Specialist in General & Laparoscopic Surgery",
  hospital: "CMC Private Hospital",
  address: "Koya Street, Erbil, Kurdistan Region, Iraq",
  phone: "+964 750 357 7951",
  whatsapp: "+964 750 357 7951",
  timezone: "Iraq time (GMT+3)",
  notifications: {
    newRequest: true,
    callbackReminder: true,
    followUpDue: true,
    dailySummary: false,
    quietHours: true,
  },
};

export type NewRequestInput = {
  patientName: string;
  phone: string;
  condition: ConditionKey;
  note: string;
  preferredDateKey: string;
  preferredTime: string;
  channel: "Walk-in" | "Phone" | "WhatsApp" | "Website";
};
