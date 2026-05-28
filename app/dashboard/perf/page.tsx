import type { Metadata } from "next";
import Link from "next/link";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/dashboard/perf", base).toString();
  return {
    title: pageTitle("Performance Dashboard"),
    description: "Performans kırılganlığı: Lighthouse/PSI ve hızlı kontroller.",
    alternates: { canonical: url },
    robots: { index: false, follow: false },
  };
}

function psiUrl(siteOrigin: string, path: string) {
  const target = encodeURIComponent(`${siteOrigin}${path}`);
  return `https://pagespeed.web.dev/report?url=${target}`;
}

export default function PerfDashboardPage() {
  const site = getSiteUrl();
  const origin = site.origin;

  return (
    <SiteLayout>
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <Link href="/dashboard" className="text-sm text-sky-700 underline dark:text-sky-400">
          ← Dashboard
        </Link>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
          Performans & kırılganlık
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          “Google’da iyi görünmek” için en kritik metrikler Core Web Vitals. Buradan hızlı test linkleri ve pratik
          kontroller var.
        </p>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Hızlı PageSpeed (PSI) linkleri</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
            <li>
              Ana sayfa:{" "}
              <a className="text-sky-700 underline dark:text-sky-400" href={psiUrl(origin, "/")}>
                PSI aç →
              </a>
            </li>
            <li>
              Uzun dönem hub:{" "}
              <a className="text-sky-700 underline dark:text-sky-400" href={psiUrl(origin, "/degerlendirme/uzun-donem")}>
                PSI aç →
              </a>
            </li>
            <li>
              Blog index:{" "}
              <a className="text-sky-700 underline dark:text-sky-400" href={psiUrl(origin, "/blog")}>
                PSI aç →
              </a>
            </li>
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">404 ayıklama (sitemap)</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Sitemap’te olup 404 veren sayfa, SEO için “kırık sinyal” üretir. Lokalde şu komutla hepsini kontrol edebilirsin:
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs text-slate-100">
{`npm run check:sitemap`}
          </pre>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            İstersen concurrency azalt: <code>SITEMAP_CHECK_CONCURRENCY=5</code>
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">En sık performans kırılma sebepleri</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
            <li>Çok büyük görseller (özellikle hero)</li>
            <li>Çok fazla JS (component sayısı/artık importlar)</li>
            <li>Yavaş third‑party scriptler</li>
            <li>Dinamik sayfalarda gereksiz server work</li>
          </ul>
        </section>
      </main>
    </SiteLayout>
  );
}

