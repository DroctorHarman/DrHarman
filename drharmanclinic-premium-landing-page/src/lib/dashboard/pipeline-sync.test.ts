import { describe, expect, it } from "vitest";

import {
  dbIdFromRequestId,
  isRequestStatus,
  requestIdFor,
  rowToRequest,
  rowsToRequests,
  serviceToCondition,
  stageEndpoint,
  type PipelineRow,
} from "./pipeline-sync";

function row(overrides: Partial<PipelineRow> = {}): PipelineRow {
  return {
    id: 1001,
    fullName: "Sara Test",
    phone: "+9647500000000",
    city: "Erbil",
    service: "Gallbladder & Bile Duct",
    preferredDate: "2026-12-26",
    preferredTime: "17:00",
    notes: "Right upper quadrant pain after fatty meals.",
    language: "en",
    status: "pending",
    pipelineStage: "reviewed",
    createdAt: new Date("2026-12-24T09:00:00.000Z"),
    stageUpdatedAt: new Date("2026-12-24T10:00:00.000Z"),
    ...overrides,
  };
}

describe("pipeline stage validation", () => {
  it("accepts only the six pipeline stages", () => {
    for (const stage of ["new", "reviewed", "callback", "confirmed", "completed", "no_show"]) {
      expect(isRequestStatus(stage)).toBe(true);
    }
    for (const bad of ["pending", "Pending", "", null, undefined, 42, {}]) {
      expect(isRequestStatus(bad)).toBe(false);
    }
  });
});

describe("request id ↔ db id", () => {
  it("round-trips APT- references", () => {
    expect(requestIdFor(1001)).toBe("APT-1001");
    expect(dbIdFromRequestId("APT-1001")).toBe(1001);
  });

  it("rejects non-database ids and unsafe numbers", () => {
    for (const bad of ["REQ-1001", "APT-0", "APT-abc", "APT--5", "", "APT-1.5", "APT-99999999999999999999"]) {
      expect(dbIdFromRequestId(bad)).toBeNull();
    }
    expect(stageEndpoint("REQ-1001")).toBeNull();
  });

  it("builds the PATCH endpoint for real rows", () => {
    expect(stageEndpoint("APT-1001")).toBe("/api/admin/appointments/1001");
  });
});

describe("service label → dashboard condition", () => {
  it.each([
    ["Gallbladder & Bile Duct", "gallbladder"],
    ["Hernia Repair", "hernia"],
    ["Colorectal & Laser Proctology", "colorectal"],
    ["Thyroid & Parathyroid", "thyroid"],
    ["Breast Surgery", "breast"],
    ["Weight-Loss Surgery", "bariatric"],
    ["OGD & Colonoscopy", "colonoscopy"],
    ["OGD (upper endoscopy)", "ogd"],
  ])("maps %s to %s", (service, expected) => {
    expect(serviceToCondition(service)).toBe(expected);
  });

  it("falls back to unsure for services the dashboard does not model", () => {
    expect(serviceToCondition("Laparoscopic Surgery")).toBe("unsure");
    expect(serviceToCondition("GI & Oncologic Surgery")).toBe("unsure");
    expect(serviceToCondition("Liver, Pancreas & Bile Duct (HPB)")).toBe("unsure");
    expect(serviceToCondition("Wound Care")).toBe("unsure");
    expect(serviceToCondition("General surgical consultation (reason unsure)")).toBe("unsure");
    expect(serviceToCondition("")).toBe("unsure");
  });
});

describe("rowToRequest", () => {
  it("maps a database row to a pipeline request", () => {
    const request = rowToRequest(row());
    expect(request.id).toBe("APT-1001");
    expect(request.dbId).toBe(1001);
    expect(request.patientName).toBe("Sara Test");
    expect(request.phone).toBe("+9647500000000");
    expect(request.condition).toBe("gallbladder");
    expect(request.note).toContain("Right upper quadrant pain");
    expect(request.status).toBe("reviewed");
    expect(request.preferredDateKey).toBe("2026-12-26");
    expect(request.preferredTime).toBe("17:00");
    expect(request.channel).toBe("Website");
    expect(request.receivedAt).toBe("2026-12-24T09:00:00.000Z");
  });

  it("never leaks an unknown stage into the UI", () => {
    expect(rowToRequest(row({ pipelineStage: "pending" })).status).toBe("new");
    expect(rowToRequest(row({ pipelineStage: "hacked" })).status).toBe("new");
  });

  it("tolerates nullable preference fields", () => {
    const request = rowToRequest(
      row({ preferredDate: null, preferredTime: null, notes: null }),
    );
    expect(request.preferredTime).toBe("Any time");
    expect(request.note).toBe("");
    expect(request.preferredDateKey).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("maps every row without dropping order", () => {
    const requests = rowsToRequests([row({ id: 3 }), row({ id: 2 }), row({ id: 1 })]);
    expect(requests.map((item) => item.id)).toEqual(["APT-3", "APT-2", "APT-1"]);
  });
});
