import type { ReactNode } from "react";
import { SiteChrome } from "@/app/components/site/SiteChrome";

/** Sunucu kabuğu — içine sunucu + client bileşen karışık verilebilir (SEO için gerçek <a> linkleri). */
export function SiteLayout({
  children,
  mainClassName = "",
}: {
  children: ReactNode;
  mainClassName?: string;
}) {
  return <SiteChrome mainClassName={mainClassName}>{children}</SiteChrome>;
}
