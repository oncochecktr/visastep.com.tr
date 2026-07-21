"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { homeCopy, type Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

const SHOW_AFTER_PX = 420;

export function ScrollToTopButton() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const label = homeCopy[locale].a11y.scrollToTop;

  return (
    <button
      type="button"
      onClick={scrollTop}
      aria-label={label}
      title={label}
      className={[
        "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom,0px))] right-[max(1rem,env(safe-area-inset-right,0px))] z-50",
        "flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-navy-900 shadow-lg shadow-slate-900/10 backdrop-blur",
        "transition duration-300 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2",
        "dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-100 dark:hover:border-sky-600 dark:hover:bg-slate-800",
        visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      ].join(" ")}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
