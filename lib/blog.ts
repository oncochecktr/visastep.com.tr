import postsData from "@/content/blog/posts.json";
import situationGuides from "@/content/blog/us-situation-guides.json";
import usGuides from "@/content/blog/us-search-guides.json";
import type { Locale } from "@/lib/locales/home";

export type BlogLinkItem = {
  href: string;
  label: string;
  description?: string;
};

export type BlogSection =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "links"; items: BlogLinkItem[] };

export type BlogPostLocale = {
  title: string;
  description: string;
  excerpt: string;
  keywords?: string[];
  sections: BlogSection[];
};

export type BlogPost = {
  slug: string;
  published: boolean;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes?: number;
  cover?: string | null;
  locales: Partial<Record<Locale, BlogPostLocale>>;
};

type PostsFile = { posts: BlogPost[] };

const allPosts = [
  ...(situationGuides as PostsFile).posts,
  ...(usGuides as PostsFile).posts,
  ...(postsData as PostsFile).posts,
];

export function getAllPosts(): BlogPost[] {
  return allPosts;
}

export function getPublishedPosts(): BlogPost[] {
  return allPosts
    .filter((p) => p.published)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return allPosts.find((p) => p.slug === slug);
}

export function getPublishedPostBySlug(slug: string): BlogPost | undefined {
  const post = getPostBySlug(slug);
  return post?.published ? post : undefined;
}

export function getPostLocale(post: BlogPost, locale: Locale): BlogPostLocale | undefined {
  return post.locales[locale] ?? post.locales.tr;
}

export function getPostPath(slug: string): string {
  return `/blog/${slug}`;
}

/** Other published posts for internal linking (newest first, excludes current). */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return getPublishedPosts().filter((p) => p.slug !== slug).slice(0, limit);
}

export function estimateReadingMinutes(post: BlogPost, locale: Locale): number {
  if (post.readingTimeMinutes) return post.readingTimeMinutes;
  const content = getPostLocale(post, locale);
  if (!content) return 1;
  const words = content.sections
    .map((s) => {
      if (s.type === "paragraph" || s.type === "heading") return s.text;
      if (s.type === "list") return s.items.join(" ");
      if (s.type === "links") {
        return s.items.map((i) => `${i.label} ${i.description ?? ""}`).join(" ");
      }
      return "";
    })
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
