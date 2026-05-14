import { siteBrand } from "@/lib/seo";

type SiteLogoProps = {
  variant?: "default" | "onDark";
  size?: "header" | "footer" | "contact";
  /** Header link gibi üst öğede zaten `aria-label` varsa tekrar okunmasın. */
  decorative?: boolean;
};

export function SiteLogo({
  variant = "default",
  size = "header",
  decorative = false,
}: SiteLogoProps) {
  const isOnDark = variant === "onDark";
  const iconClass =
    size === "header"
      ? "h-9 w-9 sm:h-10 sm:w-10"
      : size === "footer"
        ? "h-8 w-8"
        : "h-8 w-8";
  const textClass =
    size === "header"
      ? "text-lg font-bold tracking-tight sm:text-xl"
      : "text-base font-bold tracking-tight sm:text-lg";

  const textColor = isOnDark ? "text-white" : "text-navy-900 dark:text-slate-100";
  const iconColor = isOnDark ? "text-sky-400" : "text-sky-600 dark:text-sky-400";

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${textColor}`}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": siteBrand })}
    >
      <svg
        className={`shrink-0 ${iconClass} ${iconColor}`}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.568.75.75 0 0 0 0-1.284A60.517 60.517 0 0 0 3.478 2.404Z" />
      </svg>
      <span className={`whitespace-nowrap ${textClass}`}>{siteBrand}</span>
    </span>
  );
}
