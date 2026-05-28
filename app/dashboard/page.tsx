import type { Metadata } from "next";
import Link from "next/link";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/dashboard", base).toString();

  return {
    title: pageTitle("Dashboard"),
    description: "VisaStep iç dashboard (SEO + sitemap + sağlık kontrolü).",
    alternates: { canonical: url },
    robots: { index: false, follow: false },
  };
}

export default function DashboardPage() {
  return (
    <SiteLayout>
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14 lg:max-w-3xl">
        <h1 className="text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Bu sayfa iç kullanım içindir (noindex). Buradan sitemap/SEO sağlık kontrolünü görebilirsin.
        </p>

        <div className="mt-6 grid gap-3">
          <Link
            href="/dashboard/seo"
            className="rounded-2xl border border-slate-200 bg-white p-5 text-sm font-medium text-sky-700 underline dark:border-slate-800 dark:bg-slate-950/10 dark:text-sky-400"
          >
            SEO & Sitemap durumu →
          </Link>
          <Link
            href="/dashboard/perf"
            className="rounded-2xl border border-slate-200 bg-white p-5 text-sm font-medium text-sky-700 underline dark:border-slate-800 dark:bg-slate-950/10 dark:text-sky-400"
          >
            Performans & kırılganlık →
          </Link>
        </div>
      </main>
    </SiteLayout>
  );
}

