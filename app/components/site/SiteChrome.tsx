"use client";

import type { ReactNode } from "react";
import { SiteFooter } from "@/app/components/site/SiteFooter";
import { SiteHeader } from "@/app/components/site/SiteHeader";

/** Header + main + footer — client (locale, nav). Sunucu sayfaları için `SiteLayout` kullanın. */
export function SiteChrome({
  children,
  mainClassName = "",
}: {
  children: ReactNode;
  mainClassName?: string;
}) {
  return (
    <div className="flex min-h-full flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <SiteHeader />
      <main
        id="icerik"
        className={`main-with-wa-float min-w-0 flex-1 scroll-mt-20 overflow-x-clip outline-none ${mainClassName}`.trim()}
        tabIndex={-1}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
