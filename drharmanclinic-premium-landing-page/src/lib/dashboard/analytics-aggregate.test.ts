import { describe, expect, it } from "vitest";

import { buildLiveAnalytics, type LiveAnalyticsInput } from "./analytics-aggregate";

const NOW = new Date("2026-12-24T09:00:00.000Z");

function input(overrides: Partial<LiveAnalyticsInput> = {}): LiveAnalyticsInput {
  return { appointments: [], cases: [], ...overrides };
}

describe("buildLiveAnalytics", () => {
  it("returns an empty but well-formed report when there is no data", () => {
    const report = buildLiveAnalytics(input(), NOW);
    expect(report.weeklyVolume).toHaveLength(8);
    expect(report.weeklyVolume.every((point) => point.requests === 0)).toBe(true);
    expect(report.funnel.map((step) => step.value)).toEqual([0, 0, 0, 0]);
    expect(report.conditionDemand).toEqual([]);
    expect(report.procedureMix).toEqual([]);
    expect(report.endoscopy).toEqual({ ogd: 0, colonoscopy: 0 });
    expect(report.conversionRate).toBe(0);
    expect(report.questions).toEqual([]);
    expect(report.cardTaps).toBe(0);
    expect(report.periodLabel).toBe("Live · last 8 weeks");
  });

  it("counts demand and conversion per condition", () => {
    const report = buildLiveAnalytics(
      input({
        appointments: [
          { service: "Gallbladder & Bile Duct", pipelineStage: "confirmed", createdAt: NOW },
          { service: "Gallbladder & Bile Duct", pipelineStage: "completed", createdAt: NOW },
          { service: "Gallbladder & Bile Duct", pipelineStage: "new", createdAt: NOW },
          { service: "Hernia Repair", pipelineStage: "new", createdAt: NOW },
          { service: "Wound Care", pipelineStage: "new", createdAt: NOW },
        ],
      }),
      NOW,
    );

    expect(report.conditionDemand).toEqual([
      { condition: "gallbladder", requests: 3, conversion: 66.7 },
      { condition: "hernia", requests: 1, conversion: 0 },
      { condition: "unsure", requests: 1, conversion: 0 },
    ]);
    expect(report.conversionRate).toBe(40);
    expect(report.funnel.map((step) => step.value)).toEqual([5, 2, 2, 1]);
  });

  it("builds a cumulative funnel from current stages", () => {
    const report = buildLiveAnalytics(
      input({
        appointments: [
          { service: "Hernia Repair", pipelineStage: "new", createdAt: NOW },
          { service: "Hernia Repair", pipelineStage: "reviewed", createdAt: NOW },
          { service: "Hernia Repair", pipelineStage: "callback", createdAt: NOW },
          { service: "Hernia Repair", pipelineStage: "confirmed", createdAt: NOW },
          { service: "Hernia Repair", pipelineStage: "completed", createdAt: NOW },
          { service: "Hernia Repair", pipelineStage: "no_show", createdAt: NOW },
        ],
      }),
      NOW,
    );

    expect(report.funnel.map((step) => step.stage)).toEqual([
      "Request",
      "Reviewed",
      "Confirmed",
      "Completed",
    ]);
    expect(report.funnel.map((step) => step.value)).toEqual([6, 5, 2, 1]);
  });

  it("buckets requests into the correct week, oldest first", () => {
    const report = buildLiveAnalytics(
      input({
        appointments: [
          { service: "Hernia Repair", pipelineStage: "new", createdAt: new Date("2026-12-22T09:00:00Z") },
          { service: "Hernia Repair", pipelineStage: "new", createdAt: new Date("2026-12-14T09:00:00Z") },
          { service: "Hernia Repair", pipelineStage: "new", createdAt: new Date("2026-10-01T09:00:00Z") },
        ],
      }),
      NOW,
    );

    expect(report.weeklyVolume).toHaveLength(8);
    expect(report.weeklyVolume[7].requests).toBe(1); // current week
    expect(report.weeklyVolume[6].requests).toBe(1); // previous week
    expect(report.weeklyVolume.slice(0, 6).reduce((sum, point) => sum + point.requests, 0)).toBe(0);
    // Out-of-window rows still count in the totals.
    expect(report.funnel[0].value).toBe(3);
  });

  it("aggregates procedure mix and the endoscopy split", () => {
    const report = buildLiveAnalytics(
      input({
        cases: [
          { procedure: "ogd" },
          { procedure: "ogd" },
          { procedure: "colonoscopy" },
          { procedure: "lap_chole" },
          { procedure: "unknown_procedure" },
        ],
      }),
      NOW,
    );

    expect(report.endoscopy).toEqual({ ogd: 2, colonoscopy: 1 });
    expect(report.procedureMix[0]).toMatchObject({ value: 2 });
    expect(report.procedureMix.map((item) => item.label)).not.toContain("unknown_procedure");
    expect(report.procedureMix.reduce((sum, item) => sum + item.value, 0)).toBe(4);
  });

  it("keeps the weekly labels aligned with their week-start dates", () => {
    const report = buildLiveAnalytics(input(), NOW);
    expect(report.weeklyVolume[7].weekOf).toBe("2026-12-24");
    expect(report.weeklyVolume[0].weekOf).toBe("2026-11-05");
    expect(report.weeklyVolume[0].label).toBeTruthy();
  });
});
