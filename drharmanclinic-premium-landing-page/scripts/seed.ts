/**
 * Seeds the synthetic clinic dataset into Postgres.
 *
 *   npm run db:seed
 *
 * Safe to re-run: rows are inserted with ON CONFLICT DO NOTHING on the unique
 * reference columns, so existing records are never overwritten.
 *
 * `appointments` is intentionally NOT seeded — that table is the real intake
 * path from the public booking form, and mixing synthetic rows into it would
 * corrupt the clinic's live pipeline.
 */

import "dotenv/config";
import { Pool } from "pg";

import { createMockClinicData } from "../src/lib/dashboard/mock-data";
import { buildCaseSeedRows, buildPatientSeedRows } from "../src/lib/dashboard/seed-rows";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("[seed] DATABASE_URL is required. Set it in .env.local (see .env.example).");
  process.exit(1);
}

async function main(): Promise<void> {
  const data = createMockClinicData(new Date());
  const patients = buildPatientSeedRows(data);
  const cases = buildCaseSeedRows(data);

  const pool = new Pool({ connectionString: databaseUrl, max: 2 });
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    let patientsInserted = 0;
    for (const row of patients) {
      const result = await client.query(
        `INSERT INTO patients (
           patient_ref, name, age, sex, phone, conditions,
           last_visit_date_key, follow_up_date_key, endoscopy, biopsy,
           reminder_enabled, notes_count
         ) VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11,$12)
         ON CONFLICT (patient_ref) DO NOTHING`,
        [
          row.patientRef,
          row.name,
          row.age,
          row.sex,
          row.phone,
          JSON.stringify(row.conditions),
          row.lastVisitDateKey,
          row.followUpDateKey,
          row.endoscopy,
          row.biopsy,
          row.reminderEnabled,
          row.notesCount,
        ],
      );
      patientsInserted += result.rowCount ?? 0;
    }

    let casesInserted = 0;
    for (const row of cases) {
      const result = await client.query(
        `INSERT INTO surgical_cases (
           case_ref, patient_id, patient_name, procedure, case_date, case_time,
           theatre_room, stage_pre_op, stage_consent, stage_theatre, stage_follow_up,
           follow_up_date, notes, anaesthetist
         ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
         ON CONFLICT (case_ref) DO NOTHING`,
        [
          row.caseRef,
          row.patientId,
          row.patientName,
          row.procedure,
          row.caseDate,
          row.caseTime,
          row.theatreRoom,
          row.stagePreOp,
          row.stageConsent,
          row.stageTheatre,
          row.stageFollowUp,
          row.followUpDate,
          row.notes,
          row.anaesthetist,
        ],
      );
      casesInserted += result.rowCount ?? 0;
    }

    await client.query("COMMIT");

    console.log(
      `[seed] patients ${patientsInserted}/${patients.length} inserted, ` +
        `cases ${casesInserted}/${cases.length} inserted.`,
    );
    console.log(
      "[seed] appointments left untouched — they come from the public booking form.",
    );
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("[seed] failed:", error);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

void main();
