"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { hasCookieConsent, subscribeCookieConsent } from "@/lib/cookie-consent";
import type { HomeCopy } from "@/lib/locales/home";
import { subscribeLocale } from "@/lib/visastep-prefs";
import {
  persistHomeOnboardingDone,
  readHomeOnboardingDone,
  setHomeTourActive,
} from "@/lib/visastep-onboarding";

type OnboardingCopy = HomeCopy["onboarding"];

type SpotlightRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

const PADDING = 10;
const TOUR_TARGET_CLASS = "tour-spotlight-target";
const WA_FLOAT_RESERVE_PX = 88;

function queryTarget(targetId: string): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[data-tour="${targetId}"]`);
}

function measureTarget(el: HTMLElement): SpotlightRect {
  const r = el.getBoundingClientRect();
  return {
    top: Math.max(8, r.top - PADDING),
    left: Math.max(8, r.left - PADDING),
    width: r.width + PADDING * 2,
    height: r.height + PADDING * 2,
  };
}

function viewportSize(): { width: number; height: number; offsetTop: number } {
  const vv = window.visualViewport;
  return {
    width: vv?.width ?? window.innerWidth,
    height: vv?.height ?? window.innerHeight,
    offsetTop: vv?.offsetTop ?? 0,
  };
}

function placeTooltip(rect: SpotlightRect): { top: number; left: number; maxWidth: number } {
  const { width: vw, height: vh, offsetTop } = viewportSize();
  const margin = 16;
  const bottomReserve = WA_FLOAT_RESERVE_PX + 16;
  const cardWidth = Math.min(360, vw - margin * 2);
  let left = rect.left;
  if (left + cardWidth > vw - margin) {
    left = vw - cardWidth - margin;
  }
  left = Math.max(margin, left);

  const estimatedHeight = 220;
  const below = rect.top + rect.height + 14 + offsetTop;
  const above = rect.top - estimatedHeight - 14 + offsetTop;
  const preferAbove = rect.top + rect.height > vh * 0.42;
  const fitsBelow = below + estimatedHeight < vh + offsetTop - bottomReserve;
  const fitsAbove = above >= margin + offsetTop;

  let top: number;
  if (preferAbove && fitsAbove) {
    top = above;
  } else if (fitsBelow) {
    top = below;
  } else if (fitsAbove) {
    top = above;
  } else {
    top = Math.max(margin + offsetTop, Math.min(below, vh + offsetTop - bottomReserve - estimatedHeight));
  }

  return { top, left, maxWidth: cardWidth };
}

function SpotlightBackdrop({ rect }: { rect: SpotlightRect }) {
  const shade = "pointer-events-auto absolute bg-slate-900/78";
  const { top, left, width, height } = rect;
  const bottom = top + height;
  const right = left + width;

  return (
    <>
      <div className={shade} style={{ top: 0, left: 0, right: 0, height: top }} aria-hidden />
      <div className={shade} style={{ top, left: 0, width: left, height }} aria-hidden />
      <div className={shade} style={{ top, left: right, right: 0, height }} aria-hidden />
      <div className={shade} style={{ top: bottom, left: 0, right: 0, bottom: 0 }} aria-hidden />
      <div
        className="pointer-events-none absolute rounded-xl ring-2 ring-sky-400 ring-offset-2 ring-offset-transparent dark:ring-sky-500"
        style={{ top, left, width, height }}
        aria-hidden
      />
    </>
  );
}

type HomeOnboardingTourProps = {
  copy: OnboardingCopy;
};

export function HomeOnboardingTour({ copy }: HomeOnboardingTourProps) {
  const [active, setActive] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [spotlight, setSpotlight] = useState<SpotlightRect | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ top: number; left: number; maxWidth: number } | null>(null);

  const steps = copy.steps;
  const step = steps[stepIndex];
  const total = steps.length;

  const finish = useCallback(() => {
    persistHomeOnboardingDone();
    setHomeTourActive(false);
    setActive(false);
    document.querySelectorAll(`.${TOUR_TARGET_CLASS}`).forEach((el) => {
      el.classList.remove(TOUR_TARGET_CLASS, "relative", "z-[203]");
    });
  }, []);

  const goNext = useCallback(() => {
    if (stepIndex >= total - 1) {
      finish();
      return;
    }
    setStepIndex((i) => i + 1);
  }, [stepIndex, total, finish]);

  const updateGeometry = useCallback(() => {
    if (!step) return;
    const el = queryTarget(step.target);
    if (!el) {
      setSpotlight(null);
      setTooltipPos(null);
      return;
    }
    document.querySelectorAll(`.${TOUR_TARGET_CLASS}`).forEach((node) => {
      node.classList.remove(TOUR_TARGET_CLASS, "relative", "z-[203]");
    });
    el.classList.add(TOUR_TARGET_CLASS, "relative", "z-[203]");
    const rect = measureTarget(el);
    setSpotlight(rect);
    setTooltipPos(placeTooltip(rect));
  }, [step]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 1279px)").matches;
    if (reduced || narrow || readHomeOnboardingDone()) return;

    let timer: number | undefined;

    const startTour = () => {
      timer = window.setTimeout(() => {
        if (!readHomeOnboardingDone() && !window.matchMedia("(max-width: 1279px)").matches) {
          setActive(true);
        }
      }, 450);
    };

    if (hasCookieConsent()) {
      startTour();
    } else {
      const unsub = subscribeCookieConsent(() => {
        if (hasCookieConsent() && !readHomeOnboardingDone()) startTour();
      });
      return () => {
        unsub();
        if (timer) window.clearTimeout(timer);
      };
    }

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    setHomeTourActive(active);
    return () => setHomeTourActive(false);
  }, [active]);

  useLayoutEffect(() => {
    if (!active || !step) return;
    const el = queryTarget(step.target);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    updateGeometry();
    const t = window.setTimeout(updateGeometry, 450);
    return () => window.clearTimeout(t);
  }, [active, stepIndex, step, updateGeometry]);

  useEffect(() => {
    if (!active || !step) return;
    const el = queryTarget(step.target);
    if (el) return;
    const t = window.setTimeout(() => {
      if (stepIndex >= total - 1) finish();
      else setStepIndex((i) => i + 1);
    }, 80);
    return () => window.clearTimeout(t);
  }, [active, step, stepIndex, total, finish]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, finish]);

  useEffect(() => {
    if (!active) return;
    const onLayout = () => updateGeometry();
    window.addEventListener("resize", onLayout);
    window.addEventListener("scroll", onLayout, true);
    const vv = window.visualViewport;
    vv?.addEventListener("resize", onLayout);
    vv?.addEventListener("scroll", onLayout);
    return () => {
      window.removeEventListener("resize", onLayout);
      window.removeEventListener("scroll", onLayout, true);
      vv?.removeEventListener("resize", onLayout);
      vv?.removeEventListener("scroll", onLayout);
    };
  }, [active, updateGeometry]);

  useEffect(() => {
    const unsub = subscribeLocale(() => {
      if (active) updateGeometry();
    });
    return unsub;
  }, [active, updateGeometry]);

  if (!active || !step || !spotlight || !tooltipPos) return null;

  const progress = copy.progress
    .replace("{current}", String(stepIndex + 1))
    .replace("{total}", String(total));

  return (
    <div
      className="fixed inset-0 z-[200]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-onboarding-title"
      aria-describedby="home-onboarding-body"
      onClick={goNext}
    >
      <SpotlightBackdrop rect={spotlight} />

      <div
        className="pointer-events-auto absolute z-[202] rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-900/20 dark:border-slate-600 dark:bg-slate-900"
        style={{
          top: tooltipPos.top,
          left: tooltipPos.left,
          width: tooltipPos.maxWidth,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs font-medium text-sky-600 dark:text-sky-400">{progress}</p>
        <h2 id="home-onboarding-title" className="mt-1 text-base font-semibold text-navy-900 dark:text-slate-50">
          {step.title}
        </h2>
        <p id="home-onboarding-body" className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {step.body}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={goNext}
            className="rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            {stepIndex >= total - 1 ? copy.finish : copy.next}
          </button>
          <button
            type="button"
            onClick={finish}
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-slate-200"
          >
            {copy.skip}
          </button>
        </div>
      </div>
    </div>
  );
}
