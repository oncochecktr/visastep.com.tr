import type { Metadata } from "next";
import { AppointmentEditor } from "@/app/components/dashboard/AppointmentEditor";
import { DashboardNav } from "@/app/components/dashboard/DashboardNav";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { pageTitle } from "@/lib/seo/page-title";
import { getUsAppointmentRows } from "@/lib/us-appointments";

export const metadata: Metadata = {
  title: pageTitle("Randevu notu"),
  robots: { index: false, follow: false },
};

export default function AppointmentDashboardPage() {
  const rows = getUsAppointmentRows();

  return (
    <SiteLayout>
      <main className="mx-auto max-w-xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
          Günlük randevu notu
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Sitede sabit ay yayınlamıyoruz; yolcu sorunca söylersin. Yine de bir günü yazmak istersen burası repoya kaydeder. Boş bırakmak da doğrudur.
        </p>
        <DashboardNav active="/dashboard/randevu" />
        <AppointmentEditor rows={rows} />
      </main>
    </SiteLayout>
  );
}
