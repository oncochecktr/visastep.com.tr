"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { BlogRelatedPosts } from "@/app/components/blog/BlogRelatedPosts";
import { BlogSections } from "@/app/components/blog/BlogSections";
import { SiteChrome } from "@/app/components/site/SiteChrome";
import { estimateReadingMinutes, getPostLocale, type BlogPost } from "@/lib/blog";
import { displayHeading } from "@/lib/seo/display-heading";
import { blogCopy } from "@/lib/locales/blog";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

function formatDate(iso: string, locale: Locale) {
  const tag = locale === "tr" ? "tr-TR" : locale === "ru" ? "ru-RU" : "en-US";
  return new Intl.DateTimeFormat(tag, { dateStyle: "long" }).format(new Date(iso));
}

export function BlogPostClient({ post, relatedPosts = [] }: { post: BlogPost; relatedPosts?: BlogPost[] }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => blogCopy[locale], [locale]);
  const content = useMemo(() => getPostLocale(post, locale), [post, locale]);

  if (!content) {
    return null;
  }

  const minutes = estimateReadingMinutes(post, locale);

  return (
    <SiteChrome>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="text-sm">
          <Link
            href="/blog"
            className="font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-2 hover:text-sky-600 dark:text-sky-400"
          >
            ← {t.backToList}
          </Link>
        </p>
        <article className="mt-6">
          <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
            <time
              dateTime={post.publishedAt}
              className="text-xs font-medium uppercase tracking-wide text-slate-500"
            >
              {t.published}: {formatDate(post.publishedAt, locale)}
            </time>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
              {displayHeading(content.title)}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">{content.description}</p>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
              {minutes} {t.minRead}
              {post.updatedAt !== post.publishedAt ? (
                <>
                  {" "}
                  · {t.updated}: {formatDate(post.updatedAt, locale)}
                </>
              ) : null}
            </p>
          </header>
          <div className="mt-10">
            <BlogSections sections={content.sections} />
          </div>
          <BlogRelatedPosts posts={relatedPosts} />
        </article>
      </div>
    </SiteChrome>
  );
}
