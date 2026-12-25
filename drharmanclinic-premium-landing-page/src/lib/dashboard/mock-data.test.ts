import { describe, expect, it } from "vitest";

import { dayKeyForDateKey, getIraqNow } from "./clinic-hours";
import { createMockAnalytics, createMockClinicData } from "./mock-data";

const NOW = new Date("2026-12-24T15:00:00Z"); // Thursday 18:00 in Erbil

describe("createMockClinicData", () => {
  const data = createMockClinicData(NOW);
  const patientIds = new Set(data.patients.map((patient) => patient.id));

  it("links every request and case to an existing patient", () => {
    expect(data.requests.length).toBeGreaterThan(10);
    expect(data.cases.length).toBeGreaterThan(10);
    for (const request of data.requests) {
      expect(patientIds.has(request.patientId)).toBe(true);
    }
    for (const item of data.cases) {
      expect(patientIds.has(item.patientId)).toBe(true);
    }
  });

  it("keeps every schedule slot inside the 16:00–19:30 session", () => {
    for (const appointment of data.schedule) {
      expect(appointment.time >= "16:00").toBe(true);
      expect(appointment.time <= "19:30").toBe(true);
      expect(appointment.dateKey).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("never schedules on Thursday or Friday", () => {
    for (const appointment of data.schedule) {
      const day = dayKeyForDateKey(appointment.dateKey);
      expect(day).not.toBe("thu");
      expect(day).not.toBe("fri");
    }
  });

  it("uses unique request, case and appointment references", () => {
    expect(new Set(data.requests.map((item) => item.id)).size).toBe(data.requests.length);
    expect(new Set(data.cases.map((item) => item.id)).size).toBe(data.cases.length);
    expect(new Set(data.schedule.map((item) => item.id)).size).toBe(data.schedule.length);
  });

  it("anchors relative dates to the supplied instant", () => {
    const todayKey = getIraqNow(NOW).dateKey;
    expect(data.patients.some((patient) => patient.lastVisitDateKey === todayKey)).toBe(false);
    expect(data.schedule.some((appointment) => appointment.dateKey === todayKey)).toBe(false);
  });
});

describe("createMockAnalytics", () => {
  const analytics = createMockAnalytics(NOW);

  it("returns eight weekly buckets", () => {
    expect(analytics.weeklyVolume).toHaveLength(8);
    for (const point of analytics.weeklyVolume) {
      expect(point.confirmed).toBeLessThanOrEqual(point.requests);
    }
  });

  it("keeps the confirmation funnel monotonic", () => {
    const values = analytics.funnel.map((step) => step.value);
    for (let index = 1; index < values.length; index += 1) {
      expect(values[index]).toBeLessThanOrEqual(values[index - 1]);
    }
  });

  it("keeps condition demand consistent with the request total", () => {
    const total = analytics.conditionDemand.reduce((sum, point) => sum + point.requests, 0);
    expect(total).toBe(analytics.funnel[0].value);
  });

  it("keeps endoscopy split positive", () => {
    expect(analytics.endoscopy.ogd).toBeGreaterThan(0);
    expect(analytics.endoscopy.colonoscopy).toBeGreaterThan(0);
  });
});
