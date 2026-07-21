import { buildPublicSitemapEntries } from "@/lib/seo/sitemap-entries";
import {
  DEGERLENDIRME_PATHS,
  UZUN_DONEM_COUNTRIES,
  uzunDonemCountryPath,
  uzunDonemTestPath,
} from "@/lib/assessment/navigation";

export type SeoAuditRow = {
  path: string;
  label: string;
  category: string;
  inSitemap: boolean;
  priority: "high" | "medium" | "low";
};

export type SeoAuditReport = {
  sitePaths: Set<string>;
  rows: SeoAuditRow[];
  missingHigh: SeoAuditRow[];
  missingAll: SeoAuditRow[];
  sitemapCount: number;
  inSitemapCount: number;
};

function pathFromUrl(url: string): string {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

/** Indexlenmesi hedeflenen veya dashboard’da izlenen rotalar */
export function buildExpectedSeoPaths(): SeoAuditRow[] {
  const rows: SeoAuditRow[] = [
    { path: "/", label: "Ana sayfa", category: "Statik", priority: "high", inSitemap: false },
    { path: "/blog", label: "Blog", category: "Statik", priority: "high", inSitemap: false },
    { path: "/araclar", label: "Araçlar", category: "Statik", priority: "high", inSitemap: false },
    {
      path: "/araclar/schengen-formlar",
      label: "Schengen resmi formlar",
      category: "Statik",
      priority: "high",
      inSitemap: false,
    },
    { path: "/guncel-harclar", label: "Güncel harçlar", category: "Statik", priority: "high", inSitemap: false },
    { path: "/fuar-takvimi", label: "Fuar takvimi", category: "Statik", priority: "medium", inSitemap: false },
    { path: "/dilekce-merkezi", label: "Dilekçe merkezi", category: "Statik", priority: "high", inSitemap: false },
    { path: "/abd-ds160-formu", label: "DS-160", category: "Statik", priority: "medium", inSitemap: false },
    { path: DEGERLENDIRME_PATHS.hub, label: "Değerlendirme hub", category: "Değerlendirme", priority: "high", inSitemap: false },
    {
      path: DEGERLENDIRME_PATHS.schengen,
      label: "Schengen değerlendirme",
      category: "Değerlendirme",
      priority: "high",
      inSitemap: false,
    },
    {
      path: DEGERLENDIRME_PATHS.uzunDonem,
      label: "Uzun dönem hub",
      category: "Değerlendirme",
      priority: "high",
      inSitemap: false,
    },
    { path: "/basvuru/schengen", label: "Schengen başvuru", category: "Başvuru", priority: "high", inSitemap: false },
    { path: "/basvuru", label: "Başvuru hub", category: "Başvuru", priority: "medium", inSitemap: false },
  ];

  for (const c of UZUN_DONEM_COUNTRIES) {
    rows.push({
      path: uzunDonemCountryPath(c.slug),
      label: `${c.name} — ülke hub`,
      category: "Uzun dönem",
      priority: "high",
      inSitemap: false,
    });
    rows.push({
      path: uzunDonemTestPath(c.slug, "calisma-izni"),
      label: `${c.name} — çalışma izni testi`,
      category: "Çalışma izni test",
      priority: "medium",
      inSitemap: false,
    });
    if (c.workTestAvailable) {
      rows.push({
        path: `/basvuru/uzun-donem/${c.slug}/calisma-izni`,
        label: `${c.name} — çalışma izni yol haritası`,
        category: "Çalışma izni yol haritası",
        priority: "high",
        inSitemap: false,
      });
    }
    if (c.familyTestAvailable) {
      rows.push({
        path: uzunDonemTestPath(c.slug, "aile-birlesimi"),
        label: `${c.name} — aile birleşimi testi`,
        category: "Aile birleşimi test",
        priority: "medium",
        inSitemap: false,
      });
    }
  }

  const hubSlugs = ["almanya", "hollanda", "belcika", "fransa", "avusturya", "isvicre"] as const;
  for (const slug of hubSlugs) {
    const name = UZUN_DONEM_COUNTRIES.find((c) => c.slug === slug)?.name ?? slug;
    rows.push({
      path: `/basvuru/uzun-donem/${slug}`,
      label: `${name} — uzun dönem başvuru hub`,
      category: "Uzun dönem hub (başvuru)",
      priority: "medium",
      inSitemap: false,
    });
  }

  return rows;
}

export function runSeoAudit(): SeoAuditReport {
  const sitePaths = new Set(buildPublicSitemapEntries().map((e) => pathFromUrl(e.url)));
  const expected = buildExpectedSeoPaths();
  const rows = expected.map((row) => ({
    ...row,
    inSitemap: sitePaths.has(row.path),
  }));
  const missingAll = rows.filter((r) => !r.inSitemap);
  const missingHigh = missingAll.filter((r) => r.priority === "high");

  return {
    sitePaths,
    rows,
    missingAll,
    missingHigh,
    sitemapCount: sitePaths.size,
    inSitemapCount: rows.filter((r) => r.inSitemap).length,
  };
}
