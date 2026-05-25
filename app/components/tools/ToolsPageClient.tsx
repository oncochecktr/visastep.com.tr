"use client";

import { useMemo, useSyncExternalStore } from "react";
import { ToolsGrid } from "@/app/components/tools/ToolsGrid";
import { homeHeadingClass, homeSubheadingClass } from "@/app/components/home/home-styles";
import type { Locale } from "@/lib/locales/home";
import { toolsCopy } from "@/lib/locales/tools";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

export function ToolsPageClient() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const copy = useMemo(() => toolsCopy[locale], [locale]);

  return (
    <>
      <header className="max-w-2xl">
        <h1 className={homeHeadingClass}>{copy.title}</h1>
        <p className={homeSubheadingClass}>{copy.subtitle}</p>
      </header>
      <ToolsGrid copy={copy} />
    </>
  );
}
