import { BrandMark } from "@/app/components/BrandMark";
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

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${textColor}`}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": siteBrand })}
    >
      <BrandMark className={iconClass} variant={isOnDark ? "onDark" : "default"} />
      <span className={`whitespace-nowrap ${textClass}`}>{siteBrand}</span>
    </span>
  );
}
