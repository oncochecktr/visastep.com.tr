"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { SiteLogo } from "@/app/components/SiteLogo";
import { homeCopy } from "@/lib/locales/home";
import type { Locale } from "@/lib/locales/home";
import { contactEmail, contactPhoneDisplay, contactWhatsappE164 } from "@/lib/seo";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import type { BlogPost } from "@/lib/blog";
import type { FeeRecord } from "@/visa-intelligence/models/fee-record";
import { ApplicationTypeCards } from "./ApplicationTypeCards";
import { HomeScrollManager } from "./HomeScrollManager";
import { HeroSection } from "./HeroSection";
import { BlogPreviewSection } from "./BlogPreviewSection";
import { CommonMistakes } from "./CommonMistakes";
import { DilekcePromoStrip } from "./DilekcePromoStrip";
import { TradeDiscoveryPreview } from "./TradeDiscoveryPreview";
import { UsDs160PrioritySection } from "./UsDs160PrioritySection";
import { FamilyReunificationSection } from "./FamilyReunificationSection";
import { WorkPermitSection } from "./WorkPermitSection";
import { DocumentChecklist } from "./DocumentChecklist";
import { FaqSection } from "./FaqSection";
import { HeroTicker } from "./HeroTicker";
import { HeroTrustStrip } from "./HeroTrustStrip";
import { IndiaTouristSection } from "./IndiaTouristSection";
import { OperationalHelpers } from "./OperationalHelpers";
import { OtherVisaSupportsIntro } from "./OtherVisaSupportsIntro";
import { PreEvaluationCta } from "./PreEvaluationCta";
import { PricingSection } from "./PricingSection";
import { ProcessFlow } from "./ProcessFlow";
import { TestimonialsStrip } from "./TestimonialsStrip";
import { TransparencyStrip } from "./TransparencyStrip";
import { TouristSchengenSection } from "./TouristSchengenSection";

const HomeOnboardingTour = dynamic(
  () => import("./HomeOnboardingTour").then((m) => ({ default: m.HomeOnboardingTour })),
  { ssr: false },
);

const ProductFeedbackSection = dynamic(
  () => import("./ProductFeedbackSection").then((m) => ({ default: m.ProductFeedbackSection })),
);
export function HomePage({
  latestPosts = [],
  feeRecords = [],
}: {
  latestPosts?: BlogPost[];
  feeRecords?: FeeRecord[];
}) {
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
    <>
      <HomeScrollManager />
      <HomeOnboardingTour copy={t.onboarding} />

      <UsDs160PrioritySection copy={t.landingDs160} locale={locale} />
      <HeroTicker copy={t.heroTicker} feeRecords={feeRecords} />
      <OtherVisaSupportsIntro />
      <HeroSection copy={t.hero} />
      <TouristSchengenSection copy={t.checklist} locale={locale} />
      <IndiaTouristSection locale={locale} />
      <TradeDiscoveryPreview copy={t.tradeDiscoveryPreview} />
      <FamilyReunificationSection copy={t.familyReunification} />
      <WorkPermitSection copy={t.workPermit} />
      <DilekcePromoStrip copy={t.dilekcePromo} />
      <HeroTrustStrip copy={t.trustStrip} />
      <TransparencyStrip copy={t.transparency} />
      <ApplicationTypeCards copy={t.applicationTypes} />
      <TestimonialsStrip copy={t.testimonials} />
      <PreEvaluationCta copy={t.preEvaluation} />
      <BlogPreviewSection posts={latestPosts} copy={t.blogPreview} />
      <OperationalHelpers copy={t.operationalHelpers} />
      <ProcessFlow copy={t.processFlow} />
      <CommonMistakes copy={t.commonMistakes} />
      <DocumentChecklist copy={t.checklist} />

      <PricingSection copy={t.pricing} />

      <FaqSection copy={t.faq} />

      <ProductFeedbackSection copy={t.productFeedback} />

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
              <p className="mt-4 text-sm text-slate-300">{t.contact.body}</p>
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
    </>
  );
}
