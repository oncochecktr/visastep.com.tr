"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { getPostLocale, getPostPath, type BlogPost } from "@/lib/blog";
import { blogCopy } from "@/lib/locales/blog";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

export function Ds160BlogLinks({ posts }: { posts: BlogPost[] }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => blogCopy[locale], [locale]);

  if (posts.length === 0) return null;

  return (
    <section className="border-t border-slate-200 bg-slate-50 py-12 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <h2 className="text-xl font-semibold text-navy-900 dark:text-slate-50">{t.ds160GuidesTitle}</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.ds160GuidesLead}</p>
        <ul className="mt-6 space-y-3" role="list">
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
            href="/blog"
            className="text-sm font-semibold text-navy-900 underline decoration-navy-900/20 underline-offset-2 hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-400"
          >
            {t.allPosts} →
          </Link>
        </p>
      </div>
    </section>
  );
}
