import type { Metadata } from "next";
import Link from "next/link";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { DashboardNav } from "@/app/components/dashboard/DashboardNav";
import { runSeoAudit } from "@/lib/dashboard/seo-audit";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/dashboard/seo", base).toString();
  return {
    title: pageTitle("SEO Dashboard"),
    description: "Sitemap/robots ve önemli rotaların sağlık kontrolü.",
    alternates: { canonical: url },
    robots: { index: false, follow: false },
  };
}

function groupByCategory(rows: ReturnType<typeof runSeoAudit>["missingAll"]) {
  const map = new Map<string, typeof rows>();
  for (const row of rows) {
    const list = map.get(row.category) ?? [];
    list.push(row);
    map.set(row.category, list);
  }
  return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0], "tr"));
}

export default function SeoDashboardPage() {
  const site = getSiteUrl();
  const audit = runSeoAudit();
  const missingGroups = groupByCategory(audit.missingAll);

  return (
    <SiteLayout>
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
              SEO & Sitemap durumu
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Kod tabanındaki beklenen rotalar ile <code className="text-xs">sitemap.xml</code> karşılaştırması.
              Canlı 404 için alttaki komutu çalıştırın.
            </p>
            <DashboardNav active="/dashboard/seo" />
          </div>
          <div className="text-right text-xs text-slate-500 dark:text-slate-400">
            <div>Site: {site.origin}</div>
            <div>
              <a className="text-sky-700 underline dark:text-sky-400" href={`${site.origin}/sitemap.xml`}>
                /sitemap.xml ↗
              </a>
            </div>
            <div>
              <a className="text-sky-700 underline dark:text-sky-400" href={`${site.origin}/robots.txt`}>
                /robots.txt ↗
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Sitemap URL sayısı</p>
            <p className="mt-2 text-2xl font-semibold text-navy-900 dark:text-slate-50">{audit.sitemapCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">İzlenen rota</p>
            <p className="mt-2 text-2xl font-semibold text-navy-900 dark:text-slate-50">{audit.rows.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Sitemap’te eksik</p>
            <p
              className={`mt-2 text-2xl font-semibold ${
                audit.missingAll.length
                  ? "text-amber-700 dark:text-amber-400"
                  : "text-emerald-700 dark:text-emerald-400"
              }`}
            >
              {audit.missingAll.length}
            </p>
          </div>
        </div>

        {audit.missingHigh.length > 0 ? (
          <section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-6 dark:border-amber-900/50 dark:bg-amber-950/20">
            <h2 className="text-base font-semibold text-amber-950 dark:text-amber-100">
              Yüksek öncelik — sitemap’te yok ({audit.missingHigh.length})
            </h2>
            <ul className="mt-3 max-h-48 list-disc space-y-1 overflow-y-auto pl-5 text-xs text-amber-950/90 dark:text-amber-100/90">
              {audit.missingHigh.map((r) => (
                <li key={r.path}>
                  <code>{r.path}</code> — {r.label}
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm font-medium text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200">
            Yüksek öncelikli rotaların tamamı sitemap’te ✅
          </p>
        )}

        {missingGroups.length > 0 ? (
          <section className="mt-6 space-y-4">
            <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Eksikler (kategoriye göre)</h2>
            {missingGroups.map(([category, rows]) => (
              <div
                key={category}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10"
              >
                <p className="text-sm font-semibold text-navy-900 dark:text-slate-50">
                  {category}{" "}
                  <span className="font-normal text-slate-500">({rows.length})</span>
                </p>
                <ul className="mt-2 max-h-36 list-disc space-y-1 overflow-y-auto pl-5 text-xs text-slate-600 dark:text-slate-400">
                  {rows.map((r) => (
                    <li key={r.path}>
                      <a
                        href={`${site.origin}${r.path}`}
                        className="text-sky-700 underline dark:text-sky-400"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {r.path}
                      </a>{" "}
                      — {r.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ) : null}

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Canlı 404 taraması</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Yayınlanmış sitemap’teki tüm URL’leri kontrol eder (varsayılan site: visastep.com.tr).
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs text-slate-100">
            {`npm run check:sitemap`}
          </pre>
          <p className="mt-2 text-xs text-slate-500">
            Yerel: <code>SITEMAP_CHECK_CONCURRENCY=5 npm run check:sitemap</code>
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Google araçları</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
            <li>
              <a
                className="text-sky-700 underline dark:text-sky-400"
                href="https://search.google.com/search-console"
                target="_blank"
                rel="noopener noreferrer"
              >
                Search Console ↗
              </a>
            </li>
            <li>
              <a
                className="text-sky-700 underline dark:text-sky-400"
                href="https://search.google.com/test/rich-results"
                target="_blank"
                rel="noopener noreferrer"
              >
                Rich Results Test ↗
              </a>
            </li>
            <li>
              <a
                className="text-sky-700 underline dark:text-sky-400"
                href="https://pagespeed.web.dev/"
                target="_blank"
                rel="noopener noreferrer"
              >
                PageSpeed Insights ↗
              </a>
            </li>
          </ul>
        </section>
      </main>
    </SiteLayout>
  );
}
