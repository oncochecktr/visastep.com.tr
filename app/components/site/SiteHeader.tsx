"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { LanguageToggle } from "@/app/components/site/LanguageToggle";
import { ThemeToggle } from "@/app/components/site/ThemeToggle";
import { SiteLogo } from "@/app/components/SiteLogo";
import { homeCopy, type Locale } from "@/lib/locales/home";
import { clearHomeSectionUrl, markHomeForceTop } from "@/lib/home-section-nav";
import { homeSectionHref } from "@/lib/nav";
import { siteBrand } from "@/lib/seo";
import {
  LOCALE_CHANGE_EVENT,
  persistLocale,
  persistTheme,
  readLocale,
  readTheme,
  subscribeLocale,
  subscribeTheme,
  type ThemeMode,
} from "@/lib/visastep-prefs";

export function SiteHeader() {
  const hydrated = useRef(false);
  const pathname = usePathname();

  const locale = useSyncExternalStore<Locale>(
    subscribeLocale,
    () => (hydrated.current ? readLocale() : "tr"),
    () => "tr",
  );
  const themeMode = useSyncExternalStore<ThemeMode>(subscribeTheme, readTheme, () => "system");
  const prefersDark = useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
    () => false,
  );
  const appearance: ThemeMode = themeMode === "system" ? (prefersDark ? "dark" : "light") : themeMode;

  useEffect(() => {
    hydrated.current = true;
    queueMicrotask(() => {
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    });
  }, []);

  const persistLocaleCb = useCallback((next: Locale) => {
    persistLocale(next);
  }, []);
  const persistThemeCb = useCallback((next: ThemeMode) => {
    persistTheme(next);
  }, []);

  const t = useMemo(() => homeCopy[locale], [locale]);
  const onBlog = pathname === "/blog" || pathname.startsWith("/blog/");
  const onTools = pathname === "/araclar";
  const onFairs = pathname === "/fuar-takvimi" || pathname.startsWith("/fuar-takvimi/");
  const onDs160 = pathname === "/abd-ds160-formu" || pathname === "/abd-vize-randevu";
  const sectionHref = (id: string) => (pathname === "/" ? `#${id}` : homeSectionHref(id));

  const handleLogoClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      markHomeForceTop();
      if (pathname === "/") {
        event.preventDefault();
        clearHomeSectionUrl();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [pathname],
  );

  const navLink = (href: string, label: string, active?: boolean) => {
    const className = active
      ? "font-semibold text-navy-900 dark:text-sky-400"
      : "transition hover:text-navy-900 dark:hover:text-white";
    if (href.startsWith("/") && !href.startsWith("/#")) {
      return (
        <Link href={href} className={className} aria-current={active ? "page" : undefined}>
          {label}
        </Link>
      );
    }
    return (
      <a href={href} className={className}>
        {label}
      </a>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-4 md:px-6 lg:px-8">
        <Link
          href="/"
          onClick={handleLogoClick}
          className="z-10 col-span-1 flex min-w-0 shrink-0 items-center gap-2 text-navy-900 dark:text-slate-100 md:col-auto"
          aria-label={siteBrand}
        >
          <span className="flex min-w-0 items-center gap-2">
            <SiteLogo size="header" decorative />
          </span>
        </Link>

        <nav
          className="col-span-2 hidden min-w-0 justify-self-center md:col-span-1 md:flex md:justify-self-auto"
          aria-label="Primary"
        >
          <div className="flex max-w-full flex-nowrap items-center justify-center gap-x-5 text-sm font-medium text-slate-700 dark:text-slate-200 xl:gap-x-8">
            <Link
              href="/abd-ds160-formu"
              className={`rounded-md px-2.5 py-1.5 font-semibold transition ${
                onDs160
                  ? "bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
                  : "bg-sky-50 text-sky-700 hover:bg-sky-100 hover:text-sky-900 dark:bg-sky-950/35 dark:text-sky-300 dark:hover:bg-sky-950/60"
              }`}
              aria-current={onDs160 ? "page" : undefined}
            >
              ABD DS-160
            </Link>
            {navLink("/araclar", t.nav.tools, onTools)}
            {navLink("/fuar-takvimi", t.nav.tradeFairs, onFairs)}
            {navLink("/blog", t.nav.blog, onBlog)}
            {navLink(sectionHref("iletisim"), t.nav.contact)}
          </div>
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
          <ThemeToggle
            mode={appearance}
            persist={persistThemeCb}
            modes={["light", "dark"]}
            labels={{
              group: t.a11y.themeLabel,
              light: t.a11y.themeLight,
              dark: t.a11y.themeDark,
              system: t.a11y.themeSystem,
            }}
          />
          <LanguageToggle locale={locale} persist={persistLocaleCb} buttonClassName="px-2.5 py-2 sm:px-3" />
          <Link
            href="/abd-ds160-formu"
            className={`hidden rounded-md px-3 py-2 text-sm font-semibold text-white transition sm:inline-flex ${
              onDs160
                ? "bg-sky-700 dark:bg-sky-500"
                : "bg-navy-900 hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
            }`}
          >
            {t.nav.apply}
          </Link>
        </div>
      </div>

      <nav
        className="flex flex-col gap-3 border-t border-slate-100 px-4 py-3 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-200 md:hidden"
        aria-label="Mobile"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href="/abd-ds160-formu" className={onDs160 ? "font-semibold text-navy-900 dark:text-sky-400" : "font-semibold text-sky-700 dark:text-sky-300"}>
            ABD DS-160
          </Link>
          <Link href="/araclar" className={onTools ? "font-semibold text-navy-900 dark:text-sky-400" : undefined}>
            {t.nav.tools}
          </Link>
          <Link href="/fuar-takvimi" className={onFairs ? "font-semibold text-navy-900 dark:text-sky-400" : undefined}>
            {t.nav.tradeFairs}
          </Link>
          <Link href="/blog" className={onBlog ? "font-semibold text-navy-900 dark:text-sky-400" : undefined}>
            {t.nav.blog}
          </Link>
          <a href={sectionHref("iletisim")}>{t.nav.contact}</a>
          <Link
            href="/abd-ds160-formu"
            className={onDs160 ? "font-semibold text-navy-900 dark:text-sky-400" : "font-semibold"}
          >
            {t.nav.apply}
          </Link>
        </div>
      </nav>
    </header>
  );
}
