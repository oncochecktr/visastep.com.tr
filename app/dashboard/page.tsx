import type { Metadata } from "next";
import Link from "next/link";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { DashboardNav } from "@/app/components/dashboard/DashboardNav";
import { runSeoAudit } from "@/lib/dashboard/seo-audit";
import { PERF_MONITOR_ROUTES } from "@/lib/dashboard/perf-routes";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/dashboard", base).toString();

  return {
    title: pageTitle("Dashboard"),
    description: "VisaStep iç dashboard (SEO + sitemap + performans kontrolü).",
    alternates: { canonical: url },
    robots: { index: false, follow: false },
  };
}

export default function DashboardPage() {
  const site = getSiteUrl();
  const audit = runSeoAudit();

  return (
    <SiteLayout>
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          İç kullanım (noindex). SEO eksikleri, canlı sitemap kontrolü ve PageSpeed linkleri burada.
        </p>
        <DashboardNav active="/dashboard" />

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Sitemap</p>
            <p className="mt-2 text-2xl font-semibold text-navy-900 dark:text-slate-50">
              {audit.sitemapCount} URL
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              İzlenen rotalardan eksik:{" "}
              <span
                className={
                  audit.missingHigh.length
                    ? "font-semibold text-amber-700 dark:text-amber-400"
                    : "font-semibold text-emerald-700 dark:text-emerald-400"
                }
              >
                {audit.missingHigh.length} yüksek öncelik
              </span>
            </p>
            <Link
              href="/dashboard/seo"
              className="mt-3 inline-block text-sm font-semibold text-sky-700 underline dark:text-sky-400"
            >
              SEO detay →
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Performans</p>
            <p className="mt-2 text-2xl font-semibold text-navy-900 dark:text-slate-50">
              {PERF_MONITOR_ROUTES.length} PSI rotası
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              PageSpeed, Search Console ve 404 taraması
            </p>
            <Link
              href="/dashboard/perf"
              className="mt-3 inline-block text-sm font-semibold text-sky-700 underline dark:text-sky-400"
            >
              Performans →
            </Link>
          </div>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Hızlı bağlantılar</h2>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <li>
              <a
                className="text-sky-700 underline dark:text-sky-400"
                href={`${site.origin}/sitemap.xml`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Canlı sitemap.xml ↗
              </a>
            </li>
            <li>
              <a
                className="text-sky-700 underline dark:text-sky-400"
                href={`${site.origin}/robots.txt`}
                target="_blank"
                rel="noopener noreferrer"
              >
                robots.txt ↗
              </a>
            </li>
            <li>
              <a
                className="text-sky-700 underline dark:text-sky-400"
                href="https://search.google.com/search-console"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Search Console ↗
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

        <section className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-6 dark:border-slate-700 dark:bg-slate-900/30">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Yerel kontrol (Windows)</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Proje kökünde <code className="text-xs">scripts\dashboard-check.bat</code> — build, canlı sitemap 404
            taraması ve dev sunucu.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs text-slate-100">
            {`scripts\\dashboard-check.bat`}
          </pre>
        </section>
      </main>
    </SiteLayout>
  );
}
