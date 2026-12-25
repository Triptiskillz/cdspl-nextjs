import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

// Default social-share image for every page (1200×630), generated at build time.
export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  // The logo is black and red; its black letters turn white on this dark background.
  const logo = (await readFile(join(process.cwd(), "public/logo.svg"), "utf8")).replace('fill="#000"', 'fill="#fff"').replace("#f40000", "#ff4d4f");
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
        <img src={`data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`} alt="" width={832} height={120} style={{ marginTop: 28 }} />
        <div style={{ fontSize: 32, marginTop: 24, maxWidth: 900, opacity: 0.9 }}>
          {siteConfig.motto}
        </div>
      </div>
    ),
    size,
  );
}
