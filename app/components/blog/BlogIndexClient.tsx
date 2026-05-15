"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import {
  estimateReadingMinutes,
  getPostLocale,
  getPostPath,
  type BlogPost,
} from "@/lib/blog";
import { blogCopy } from "@/lib/locales/blog";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

function formatDate(iso: string, locale: Locale) {
  const tag = locale === "tr" ? "tr-TR" : locale === "ru" ? "ru-RU" : "en-US";
  return new Intl.DateTimeFormat(tag, { dateStyle: "long" }).format(new Date(iso));
}

export function BlogIndexClient({ posts }: { posts: BlogPost[] }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => blogCopy[locale], [locale]);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">{t.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">{t.lead}</p>

        {posts.length === 0 ? (
          <p className="mt-12 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
            {t.empty}
          </p>
        ) : (
          <ul className="mt-12 divide-y divide-slate-200 dark:divide-slate-800" role="list">
            {posts.map((post) => {
              const content = getPostLocale(post, locale);
              if (!content) return null;
              const minutes = estimateReadingMinutes(post, locale);
              return (
                <li key={post.slug} className="py-8 first:pt-0">
                  <article>
                    <time
                      dateTime={post.publishedAt}
                      className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-500"
                    >
                      {formatDate(post.publishedAt, locale)}
                    </time>
                    <h2 className="mt-2 text-xl font-semibold text-navy-900 dark:text-slate-50">
                      <Link
                        href={getPostPath(post.slug)}
                        className="transition hover:text-sky-700 dark:hover:text-sky-400"
                      >
                        {content.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{content.excerpt}</p>
                    <p className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-500">
                      <span>
                        {minutes} {t.minRead}
                      </span>
                      <Link
                        href={getPostPath(post.slug)}
                        className="font-semibold text-sky-700 underline decoration-sky-700/30 underline-offset-2 hover:text-sky-600 dark:text-sky-400"
                      >
                        {t.readMore}
                      </Link>
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </SiteLayout>
  );
}
