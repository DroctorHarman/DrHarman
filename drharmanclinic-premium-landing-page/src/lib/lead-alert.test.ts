import { afterEach, describe, expect, it, vi } from "vitest";
import {
  alertChannelsConfigured,
  notifyFollowUpReminder,
  notifyNewAppointment,
  type LeadAlertPayload,
} from "./lead-alert";

const payload: LeadAlertPayload = {
  type: "appointment",
  reference: "APT-TEST-1",
  fullName: "Setup Test",
  phone: "+9640000000000",
  service: "setup check",
  preferredDate: null,
  preferredTime: null,
  language: "en",
  createdAt: "2026-12-13T00:00:00.000Z",
  source: "test",
};

function withEnv<T>(env: Record<string, string>, fn: () => Promise<T>): Promise<T> {
  const saved: Record<string, string | undefined> = {};
  for (const k of Object.keys(env)) {
    saved[k] = process.env[k];
    process.env[k] = env[k];
  }
  return fn().finally(() => {
    for (const [k, v] of Object.entries(saved)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("notifyNewAppointment", () => {
  it("fans out to every comma-separated TELEGRAM_CHAT_ID", async () => {
    const fetchMock = vi.fn(async (_url: unknown, _init?: unknown): Promise<Response> => new Response("{}"));
    vi.stubGlobal("fetch", fetchMock);

    await withEnv(
      { TELEGRAM_BOT_TOKEN: "test-token", TELEGRAM_CHAT_ID: "111, 222" },
      () => notifyNewAppointment(payload),
    );

    const tgCalls = fetchMock.mock.calls.filter(([url]) => String(url).includes("api.telegram.org"));
    expect(tgCalls).toHaveLength(2);
    const chatIds = tgCalls.map(([, init]) => JSON.parse(String((init as RequestInit).body)).chat_id);
    expect(chatIds).toEqual(["111", "222"]);
  });

  it("sends logistics only — never symptom notes (payload type has no symptom field)", async () => {
    const fetchMock = vi.fn(async (_url: unknown, _init?: unknown): Promise<Response> => new Response("{}"));
    vi.stubGlobal("fetch", fetchMock);

    await withEnv({ TELEGRAM_BOT_TOKEN: "test-token", TELEGRAM_CHAT_ID: "111" }, () =>
      notifyNewAppointment(payload),
    );

    const body = JSON.parse(String((fetchMock.mock.calls[0][1] as RequestInit).body));
    expect(body.text).toContain("APT-TEST-1");
    expect(body.text).toContain("Setup Test");
    expect(body.text).toContain("Open /admin to manage.");
  });

  it("sends nothing when Telegram env is absent", async () => {
    const fetchMock = vi.fn(async (_url: unknown, _init?: unknown): Promise<Response> => new Response("{}"));
    vi.stubGlobal("fetch", fetchMock);

    await withEnv({}, () => notifyNewAppointment(payload));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(alertChannelsConfigured().telegram).toBe(false);
  });
});

describe("notifyNewAppointment delivery result (degraded booking path)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns true when at least one channel accepts the payload", async () => {
    process.env.TELEGRAM_BOT_TOKEN = "t";
    process.env.TELEGRAM_CHAT_ID = "1";
    const fetchMock = vi.fn(async (): Promise<Response> => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const ok = await notifyNewAppointment({
      type: "appointment",
      reference: "APT-1001",
      fullName: "Test",
      phone: "07500000000",
      service: "General Surgery",
      preferredDate: null,
      preferredTime: null,
      language: "en",
      createdAt: new Date().toISOString(),
      source: "test",
    });
    expect(ok).toBe(true);
  });

  it("returns false when every channel fails", async () => {
    process.env.TELEGRAM_BOT_TOKEN = "t";
    process.env.TELEGRAM_CHAT_ID = "1";
    const fetchMock = vi.fn(async (): Promise<Response> => {
      throw new Error("network down");
    });
    vi.stubGlobal("fetch", fetchMock);
    const ok = await notifyNewAppointment({
      type: "appointment",
      reference: "APT-1002",
      fullName: "Test",
      phone: "07500000000",
      service: "General Surgery",
      preferredDate: null,
      preferredTime: null,
      language: "en",
      createdAt: new Date().toISOString(),
      source: "test",
    });
    expect(ok).toBe(false);
  });
});

describe("notifyFollowUpReminder", () => {
  it("sends callback essentials without clinical notes", async () => {
    const fetchMock = vi.fn(async (_url: unknown, _init?: unknown): Promise<Response> => new Response("{}"));
    vi.stubGlobal("fetch", fetchMock);

    await withEnv({ TELEGRAM_BOT_TOKEN: "test-token", TELEGRAM_CHAT_ID: "111" }, () =>
      notifyFollowUpReminder({
        type: "follow_up",
        reference: "FU-77",
        patientRef: "PT-4821",
        fullName: "Hana Test",
        phone: "+9647500000000",
        dueDate: "2026-12-24",
        createdAt: "2026-12-24T07:00:00.000Z",
        source: "dr-harman.vercel.app",
      }),
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = String((fetchMock.mock.calls[0][1] as RequestInit).body);
    expect(body).toContain("Follow-up due");
    expect(body).toContain("PT-4821");
    expect(body).toContain("2026-12-24");
    expect(body).not.toMatch(/notes|diagnosis/i);
  });

  it("returns false when no channel is configured", async () => {
    await withEnv({ TELEGRAM_BOT_TOKEN: "", TELEGRAM_CHAT_ID: "", LEAD_WEBHOOK_URL: "" }, async () => {
      const delivered = await notifyFollowUpReminder({
        type: "follow_up",
        reference: "FU-1",
        patientRef: "PT-1",
        fullName: "Test",
        phone: "+9647500000000",
        dueDate: "2026-12-24",
        createdAt: "2026-12-24T07:00:00.000Z",
        source: "test",
      });
      expect(delivered).toBe(false);
    });
  });
});
