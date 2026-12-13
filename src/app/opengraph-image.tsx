import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

// Default social-share image for every page (1200×630), generated at build time.
export const alt = siteConfig.name;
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
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #a80708 0%, #000000 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 32, opacity: 0.8 }}>{siteConfig.tagline}</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, marginTop: 16, letterSpacing: -2 }}>
          <span>My</span>
          <span style={{ color: "#ff4d4f" }}>skills</span>
          <span>versity</span>
        </div>
        <div style={{ fontSize: 32, marginTop: 24, maxWidth: 900, opacity: 0.9 }}>
          {siteConfig.motto}
        </div>
      </div>
    ),
    size,
  );
}
