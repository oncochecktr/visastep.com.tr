"use client";

import { useCallback, useId, useState } from "react";
import type { HomeCopy } from "@/lib/locales/home";
import { homeHeadingClass, homeSectionClass, homeSectionInnerClass, homeSubheadingClass } from "./home-styles";

type FeedbackCopy = HomeCopy["productFeedback"];
type FeedbackCategory = keyof FeedbackCopy["form"]["categories"];

type Props = {
  copy: FeedbackCopy;
};

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 text-violet-600 transition-transform duration-300 ease-out motion-reduce:transition-none dark:text-violet-400 ${
        open ? "rotate-180" : ""
      }`}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProductFeedbackSection({ copy }: Props) {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [category, setCategory] = useState<FeedbackCategory>("suggestion");

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (status === "sending") return;

      const form = event.currentTarget;
      const data = new FormData(form);
      const name = String(data.get("name") ?? "").trim();
      const email = String(data.get("email") ?? "").trim();
      const message = String(data.get("message") ?? "").trim();

      if (!name || !email || !message) {
        setStatus("error");
        return;
      }

      setStatus("sending");

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            message,
            kind: "feedback",
            category,
          }),
        });

        if (!res.ok) {
          setStatus("error");
          return;
        }

        form.reset();
        setCategory("suggestion");
        setStatus("success");
      } catch {
        setStatus("error");
      }
    },
    [category, status],
  );

  const categoryIds = Object.keys(copy.form.categories) as FeedbackCategory[];

  return (
    <section
      id="oneri"
      className={`${homeSectionClass} scroll-mt-20 border-t border-slate-200/90 bg-white dark:border-slate-800 dark:bg-slate-950`}
    >
      <div className={`${homeSectionInnerClass} max-w-3xl`}>
        <p className="text-xs font-semibold uppercase tracking-wide text-violet-700 dark:text-violet-400">
          {copy.badge}
        </p>
        <h2 className={`${homeHeadingClass} mt-2`}>{copy.title}</h2>
        <p className={homeSubheadingClass}>{copy.subtitle}</p>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="mt-6 flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-violet-200/90 bg-violet-50/70 px-4 py-3.5 text-left text-sm font-semibold text-violet-950 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 dark:border-violet-900/50 dark:bg-violet-950/30 dark:text-violet-100 dark:hover:border-violet-700 dark:hover:bg-violet-950/50 sm:px-5 sm:py-4"
        >
          <span>{open ? copy.toggleLabelClose : copy.toggleLabel}</span>
          <Chevron open={open} />
        </button>

        <div
          id={panelId}
          className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div
            className={`min-h-0 overflow-hidden transition-opacity duration-300 ease-out motion-reduce:transition-none ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="pt-5">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.body}</p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {copy.ideasTitle}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {copy.ideas.map((idea) => (
                    <li
                      key={idea}
                      className="rounded-full border border-violet-200/90 bg-violet-50/80 px-3 py-1.5 text-xs font-medium text-violet-950 dark:border-violet-900/50 dark:bg-violet-950/30 dark:text-violet-100"
                    >
                      {idea}
                    </li>
                  ))}
                </ul>
              </div>

              <form
                className="mt-6 space-y-4 rounded-xl border border-slate-200/90 bg-slate-50/60 p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900/50 sm:p-6"
                noValidate
                onSubmit={handleSubmit}
              >
                <fieldset>
                  <legend className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {copy.form.categoryLabel}
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {categoryIds.map((id) => (
                      <label
                        key={id}
                        className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                          category === id
                            ? "border-violet-600 bg-violet-700 text-white dark:border-violet-500 dark:bg-violet-600"
                            : "border-slate-300 bg-white text-slate-700 hover:border-violet-400 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="feedback-category"
                          value={id}
                          checked={category === id}
                          onChange={() => setCategory(id)}
                          className="sr-only"
                        />
                        {copy.form.categories[id]}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="feedback-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      {copy.form.nameLabel}
                    </label>
                    <input
                      id="feedback-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      disabled={status === "sending"}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-violet-600 focus:outline-none focus:ring-1 focus:ring-violet-600 dark:border-slate-600 dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label htmlFor="feedback-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      {copy.form.emailLabel}
                    </label>
                    <input
                      id="feedback-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={status === "sending"}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-violet-600 focus:outline-none focus:ring-1 focus:ring-violet-600 dark:border-slate-600 dark:bg-slate-950"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="feedback-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    {copy.form.messageLabel}
                  </label>
                  <textarea
                    id="feedback-message"
                    name="message"
                    rows={4}
                    required
                    disabled={status === "sending"}
                    placeholder={copy.form.messagePlaceholder}
                    className="mt-1.5 w-full resize-y rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-violet-600 focus:outline-none focus:ring-1 focus:ring-violet-600 dark:border-slate-600 dark:bg-slate-950"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-md bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-violet-600 dark:hover:bg-violet-500"
                >
                  {status === "sending" ? copy.form.sending : copy.form.submit}
                </button>

                {status === "success" ? (
                  <p className="text-sm text-emerald-700 dark:text-emerald-400" role="status">
                    {copy.form.success}
                  </p>
                ) : status === "error" ? (
                  <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                    {copy.form.error}
                  </p>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-500">{copy.form.requiredNote}</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
