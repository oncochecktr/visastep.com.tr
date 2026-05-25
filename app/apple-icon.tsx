import { ImageResponse } from "next/og";

import { brandMarkColors, brandMarkMonogram } from "@/lib/brand-mark";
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
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 200,
              height: 200,
              borderRadius: 48,
              background: brandMarkColors.background,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 96,
              fontWeight: 700,
              color: brandMarkColors.foreground,
              letterSpacing: -2,
            }}
          >
            {brandMarkMonogram}
          </div>
          <div
            style={{
              fontSize: 40,
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: -1,
              textAlign: "center",
            }}
          >
            {siteBrand}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
