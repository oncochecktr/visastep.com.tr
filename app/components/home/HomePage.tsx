"use client";

import Link from "next/link";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { DividerBeam } from "@/app/components/site/DividerBeam";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { SiteLogo } from "@/app/components/SiteLogo";
import { homeCopy } from "@/lib/locales/home";
import type { Locale } from "@/lib/locales/home";
import { contactEmail, contactPhoneDisplay, contactWhatsappE164 } from "@/lib/seo";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

export function HomePage() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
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
    <SiteLayout>
      <section className="relative border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <DividerBeam />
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

      <section
        id="sss"
        className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50"
      >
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
    </SiteLayout>
  );
}
