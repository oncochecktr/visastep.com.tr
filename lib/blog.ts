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

const RELATED_STOPWORDS = new Set([
  "icin",
  "ile",
  "veya",
  "nasil",
  "nedir",
  "olan",
  "gibi",
  "daha",
  "sonra",
  "once",
]);

function slugTokens(slug: string): Set<string> {
  return new Set(
    slug
      .split("-")
      .map((token) => token.trim())
      .filter((token) => token.length > 2 && !RELATED_STOPWORDS.has(token)),
  );
}

/** Other published posts for internal linking (topic overlap first, then newest). */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const tokens = slugTokens(slug);
  const scored = getPublishedPosts()
    .filter((post) => post.slug !== slug)
    .map((post) => {
      const other = slugTokens(post.slug);
      let score = 0;
      for (const token of tokens) {
        if (other.has(token)) score += 1;
      }
      return { post, score };
    })
    .sort((a, b) => b.score - a.score || Date.parse(b.post.publishedAt) - Date.parse(a.post.publishedAt));

  const related = scored.filter((row) => row.score > 0).slice(0, limit).map((row) => row.post);
  if (related.length >= limit) return related;

  for (const row of scored) {
    if (related.length >= limit) break;
    if (!related.includes(row.post)) related.push(row.post);
  }
  return related;
}

/** Topic posts for hub pages (e.g. DS-160 landing), newest first. */
export function getPostsMatching(needles: string[], limit = 8): BlogPost[] {
  const lowered = needles.map((needle) => needle.toLowerCase());
  return getPublishedPosts()
    .filter((post) => lowered.some((needle) => post.slug.includes(needle)))
    .slice(0, limit);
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
