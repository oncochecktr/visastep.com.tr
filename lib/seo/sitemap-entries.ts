import type { MetadataRoute } from "next";
import { getPostPath, getPublishedPosts } from "@/lib/blog";
import {
  UZUN_DONEM_COUNTRIES,
  uzunDonemCountryPath,
  uzunDonemTestPath,
  type UzunDonemCountrySlug,
} from "@/lib/assessment/navigation";
import { getSiteUrl } from "@/lib/site";

type SitemapEntry = MetadataRoute.Sitemap[number];

function entry(
  pathname: string,
  opts: {
    priority: number;
    changeFrequency: SitemapEntry["changeFrequency"];
    lastModified?: Date;
  },
): SitemapEntry {
  const origin = getSiteUrl().origin;
  return {
    url: `${origin}${pathname.startsWith("/") ? pathname : `/${pathname}`}`,
    lastModified: opts.lastModified ?? new Date(),
    changeFrequency: opts.changeFrequency,
    priority: opts.priority,
  };
}

const LONG_TERM_ROADMAP_SLUGS: UzunDonemCountrySlug[] = [
  "almanya",
  "hollanda",
  "belcika",
  "fransa",
  "avusturya",
  "isvicre",
];

/** Arama motorlarına açık, indexlenmesi hedeflenen rotalar */
export function buildPublicSitemapEntries(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    entry("/", { priority: 1, changeFrequency: "weekly", lastModified: now }),
    entry("/abd-ds160-formu", { priority: 0.92, changeFrequency: "weekly", lastModified: now }),
    entry("/guncel-harclar", { priority: 0.88, changeFrequency: "daily", lastModified: now }),
    entry("/dilekce-merkezi", { priority: 0.88, changeFrequency: "weekly", lastModified: now }),
    entry("/dilekce-merkezi/olustur", { priority: 0.9, changeFrequency: "weekly", lastModified: now }),
    entry("/araclar", { priority: 0.78, changeFrequency: "monthly", lastModified: now }),
    entry("/araclar/schengen-formlar", {
      priority: 0.8,
      changeFrequency: "weekly",
      lastModified: now,
    }),
    entry("/basvuru/schengen", { priority: 0.82, changeFrequency: "weekly", lastModified: now }),
    entry("/fuar-takvimi", { priority: 0.75, changeFrequency: "weekly", lastModified: now }),
    entry("/degerlendirme", { priority: 0.85, changeFrequency: "weekly", lastModified: now }),
    entry("/degerlendirme/schengen", { priority: 0.82, changeFrequency: "weekly", lastModified: now }),
    entry("/degerlendirme/uzun-donem", { priority: 0.86, changeFrequency: "weekly", lastModified: now }),
    entry("/blog", { priority: 0.8, changeFrequency: "weekly", lastModified: now }),
    entry("/kvkk", { priority: 0.35, changeFrequency: "yearly", lastModified: now }),
    entry("/sorumluluk-reddi", { priority: 0.35, changeFrequency: "yearly", lastModified: now }),
  ];

  const uzunDonemAssessment: MetadataRoute.Sitemap = UZUN_DONEM_COUNTRIES.flatMap((c) => [
    entry(uzunDonemCountryPath(c.slug), {
      priority: 0.8,
      changeFrequency: "weekly",
      lastModified: now,
    }),
    ...(c.familyTestAvailable
      ? [
          entry(uzunDonemTestPath(c.slug, "aile-birlesimi"), {
            priority: 0.88,
            changeFrequency: "weekly",
            lastModified: now,
          }),
        ]
      : []),
    entry(uzunDonemTestPath(c.slug, "calisma-izni"), {
      priority: 0.65,
      changeFrequency: "monthly",
      lastModified: now,
    }),
  ]);

  const roadmaps: MetadataRoute.Sitemap = LONG_TERM_ROADMAP_SLUGS.map((slug) =>
    entry(`/basvuru/uzun-donem/${slug}`, {
      priority: 0.84,
      changeFrequency: "weekly",
      lastModified: now,
    }),
  );

  // Çalışma izni yol haritaları: her ülke için /calisma-izni sayfası.
  const workPermitRoadmaps: MetadataRoute.Sitemap = UZUN_DONEM_COUNTRIES.filter(
    (c) => c.workTestAvailable,
  ).map((c) =>
    entry(`/basvuru/uzun-donem/${c.slug}/calisma-izni`, {
      priority: 0.78,
      changeFrequency: "weekly",
      lastModified: now,
    }),
  );

  const blogEntries: MetadataRoute.Sitemap = getPublishedPosts().map((post) =>
    entry(getPostPath(post.slug), {
      priority: 0.72,
      changeFrequency: "monthly",
      lastModified: new Date(post.updatedAt),
    }),
  );

  return [
    ...staticPages,
    ...uzunDonemAssessment,
    ...roadmaps,
    ...workPermitRoadmaps,
    ...blogEntries,
  ];
}
