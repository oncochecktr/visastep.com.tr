import { ImageResponse } from "next/og";

import { brandMarkColors, brandMarkMonogram } from "@/lib/brand-mark";

export const size = { width: 32, height: 32 };

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: brandMarkColors.background,
          borderRadius: 8,
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: brandMarkColors.foreground,
            letterSpacing: -0.5,
            fontFamily: "system-ui, Segoe UI, sans-serif",
          }}
        >
          {brandMarkMonogram}
        </div>
      </div>
    ),
    { ...size },
  );
}
