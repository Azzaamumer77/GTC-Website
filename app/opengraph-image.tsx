import { ImageResponse } from "next/og";

export const alt = "GlobeTrek Consultants — Study in Turkey";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(135deg, #0d1240 0%, #111749 50%, #2B3799 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 30, color: "#F5A623", letterSpacing: 4, textTransform: "uppercase", display: "flex" }}>
          GlobeTrek Consultants
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, marginTop: 24, display: "flex" }}>
          Find Your Degree in Turkey
        </div>
        <div style={{ fontSize: 34, color: "rgba(255,255,255,0.75)", marginTop: 28, display: "flex" }}>
          1,000+ programs · Free expert guidance · Admission to visa
        </div>
      </div>
    ),
    size,
  );
}
