import type { Metadata } from "next";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { DashboardNav } from "@/app/components/dashboard/DashboardNav";
import { PERF_EXTERNAL_LINKS, PERF_MONITOR_ROUTES, psiReportUrl } from "@/lib/dashboard/perf-routes";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/dashboard/perf", base).toString();
  return {
    title: pageTitle("Performance Dashboard"),
    description: "Performans: PageSpeed, Search Console ve sitemap 404 kontrolü.",
    alternates: { canonical: url },
    robots: { index: false, follow: false },
  };
}

export default function PerfDashboardPage() {
  const site = getSiteUrl();
  const origin = site.origin;

  const byGroup = PERF_MONITOR_ROUTES.reduce<Record<string, typeof PERF_MONITOR_ROUTES>>((acc, route) => {
    const list = acc[route.group] ?? [];
    list.push(route);
    acc[route.group] = list;
    return acc;
  }, {});

  return (
    <SiteLayout>
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
          Performans & kırılganlık
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Core Web Vitals için PageSpeed linkleri, Search Console ve yayın sonrası sitemap 404 taraması.
        </p>
        <DashboardNav active="/dashboard/perf" />

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Dış araçlar</h2>
          <ul className="mt-3 space-y-3">
            {PERF_EXTERNAL_LINKS.map((link) => (
              <li key={link.href} className="text-sm">
                <a
                  className="font-semibold text-sky-700 underline dark:text-sky-400"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} ↗
                </a>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{link.note}</p>
              </li>
            ))}
          </ul>
        </section>

        {Object.entries(byGroup).map(([group, routes]) => (
          <section
            key={group}
            className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10"
          >
            <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">
              PageSpeed — {group}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {routes.map((route) => (
                <li key={route.path} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <code className="text-xs">{route.path}</code>
                    <span className="ml-2 text-slate-500">— {route.label}</span>
                  </span>
                  <span className="flex shrink-0 gap-3">
                    <a
                      className="text-sky-700 underline dark:text-sky-400"
                      href={psiReportUrl(origin, route.path)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Mobil PSI ↗
                    </a>
                    <a
                      className="text-sky-700 underline dark:text-sky-400"
                      href={`${psiReportUrl(origin, route.path)}&form_factor=desktop`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Masaüstü ↗
                    </a>
                    <a
                      className="text-slate-500 underline dark:text-slate-400"
                      href={`${origin}${route.path}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Sayfa ↗
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">404 ayıklama (canlı sitemap)</h2>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs text-slate-100">
            {`npm run check:sitemap`}
          </pre>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Veya: <code>scripts\\dashboard-check.bat</code> (build + tarama + dev)
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Sık performans kırılma nedenleri</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
            <li>Büyük hero görselleri</li>
            <li>Fazla client JS (dinamik import ile azaltıldı — yine PSI ile doğrula)</li>
            <li>Third-party (WhatsApp, analytics)</li>
            <li>Fuar takvimi / büyük JSON payload</li>
          </ul>
        </section>
      </main>
    </SiteLayout>
  );
}
