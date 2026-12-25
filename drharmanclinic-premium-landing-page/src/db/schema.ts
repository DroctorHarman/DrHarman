import type { AttemptEntry } from "@/lib/reminder-queue";
import type { StaffEventEntry } from "@/lib/staff-events";
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  unique,
  varchar,
} from "drizzle-orm/pg-core";

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  city: varchar("city", { length: 80 }),
  service: varchar("service", { length: 120 }).notNull(),
  preferredDate: varchar("preferred_date", { length: 40 }),
  preferredTime: varchar("preferred_time", { length: 20 }),
  notes: text("notes"),
  language: varchar("language", { length: 8 }).default("en").notNull(),
  status: varchar("status", { length: 20 }).default("pending").notNull(),
  /**
   * Clinic pipeline stage used by the operations dashboard
   * (new → reviewed → callback → confirmed → completed | no_show).
   * Kept separate from `status` so the public booking flow's "pending" is untouched.
   */
  pipelineStage: varchar("pipeline_stage", { length: 20 }).default("new").notNull(),
  stageUpdatedAt: timestamp("stage_updated_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/**
 * Surgical & endoscopy case registry used by /procedures.
 * Stages are stored as four columns so a stage change is a single-row UPDATE
 * and the theatre list can be queried without JSON parsing.
 */
export const surgicalCases = pgTable("surgical_cases", {
  id: serial("id").primaryKey(),
  caseRef: varchar("case_ref", { length: 40 }).notNull().unique(),
  patientId: varchar("patient_id", { length: 40 }).notNull(),
  patientName: varchar("patient_name", { length: 160 }).notNull(),
  procedure: varchar("procedure", { length: 40 }).notNull(),
  caseDate: varchar("case_date", { length: 40 }).notNull(),
  caseTime: varchar("case_time", { length: 20 }),
  theatreRoom: varchar("theatre_room", { length: 40 }).notNull(),
  stagePreOp: varchar("stage_pre_op", { length: 20 }).default("pending").notNull(),
  stageConsent: varchar("stage_consent", { length: 20 }).default("pending").notNull(),
  stageTheatre: varchar("stage_theatre", { length: 20 }).default("pending").notNull(),
  stageFollowUp: varchar("stage_follow_up", { length: 20 }).default("pending").notNull(),
  followUpDate: varchar("follow_up_date", { length: 40 }),
  notes: text("notes"),
  anaesthetist: varchar("anaesthetist", { length: 120 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/**
 * Patient directory used by /patients.
 * IDs are stored masked-by-convention (PT-####) and never exposed in alerts.
 */
export const patients = pgTable("patients", {
  id: serial("id").primaryKey(),
  patientRef: varchar("patient_ref", { length: 40 }).notNull().unique(),
  name: varchar("name", { length: 160 }).notNull(),
  age: integer("age").notNull(),
  sex: varchar("sex", { length: 1 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  conditions: jsonb("conditions").$type<string[]>().notNull().default([]),
  lastVisitDateKey: varchar("last_visit_date_key", { length: 40 }),
  followUpDateKey: varchar("follow_up_date_key", { length: 40 }),
  endoscopy: varchar("endoscopy", { length: 20 }).default("none").notNull(),
  biopsy: varchar("biopsy", { length: 20 }).default("none").notNull(),
  reminderEnabled: boolean("reminder_enabled").default(true).notNull(),
  /** When the follow-up alert was last delivered (null = never). */
  reminderSentAt: timestamp("reminder_sent_at"),
  notesCount: integer("notes_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/**
 * Append-only operational audit trail.
 * Records who changed which pipeline stage / case stage / reminder flag.
 * Clinical notes are never copied here.
 */
export const auditEvents = pgTable("audit_events", {
  id: serial("id").primaryKey(),
  entityType: varchar("entity_type", { length: 20 }).notNull(),
  entityId: integer("entity_id").notNull(),
  entityRef: varchar("entity_ref", { length: 40 }).notNull(),
  action: varchar("action", { length: 40 }).notNull(),
  detail: text("detail"),
  actor: varchar("actor", { length: 120 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/**
 * Staff accounts for the operations dashboard.
 * Passwords are scrypt hashes (src/lib/password.ts); no plaintext is stored.
 */
export const staffUsers = pgTable("staff_users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 60 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 200 }).notNull(),
  displayName: varchar("display_name", { length: 120 }),
  role: varchar("role", { length: 20 }).default("staff").notNull(),
  active: boolean("active").default(true).notNull(),
  /**
   * Bumped when the password changes, so previously issued session cookies stop
   * verifying (see src/lib/admin-auth.ts).
   */
  tokenVersion: integer("token_version").default(1).notNull(),
  /** Bounded per-account change history (see src/lib/staff-events.ts). */
  eventsLog: jsonb("events_log").$type<StaffEventEntry[]>().notNull().default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/**
 * Delivery outbox for follow-up reminders.
 *
 * A failed alert is retried on the next cron run instead of being lost. One row
 * per patient per due date, so re-running the cron is idempotent.
 */
export const reminderOutbox = pgTable("reminder_outbox", {
  id: serial("id").primaryKey(),
  patientId: integer("patient_id").notNull(),
  patientRef: varchar("patient_ref", { length: 40 }).notNull(),
  dueDate: varchar("due_date", { length: 40 }).notNull(),
  payload: jsonb("payload").$type<Record<string, unknown>>().notNull(),
  /** Bounded delivery-attempt history (see src/lib/reminder-queue.ts). */
  attemptsLog: jsonb("attempts_log").$type<AttemptEntry[]>().notNull().default([]),
  status: varchar("status", { length: 20 }).default("pending").notNull(),
  attempts: integer("attempts").default(0).notNull(),
  lastError: text("last_error"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  sentAt: timestamp("sent_at"),
}, (table) => [unique("reminder_outbox_patient_due").on(table.patientId, table.dueDate)]);

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  contact: varchar("contact", { length: 160 }).notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Appointment = typeof appointments.$inferSelect;
export type NewAppointment = typeof appointments.$inferInsert;
export type SurgicalCaseRow = typeof surgicalCases.$inferSelect;
export type PatientRow = typeof patients.$inferSelect;
export type AuditEvent = typeof auditEvents.$inferSelect;
export type StaffUser = typeof staffUsers.$inferSelect;
export type ReminderOutboxRow = typeof reminderOutbox.$inferSelect;
