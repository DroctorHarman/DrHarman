import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Dr. Harman Saber Nanekeli — General & Laparoscopic Surgeon, CMC Private Hospital, Erbil";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read at build/prerender time so the static OG card embeds the real clinic portrait.
// Fail soft: a missing portrait must not crash OG generation for all locales.
let portraitSrc: string | null = null;
try {
  const portraitData = readFileSync(join(process.cwd(), "public/images/dr-harman-portrait.jpg"));
  portraitSrc = `data:image/jpeg;base64,${portraitData.toString("base64")}`;
} catch {
  portraitSrc = null;
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 44,
          background: "linear-gradient(135deg, #0E2A28 0%, #0F4C48 65%, #175C55 100%)",
          color: "#F5F8F7",
          padding: "52px 60px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                border: "2px solid #AED5CD",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 700,
                color: "#D7EAE5",
              }}
            >
              HSN
            </div>
            <div style={{ fontSize: 24, color: "#BCCDC9" }}>CMC Private Hospital · Koya Street, Erbil</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.12 }}>Dr. Harman Saber Nanekeli</div>
            <div style={{ fontSize: 28, color: "#D7EAE5", lineHeight: 1.3 }}>
              Senior Specialist in General &amp; Laparoscopic Surgery
            </div>
            <div style={{ fontSize: 22, color: "#F3E6C8", letterSpacing: 0.5 }}>
              MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              borderTop: "1px solid #294845",
              paddingTop: 20,
              fontSize: 24,
            }}
          >
            <div style={{ color: "#D7EAE5" }}>Sat–Wed 16:00–19:30 (GMT+3) · Thu/Fri Closed</div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
              <div>+964 750 357 7951</div>
              <div style={{ fontWeight: 400, color: "#BCCDC9" }}>www.cmcph.net</div>
            </div>
          </div>
        </div>

        {portraitSrc ? (
          <img
            src={portraitSrc}
            width={312}
            height={516}
            alt=""
            style={{
              width: 312,
              height: 516,
              objectFit: "cover",
              borderRadius: "156px 156px 24px 24px",
              border: "3px solid rgba(215, 234, 229, 0.45)",
              flexShrink: 0,
            }}
          />
        ) : null}
      </div>
    ),
    size,
  );
}
