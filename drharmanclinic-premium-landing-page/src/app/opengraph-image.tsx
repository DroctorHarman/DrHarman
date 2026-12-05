import { ImageResponse } from "next/og";

export const alt = "Dr. Harman Saber Nanekeli — General & Laparoscopic Surgeon, CMC Private Hospital, Erbil";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0E2A28 0%, #0F4C48 70%, #175C55 100%)",
          color: "#F5F8F7",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 16,
              border: "2px solid #AED5CD",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              color: "#D7EAE5",
            }}
          >
            HSN
          </div>
          <div style={{ fontSize: 28, color: "#BCCDC9" }}>CMC Private Hospital · Koya Street, Erbil</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.15 }}>Dr. Harman Saber Nanekeli</div>
          <div style={{ fontSize: 34, color: "#D7EAE5" }}>Senior Specialist in General &amp; Laparoscopic Surgery</div>
          <div style={{ fontSize: 26, color: "#F3E6C8", letterSpacing: 1 }}>
            MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #294845",
            paddingTop: 28,
            fontSize: 28,
          }}
        >
          <div>Sat–Wed 16:00–19:30 (GMT+3) · Thu/Fri Closed</div>
          <div style={{ fontWeight: 700 }}>+964 750 357 7951</div>
        </div>
      </div>
    ),
    size,
  );
}
