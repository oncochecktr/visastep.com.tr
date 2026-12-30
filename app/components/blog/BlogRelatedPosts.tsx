"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { getPostLocale, getPostPath, type BlogPost } from "@/lib/blog";
import { blogCopy } from "@/lib/locales/blog";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

export function BlogRelatedPosts({ posts }: { posts: BlogPost[] }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => blogCopy[locale], [locale]);

  if (posts.length === 0) return null;

  return (
    <aside className="mt-12 border-t border-slate-200 pt-10 dark:border-slate-800" aria-labelledby="related-posts-heading">
      <h2 id="related-posts-heading" className="text-lg font-semibold text-navy-900 dark:text-slate-50">
        {t.relatedTitle}
      </h2>
      <ul className="mt-4 space-y-3" role="list">
        {posts.map((post) => {
          const content = getPostLocale(post, locale);
          if (!content) return null;
          return (
            <li key={post.slug}>
              <Link
                href={getPostPath(post.slug)}
                className="text-sm font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-2 hover:text-sky-600 dark:text-sky-400"
              >
                {content.title}
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6">
        <Link
          href="/abd-ds160-formu"
          className="text-sm font-semibold text-navy-900 underline decoration-navy-900/20 underline-offset-2 hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-400"
        >
          {t.ds160ServiceLink} →
        </Link>
      </p>
      <ul className="mt-3 space-y-2" role="list">
        <li>
          <Link
            href="/abd-vize-randevu"
            className="text-sm font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-2 hover:text-sky-600 dark:text-sky-400"
          >
            {t.appointmentServiceLink} →
          </Link>
        </li>
        <li>
          <Link
            href="/guncel-harclar"
            className="text-sm font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-2 hover:text-sky-600 dark:text-sky-400"
          >
            {t.feesServiceLink} →
          </Link>
        </li>
        <li>
          <Link
            href="/araclar"
            className="text-sm font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-2 hover:text-sky-600 dark:text-sky-400"
          >
            {t.toolsServiceLink} →
          </Link>
        </li>
      </ul>
    </aside>
  );
}
