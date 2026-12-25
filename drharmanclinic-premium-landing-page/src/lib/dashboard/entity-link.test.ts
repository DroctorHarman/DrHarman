import { describe, expect, it } from "vitest";

import { entityHref, entityLinkLabel } from "./entity-link";

describe("entityHref", () => {
  it("searches the page that owns the entity", () => {
    expect(entityHref("appointment", "PT-4821")).toBe("/appointments?q=PT-4821");
    expect(entityHref("patient", "PT-4821")).toBe("/patients?q=PT-4821");
    expect(entityHref("case", "SG-201")).toBe("/procedures?q=SG-201");
  });

  it("sends reminders and staff changes to their surfaces", () => {
    expect(entityHref("reminder", "PT-4821")).toBe("/ops");
    expect(entityHref("staff", "nurse.ahmed")).toBe("/settings");
  });

  it("encodes a reference so it survives a URL", () => {
    expect(entityHref("patient", "PT 4821/x")).toBe("/patients?q=PT%204821%2Fx");
  });

  it("falls back to the page when the reference is blank", () => {
    expect(entityHref("appointment", "   ")).toBe("/appointments");
  });

  it("returns null for an entity type it does not know", () => {
    expect(entityHref("invoice", "INV-1")).toBeNull();
    expect(entityHref("", "x")).toBeNull();
  });

  it("ignores case in the entity type", () => {
    expect(entityHref("CASE", "SG-201")).toBe("/procedures?q=SG-201");
  });
});

describe("entityLinkLabel", () => {
  it("names the destination for a screen reader", () => {
    expect(entityLinkLabel("patient", "PT-4821")).toBe(
      "Open PT-4821 in the patient directory",
    );
    expect(entityLinkLabel("reminder", "PT-4821")).toBe("Open PT-4821 in the reminder queue");
  });

  it("has a fallback for an unknown type", () => {
    expect(entityLinkLabel("invoice", "INV-1")).toBe("Open INV-1 in the dashboard");
  });
});
