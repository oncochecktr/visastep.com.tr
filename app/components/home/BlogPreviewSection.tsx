"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import {
  estimateReadingMinutes,
  getPostLocale,
  getPostPath,
  type BlogPost,
} from "@/lib/blog";
import { blogCopy } from "@/lib/locales/blog";
import type { HomeCopy, Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import {
  homeCardClass,
  homeCardLiftClass,
  homeHeadingClass,
  homeSectionClass,
  homeSectionInnerClass,
  homeSubheadingClass,
} from "./home-styles";

type BlogPreviewCopy = HomeCopy["blogPreview"];

export function BlogPreviewSection({ posts, copy }: { posts: BlogPost[]; copy: BlogPreviewCopy }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const blogUi = useMemo(() => blogCopy[locale], [locale]);

  if (posts.length === 0) return null;

  return (
    <section id="blog" className={`${homeSectionClass} bg-white dark:bg-slate-950`}>
      <div className={homeSectionInnerClass}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className={homeHeadingClass}>{copy.title}</h2>
            <p className={homeSubheadingClass}>{copy.subtitle}</p>
          </div>
          <Link
            href="/blog"
            className="shrink-0 text-sm font-semibold text-sky-700 underline decoration-sky-700/30 underline-offset-2 hover:text-sky-600 dark:text-sky-400"
          >
            {copy.viewAll} →
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" role="list">
          {posts.map((post) => {
            const content = getPostLocale(post, locale);
            if (!content) return null;
            const minutes = estimateReadingMinutes(post, locale);
            return (
              <li key={post.slug}>
                <article className={`${homeCardClass} ${homeCardLiftClass} group flex h-full flex-col`}>
                  <h3 className="text-base font-semibold leading-snug text-navy-900 dark:text-slate-50">
                    <Link
                      href={getPostPath(post.slug)}
                      className="transition hover:text-sky-700 dark:hover:text-sky-400"
                    >
                      {content.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {content.excerpt}
                  </p>
                  <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
                    {minutes} {blogUi.minRead}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
