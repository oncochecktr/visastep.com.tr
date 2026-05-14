import { ImageResponse } from "next/og";

import { siteBrand, siteTitle } from "@/lib/seo";

export const alt = siteBrand;

export const size = { width: 1200, height: 630 };

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0c1a2e 0%, #152a45 55%, #1e3a5f 100%)",
          padding: "72px 80px",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700, color: "#ffffff", letterSpacing: -2 }}>{siteBrand}</div>
        <div
          style={{
            marginTop: 20,
            fontSize: 30,
            fontWeight: 500,
            color: "#cbd5e1",
            maxWidth: 980,
            lineHeight: 1.35,
          }}
        >
          {siteTitle}
        </div>
      </div>
    ),
    { ...size },
  );
}
