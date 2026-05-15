import Link from "next/link";
import { SiteLayout } from "@/app/components/site/SiteLayout";

export default function BlogNotFound() {
  return (
    <SiteLayout>
      <div className="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">Yazı bulunamadı</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Bu adres mevcut değil veya yayından kaldırıldı.
        </p>
        <Link
          href="/blog"
          className="mt-8 text-sm font-semibold text-sky-700 underline underline-offset-2 hover:text-sky-600 dark:text-sky-400"
        >
          Bloga dön
        </Link>
      </div>
    </SiteLayout>
  );
}
