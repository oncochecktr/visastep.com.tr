"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/locales/home";
import { homeCopy, locales } from "@/lib/locales/home";
import { SiteLogo } from "@/app/components/SiteLogo";
import { contactEmail, contactPhoneDisplay, contactWhatsappE164, siteBrand } from "@/lib/seo";
import {
  LOCALE_CHANGE_EVENT,
  persistLargeText,
  persistLocale,
  persistTheme,
  readLargeText,
  readLocale,
  readTheme,
  subscribeLargeText,
  subscribeLocale,
  subscribeTheme,
  type ThemeMode,
} from "@/lib/visastep-prefs";

function LanguageToggle({
  locale,
  persist,
  buttonClassName,
}: {
  locale: Locale;
  persist: (next: Locale) => void;
  buttonClassName: string;
}) {
  return (
    <div
      className="flex rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium shadow-sm dark:border-slate-600 dark:bg-slate-800/80"
      role="group"
      aria-label="Language"
    >
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => persist(code)}
          aria-pressed={locale === code}
          className={`relative z-10 cursor-pointer touch-manipulation rounded uppercase transition ${buttonClassName} ${
            locale === code
              ? "bg-white text-navy-900 shadow-sm dark:bg-slate-700 dark:text-slate-100"
              : "text-slate-600 hover:bg-white/80 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-white"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

function ThemeToggle({
  mode,
  persist,
  labels,
}: {
  mode: ThemeMode;
  persist: (next: ThemeMode) => void;
  labels: { light: string; dark: string; system: string; group: string };
}) {
  const modes: ThemeMode[] = ["light", "dark", "system"];
  return (
    <div
      className="flex rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium shadow-sm dark:border-slate-600 dark:bg-slate-800/80"
      role="group"
      aria-label={labels.group}
    >
      {modes.map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => persist(m)}
          aria-pressed={mode === m}
          className={`cursor-pointer touch-manipulation rounded px-2 py-2 transition sm:px-2.5 ${
            mode === m
              ? "bg-white text-navy-900 shadow-sm dark:bg-slate-700 dark:text-slate-100"
              : "text-slate-600 hover:bg-white/80 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-white"
          }`}
        >
          {m === "light" ? labels.light : m === "dark" ? labels.dark : labels.system}
        </button>
      ))}
    </div>
  );
}

export function HomePage() {
  const hydrated = useRef(false);

  const locale = useSyncExternalStore<Locale>(
    subscribeLocale,
    () => (hydrated.current ? readLocale() : "tr"),
    () => "tr",
  );

  const themeMode = useSyncExternalStore(
    subscribeTheme,
    () => readTheme(),
    () => "system" as ThemeMode,
  );

  const largeText = useSyncExternalStore(subscribeLargeText, readLargeText, () => false);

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

  const toggleLargeText = useCallback(() => {
    persistLargeText(!largeText);
  }, [largeText]);

  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleContactSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (contactStatus === "sending") return;

      const form = event.currentTarget;
      const data = new FormData(form);
      const name = String(data.get("name") ?? "").trim();
      const email = String(data.get("email") ?? "").trim();
      const message = String(data.get("message") ?? "").trim();

      if (!name || !email || !message) {
        setContactStatus("error");
        return;
      }

      setContactStatus("sending");

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message }),
        });

        if (!res.ok) {
          setContactStatus("error");
          return;
        }

        form.reset();
        setContactStatus("success");
      } catch {
        setContactStatus("error");
      }
    },
    [contactStatus],
  );

  const t = useMemo(() => homeCopy[locale], [locale]);

  return (
    <div className="flex min-h-full flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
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
              <a href="#nasil-calisir" className="transition hover:text-navy-900 dark:hover:text-white">
                {t.nav.howItWorks}
              </a>
              <a href="#hizmetler" className="transition hover:text-navy-900 dark:hover:text-white">
                {t.nav.services}
              </a>
              <a href="#fiyatlar" className="transition hover:text-navy-900 dark:hover:text-white">
                {t.nav.pricing}
              </a>
              <a href="#sss" className="transition hover:text-navy-900 dark:hover:text-white">
                {t.nav.faq}
              </a>
              <a href="#iletisim" className="transition hover:text-navy-900 dark:hover:text-white">
                {t.nav.contact}
              </a>
            </div>
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
            <LanguageToggle locale={locale} persist={persistLocaleCb} buttonClassName="px-2.5 py-2 sm:px-3" />
            <a
              href="#iletisim"
              className="hidden rounded-md bg-navy-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500 sm:inline-flex"
            >
              {t.nav.apply}
            </a>
          </div>
        </div>

        <nav
          className="flex flex-col gap-3 border-t border-slate-100 px-4 py-3 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-200 md:hidden"
          aria-label="Mobile"
        >
          <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-2">
            <a href="#nasil-calisir">{t.nav.howItWorks}</a>
            <a href="#hizmetler">{t.nav.services}</a>
            <a href="#fiyatlar">{t.nav.pricing}</a>
            <a href="#sss">{t.nav.faq}</a>
            <a href="#iletisim">{t.nav.contact}</a>
            <a href="#iletisim" className="font-semibold text-navy-900 dark:text-sky-400">
              {t.nav.apply}
            </a>
          </div>
        </nav>
      </header>

      <main id="icerik" className="flex-1 scroll-mt-20 outline-none" tabIndex={-1}>
        <section className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.5rem] lg:leading-tight dark:text-slate-50">
                {t.hero.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-700 sm:text-xl dark:text-slate-300">{t.hero.lead}</p>
              <p className="mt-4 border-l-4 border-navy-900 pl-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:border-sky-500 dark:text-slate-400">
                {t.hero.trust}
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#iletisim"
                  className="inline-flex items-center justify-center rounded-md bg-navy-900 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  {t.hero.ctaPrimary}
                </a>
                <a
                  href="#hizmetler"
                  className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="nasil-calisir"
          className="scroll-mt-20 border-b border-slate-100 bg-white py-14 dark:border-slate-800 dark:bg-slate-950 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{t.howItWorks.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.howItWorks.intro}</p>
            <ol className="mt-10 grid list-none gap-8 md:grid-cols-3" role="list">
              {t.howItWorks.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white dark:bg-sky-600"
                    aria-hidden
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-navy-900 dark:text-slate-100">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.body}</p>
                    {index === 0 ? (
                      <a
                        href="#iletisim"
                        className="mt-3 inline-flex text-sm font-semibold text-sky-600 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-500 dark:text-sky-400 dark:decoration-sky-400/40 dark:hover:text-sky-300"
                      >
                        {t.howItWorks.contactFormCta}
                      </a>
                    ) : null}
                    {index === 1 ? (
                      <a
                        href={`https://wa.me/${contactWhatsappE164}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex text-sm font-semibold text-sky-600 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-500 dark:text-sky-400 dark:decoration-sky-400/40 dark:hover:text-sky-300"
                      >
                        {t.howItWorks.whatsappCta}
                      </a>
                    ) : null}
                    {index === 2 ? (
                      <p className="mt-3">
                        <Link
                          href="/kvkk"
                          className="text-sm font-semibold text-sky-600 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-500 dark:text-sky-400 dark:decoration-sky-400/40 dark:hover:text-sky-300"
                        >
                          {t.howItWorks.kvkkLink}
                        </Link>
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="hizmetler" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{t.services.title}</h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.services.items.map((item) => (
                <li
                  key={item.title}
                  className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600"
                >
                  <h3 className="font-semibold text-navy-900 dark:text-slate-100">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="fiyatlar"
          className="scroll-mt-20 border-y border-slate-100 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{t.pricing.title}</h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{t.pricing.note}</p>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {t.pricing.plans.map((plan) => (
                <div
                  key={plan.name}
                  className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-navy-900 dark:text-slate-100">{plan.name}</h3>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{plan.price}</p>
                  </div>
                  <ul className="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    {plan.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-900 dark:bg-sky-500"
                          aria-hidden
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sss" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{t.faq.title}</h2>
            <div className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900">
              {t.faq.items.map((item) => (
                <details key={item.q} className="group px-5 py-4">
                  <summary className="cursor-pointer list-none font-medium text-navy-900 marker:content-none dark:text-slate-100 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-3">
                      <span>{item.q}</span>
                      <svg
                        className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180 dark:text-slate-500"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden
                      >
                        <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="iletisim" className="scroll-mt-20 bg-navy-900 py-16 text-white sm:py-20 dark:bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span aria-hidden>
                    <SiteLogo variant="onDark" size="contact" decorative />
                  </span>
                  <h2 className="text-2xl font-semibold">{t.contact.title}</h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-200">{t.contact.body}</p>
                <p className="mt-6 text-sm text-slate-300">
                  <span className="font-medium text-white">{t.contact.emailLabel}:</span>{" "}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="underline decoration-slate-400 underline-offset-2 hover:text-white"
                  >
                    {contactEmail}
                  </a>
                </p>
                <p className="mt-3 text-sm text-slate-300">
                  <span className="font-medium text-white">{t.contact.whatsappLabel}:</span>{" "}
                  <a
                    href={`https://wa.me/${contactWhatsappE164}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-slate-400 underline-offset-2 hover:text-white"
                  >
                    {contactPhoneDisplay}
                  </a>
                </p>
              </div>
              <form
                className="space-y-4 rounded-lg border border-white/15 bg-white/5 p-6 backdrop-blur"
                noValidate
                onSubmit={handleContactSubmit}
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wide text-slate-300"
                  >
                    {t.contactForm.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    disabled={contactStatus === "sending"}
                    className="mt-1.5 w-full rounded border border-white/20 bg-navy-950/50 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/30"
                    placeholder=""
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wide text-slate-300"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={contactStatus === "sending"}
                    className="mt-1.5 w-full rounded border border-white/20 bg-navy-950/50 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/30"
                    placeholder=""
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs font-medium uppercase tracking-wide text-slate-300"
                  >
                    {t.contactForm.messageLabel}
                  </label>
                  <textarea
                    id="contact-msg"
                    name="message"
                    rows={4}
                    required
                    disabled={contactStatus === "sending"}
                    className="mt-1.5 w-full resize-y rounded border border-white/20 bg-navy-950/50 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/30"
                  />
                </div>
                <button
                  type="submit"
                  disabled={contactStatus === "sending"}
                  className="w-full rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto dark:bg-slate-100 dark:text-slate-900"
                >
                  {contactStatus === "sending" ? t.contactForm.sending : t.contactForm.submit}
                </button>
                {contactStatus === "success" ? (
                  <p className="text-sm text-emerald-300" role="status">
                    {t.contactForm.success}
                  </p>
                ) : contactStatus === "error" ? (
                  <p className="text-sm text-red-300" role="alert">
                    {t.contactForm.error}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400">{t.contactForm.requiredNote}</p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-3 sm:max-w-md">
              <SiteLogo size="footer" />
              <p className="text-sm font-medium text-navy-900 dark:text-slate-100">{t.brandSubtitle}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{t.footer.privacyNote}</p>
            </div>
            <div className="flex flex-col gap-3 text-sm sm:items-end">
              <a href="/kvkk" className="font-medium text-navy-900 hover:underline dark:text-sky-400 dark:hover:text-sky-300">
                {t.footer.kvkk}
              </a>
              <p className="text-slate-500 dark:text-slate-500">
                © {new Date().getFullYear()} {t.footer.rights}
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-6 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-2 sm:items-end sm:gap-8">
            <div className="flex min-w-0 flex-col gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.a11y.themeLabel}</span>
              <ThemeToggle
                mode={themeMode}
                persist={persistThemeCb}
                labels={{
                  group: t.a11y.themeLabel,
                  light: t.a11y.themeLight,
                  dark: t.a11y.themeDark,
                  system: t.a11y.themeSystem,
                }}
              />
            </div>
            <div className="flex min-w-0 flex-col gap-2 sm:items-end">
              <button
                type="button"
                aria-pressed={largeText}
                title={t.a11y.largeTextHint}
                onClick={toggleLargeText}
                className={`touch-manipulation w-fit rounded-md border px-3 py-2 text-xs font-semibold transition ${
                  largeText
                    ? "border-navy-900 bg-navy-900 text-white dark:border-sky-500 dark:bg-sky-600"
                    : "border-slate-200 bg-slate-50 text-navy-900 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                {t.a11y.largeText}
              </button>
              <p className="max-w-sm text-xs leading-relaxed text-slate-500 sm:text-right dark:text-slate-500">
                {t.a11y.largeTextHint}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
