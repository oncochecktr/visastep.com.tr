import type { Metadata } from "next";
import Link from "next/link";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { buildPublicSitemapEntries } from "@/lib/seo/sitemap-entries";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { UZUN_DONEM_COUNTRIES } from "@/lib/assessment/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/dashboard/seo", base).toString();
  return {
    title: pageTitle("SEO Dashboard"),
    description: "Sitemap/robots ve uzun dönem sayfaları sağlık kontrolü.",
    alternates: { canonical: url },
    robots: { index: false, follow: false },
  };
}

function shortPath(url: string) {
  try {
    const u = new URL(url);
    return u.pathname;
  } catch {
    return url;
  }
}

export default function SeoDashboardPage() {
  const site = getSiteUrl();
  const sitemapEntries = buildPublicSitemapEntries();
  const sitemapPaths = new Set(sitemapEntries.map((e) => shortPath(e.url)));

  const longTerm = UZUN_DONEM_COUNTRIES;
  const workRoadmapPaths = longTerm
    .filter((c) => c.workTestAvailable)
    .map((c) => `/basvuru/uzun-donem/${c.slug}/calisma-izni`);
  const workAssessmentPaths = longTerm.map((c) => `/degerlendirme/uzun-donem/${c.slug}/calisma-izni`);

  const missingWorkRoadmaps = workRoadmapPaths.filter((p) => !sitemapPaths.has(p));
  const missingWorkAssessments = workAssessmentPaths.filter((p) => !sitemapPaths.has(p));

  return (
    <SiteLayout>
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href="/dashboard" className="text-sm text-sky-700 underline dark:text-sky-400">
              ← Dashboard
            </Link>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
              SEO & Sitemap durumu
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Bu panel Google’a giden “teknik sinyalleri” hızlı kontrol eder: sitemap/robots ve önemli rotalar.
            </p>
          </div>
          <div className="text-right text-xs text-slate-500 dark:text-slate-400">
            <div>Site: {site.origin}</div>
            <div>
              Sitemap:{" "}
              <a className="text-sky-700 underline dark:text-sky-400" href={`${site.origin}/sitemap.xml`}>
                /sitemap.xml
              </a>
            </div>
            <div>
              Robots:{" "}
              <a className="text-sky-700 underline dark:text-sky-400" href={`${site.origin}/robots.txt`}>
                /robots.txt
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Sitemap entry sayısı</p>
            <p className="mt-2 text-2xl font-semibold text-navy-900 dark:text-slate-50">
              {sitemapEntries.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Uzun dönem ülke</p>
            <p className="mt-2 text-2xl font-semibold text-navy-900 dark:text-slate-50">{longTerm.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Çalışma izni yol haritası</p>
            <p className="mt-2 text-2xl font-semibold text-navy-900 dark:text-slate-50">
              {workRoadmapPaths.length}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
            <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">
              Çalışma izni sayfaları sitemap’te mi?
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Google’ın hızlı görmesi için bu sayfaların sitemap’te olması iyi sinyaldir.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Roadmap sayfaları</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Eksik: <span className="font-semibold">{missingWorkRoadmaps.length}</span>
                </p>
                {missingWorkRoadmaps.length ? (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                    {missingWorkRoadmaps.slice(0, 12).map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">Hepsi var ✅</p>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Test sayfaları</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Eksik: <span className="font-semibold">{missingWorkAssessments.length}</span>
                </p>
                {missingWorkAssessments.length ? (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                    {missingWorkAssessments.slice(0, 12).map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">Hepsi var ✅</p>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
            <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Google’da “sağlam” görünmek için</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
              <li>Sitemap çalışıyor: <code className="text-xs">{site.origin}/sitemap.xml</code></li>
              <li>Robots çalışıyor: <code className="text-xs">{site.origin}/robots.txt</code></li>
              <li>İç dashboard noindex: <code className="text-xs">/dashboard</code> (crawl bütçesini yemez)</li>
              <li>
                Asıl büyüme: her ülke için “resmi kaynak + çok net adım adım içerik + sık sorular + güncel blog”
              </li>
              <li>
                En kritik dış araç: Google Search Console (index coverage, query, page experience). Bunu da istersen
                dashboard’a “manuel linkler” olarak koyarız.
              </li>
            </ul>
          </section>
        </div>
      </main>
    </SiteLayout>
  );
}

