import { ImageResponse } from "next/og";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#f5f3ee",
          color: "#20211f",
          border: "1px solid #d9d9d2",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: 5 }}>
          HENDRIX
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: 70, fontWeight: 500, lineHeight: 1.05 }}>
            Technology, creativity, and everything between.
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#686b68" }}>
            Testimony Moronkola
          </div>
        </div>
        <div style={{ display: "flex", width: 86, height: 5, backgroundColor: "#235fbd" }} />
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
