"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { LanguageToggle } from "@/app/components/site/LanguageToggle";
import { SiteLogo } from "@/app/components/SiteLogo";
import { homeCopy, type Locale } from "@/lib/locales/home";
import { homeSectionHref } from "@/lib/nav";
import { siteBrand } from "@/lib/seo";
import {
  LOCALE_CHANGE_EVENT,
  persistLocale,
  readLocale,
  subscribeLocale,
} from "@/lib/visastep-prefs";

export function SiteHeader() {
  const hydrated = useRef(false);
  const pathname = usePathname();

  const locale = useSyncExternalStore<Locale>(
    subscribeLocale,
    () => (hydrated.current ? readLocale() : "tr"),
    () => "tr",
  );

  useEffect(() => {
    hydrated.current = true;
    queueMicrotask(() => {
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    });
  }, []);

  const persistLocaleCb = useCallback((next: Locale) => {
    persistLocale(next);
  }, []);

  const t = useMemo(() => homeCopy[locale], [locale]);
  const onBlog = pathname === "/blog" || pathname.startsWith("/blog/");
  const onHome = pathname === "/";
  const sectionHref = (id: string) => (onHome ? `#${id}` : homeSectionHref(id));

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
          className="z-10 col-span-1 flex min-w-0 shrink-0 items-center gap-2 text-navy-900 dark:text-slate-100 md:col-auto"
          aria-label={siteBrand}
        >
          <span className="flex min-w-0 items-center gap-2">
            <SiteLogo size="header" decorative />
            <span className="hidden text-sm font-normal text-slate-600 dark:text-slate-300 sm:inline">
              {t.brandSubtitle}
            </span>
          </span>
        </Link>

        <nav
          className="col-span-2 hidden min-w-0 justify-self-center md:col-span-1 md:flex md:justify-self-auto"
          aria-label="Primary"
        >
          <div className="flex max-w-full flex-nowrap items-center justify-center gap-x-4 text-sm font-medium text-slate-700 dark:text-slate-200 xl:gap-x-6">
            {navLink(sectionHref("basvurular"), t.nav.applications)}
            {navLink(sectionHref("surec"), t.nav.process)}
            {navLink(sectionHref("fiyatlar"), t.nav.pricing)}
            {navLink("/blog", t.nav.blog, onBlog)}
            {navLink(sectionHref("oneri"), t.nav.feedback)}
            {navLink(sectionHref("iletisim"), t.nav.contact)}
            {navLink(sectionHref("sss"), t.nav.faq)}
          </div>
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
          <LanguageToggle locale={locale} persist={persistLocaleCb} buttonClassName="px-2.5 py-2 sm:px-3" />
          <Link
            href="/basvuru"
            className="hidden rounded-md bg-navy-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500 sm:inline-flex"
          >
            {t.nav.apply}
          </Link>
        </div>
      </div>

      <nav
        className="flex flex-col gap-3 border-t border-slate-100 px-4 py-3 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-200 md:hidden"
        aria-label="Mobile"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-2">
          <a href={sectionHref("basvurular")}>{t.nav.applications}</a>
          <a href={sectionHref("surec")}>{t.nav.process}</a>
          <a href={sectionHref("fiyatlar")}>{t.nav.pricing}</a>
          <Link href="/blog" className={onBlog ? "font-semibold text-navy-900 dark:text-sky-400" : undefined}>
            {t.nav.blog}
          </Link>
          <a href={sectionHref("oneri")}>{t.nav.feedback}</a>
          <a href={sectionHref("iletisim")}>{t.nav.contact}</a>
          <a href={sectionHref("sss")}>{t.nav.faq}</a>
          <Link href="/basvuru" className="font-semibold text-navy-900 dark:text-sky-400">
            {t.nav.apply}
          </Link>
        </div>
      </nav>
    </header>
  );
}
