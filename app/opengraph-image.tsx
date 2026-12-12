import { ImageResponse } from "next/og";
import { profile } from "./data/portfolio";

export const alt = `${profile.name}, Software Engineer and MERN Stack Developer`;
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#090c12",
          color: "#e8ecf3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#e8ecf3",
              color: "#090c12",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            SF
          </div>
          <div style={{ fontSize: 28, color: "#8f9aad" }}>{profile.roles.join("  ·  ")}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ marginTop: 20, fontSize: 36, color: "#6ea8ff", maxWidth: 980 }}>{profile.headline}</div>
        </div>
        <div style={{ display: "flex", height: 4, width: 160, background: "#6ea8ff", borderRadius: 2 }} />
      </div>
    ),
    size
  );
}
