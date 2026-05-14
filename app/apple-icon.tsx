import { ImageResponse } from "next/og";

import { siteBrand } from "@/lib/seo";

export const size = { width: 512, height: 512 };

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #0c1a2e 0%, #152a45 100%)",
          padding: 48,
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: -1,
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          {siteBrand}
        </div>
      </div>
    ),
    { ...size },
  );
}
