"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import type { HomeCopy } from "@/lib/locales/home";
import { subscribeLocale } from "@/lib/visastep-prefs";
import { persistHomeOnboardingDone, readHomeOnboardingDone } from "@/lib/visastep-onboarding";

type OnboardingCopy = HomeCopy["onboarding"];

type SpotlightRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

const PADDING = 10;
const TOUR_TARGET_CLASS = "tour-spotlight-target";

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

function placeTooltip(rect: SpotlightRect): { top: number; left: number; maxWidth: number } {
  const margin = 16;
  const cardWidth = Math.min(360, window.innerWidth - margin * 2);
  let left = rect.left;
  if (left + cardWidth > window.innerWidth - margin) {
    left = window.innerWidth - cardWidth - margin;
  }
  left = Math.max(margin, left);

  const below = rect.top + rect.height + 14;
  const above = rect.top - 14;
  const estimatedHeight = 200;
  const top =
    below + estimatedHeight < window.innerHeight - margin
      ? below
      : Math.max(margin, above - estimatedHeight);

  return { top, left, maxWidth: cardWidth };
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
    setActive(false);
    document.querySelectorAll(`.${TOUR_TARGET_CLASS}`).forEach((el) => {
      el.classList.remove(TOUR_TARGET_CLASS, "relative", "z-[201]");
    });
  }, []);

  const updateGeometry = useCallback(() => {
    if (!step) return;
    const el = queryTarget(step.target);
    if (!el) {
      setSpotlight(null);
      setTooltipPos(null);
      return;
    }
    document.querySelectorAll(`.${TOUR_TARGET_CLASS}`).forEach((node) => {
      node.classList.remove(TOUR_TARGET_CLASS, "relative", "z-[201]");
    });
    el.classList.add(TOUR_TARGET_CLASS, "relative", "z-[201]");
    const rect = measureTarget(el);
    setSpotlight(rect);
    setTooltipPos(placeTooltip(rect));
  }, [step]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || readHomeOnboardingDone()) return;

    const timer = window.setTimeout(() => setActive(true), 600);

    return () => window.clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    if (!active || !step) return;
    const el = queryTarget(step.target);
    el?.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    updateGeometry();
    const t = window.setTimeout(updateGeometry, 400);
    return () => window.clearTimeout(t);
  }, [active, stepIndex, step, updateGeometry]);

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
    return () => {
      window.removeEventListener("resize", onLayout);
      window.removeEventListener("scroll", onLayout, true);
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

  const goNext = () => {
    if (stepIndex >= total - 1) {
      finish();
      return;
    }
    setStepIndex((i) => i + 1);
  };

  return (
    <div
      className="fixed inset-0 z-[200]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-onboarding-title"
      aria-describedby="home-onboarding-body"
    >
      <div className="absolute inset-0 bg-slate-900/10 pointer-events-auto" aria-hidden onClick={goNext} />
      <div
        className="pointer-events-none absolute rounded-xl ring-2 ring-sky-400 ring-offset-2 ring-offset-transparent transition-all duration-300 dark:ring-sky-500"
        style={{
          top: spotlight.top,
          left: spotlight.left,
          width: spotlight.width,
          height: spotlight.height,
          boxShadow: "0 0 0 9999px rgba(15, 23, 42, 0.78)",
        }}
        aria-hidden
      />

      <div
        className="pointer-events-auto absolute rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-900/20 dark:border-slate-600 dark:bg-slate-900"
        style={{
          top: tooltipPos.top,
          left: tooltipPos.left,
          width: tooltipPos.maxWidth,
        }}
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
