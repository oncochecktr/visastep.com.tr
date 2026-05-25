import { brandMarkColors, brandMarkMonogram } from "@/lib/brand-mark";

type BrandMarkProps = {
  className?: string;
  /** Header/footer: koyu kare + monogram. */
  variant?: "default" | "onDark";
};

export function BrandMark({ className = "h-9 w-9", variant = "default" }: BrandMarkProps) {
  const isOnDark = variant === "onDark";
  const bg = isOnDark ? "rgba(255,255,255,0.12)" : brandMarkColors.background;
  const fg = isOnDark ? "#7dd3fc" : brandMarkColors.foreground;

  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="32" height="32" rx="8" fill={bg} />
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fill={fg}
        fontFamily="ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
        fontSize="14"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        {brandMarkMonogram}
      </text>
    </svg>
  );
}
