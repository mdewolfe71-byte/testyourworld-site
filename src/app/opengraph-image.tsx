import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_LOGO_PATH, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

// Default share picture for every page (Facebook, LinkedIn, texts, X). A page
// can override it by adding its own opengraph-image file in its folder.
export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public", SITE_LOGO_PATH));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 64,
          padding: "0 80px",
          background: "radial-gradient(circle at 30% 50%, #132040 0%, #0B1426 60%)",
          color: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 380,
            height: 380,
            borderRadius: 9999,
            background: "#FFFFFF",
            flexShrink: 0,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={logoSrc} width={350} height={350} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{SITE_NAME}</div>
          <div style={{ width: 120, height: 8, background: "#00E5FF", borderRadius: 4, margin: "32px 0" }} />
          <div style={{ fontSize: 48, color: "#00E5FF", lineHeight: 1.15 }}>{SITE_TAGLINE}</div>
        </div>
      </div>
    ),
    size,
  );
}
