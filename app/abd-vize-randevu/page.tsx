import type { Metadata } from "next";
import Link from "next/link";
import { UsAppointmentBoard } from "@/app/components/us/UsAppointmentBoard";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { BreadcrumbJsonLd } from "@/app/components/seo/BreadcrumbJsonLd";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { contactWhatsappE164, siteBrand, siteOgImage } from "@/lib/seo";

const title = pageTitle("İstanbul ve Ankara ABD randevu günü");
const description =
  "Güncel ABD vize randevu tarihi internette sabit bir ay değildir. İstanbul ve Ankara için o günkü takvimi sorun. Erken gün resmi hesapta, garanti olmadan bakılır.";

export async function generateMetadata(): Promise<Metadata> {
  const url = new URL("/abd-vize-randevu", getSiteUrl()).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: siteBrand,
      title,
      description,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteOgImage.url],
    },
  };
}

const guides = [
  ["ABD vize randevu nasıl alınır", "/blog/abd-vize-randevu-nasil-alinir"],
  ["B1/B2 belge listesi", "/blog/b1-b2-belge-listesi"],
  ["Mülakat soruları", "/blog/abd-vize-mulakat-sorulari"],
  ["Harç ve ödeme", "/blog/abd-vize-harci-ve-odeme"],
  ["F1 öğrenci vizesi", "/blog/f1-ds-160-ogrenci-vizesi"],
  ["DS-160 nasıl doldurulur", "/blog/ds-160-formu-nasil-doldurulur"],
  ["Barkod eşleşmesi", "/blog/ds-160-barkod-randevu-eslesmesi"],
  ["Ankara’dan İstanbul’a taşıma", "/blog/abd-randevu-ankara-istanbul"],
  ["Bekleme süresi neden yazılmaz", "/blog/abd-vize-randevu-bekleme-suresi"],
] as const;

export default function AbdVizeRandevuPage() {
  const wa = `https://wa.me/${contactWhatsappE164}?text=${encodeURIComponent(
    "Merhaba, ABD vize randevu takibi için yazıyorum. Mevcut randevu tarihim ve vize türüm:",
  )}`;

  return (
    <SiteLayout>
      <BreadcrumbJsonLd items={[{ name: "ABD vize randevu", path: "/abd-vize-randevu" }]} />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
          ABD vize randevusu
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-50">
          Güncel tarihi sorun, eskimiş ayı okumayın
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          İstanbul ve Ankara takvimi gün içinde değişir. Bir sitede yazan “4 ay” veya “bir yıl”, bakıldığı anda çoktan geçmiş olabilir. O gün gördüğümüz günü yazın, söyleyelim.
        </p>

        <div className="mt-8">
          <UsAppointmentBoard />
        </div>

        <h2 className="mt-12 text-xl font-semibold text-navy-900 dark:text-slate-50">
          Randevu takibi ne işe yarar
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Elinizde geç bir mülakat günü varsa, resmi takvimde daha erken bir gün açılıp açılmadığına bakılır. Uygun gün, sizin hesabınızla ve resmi siteden birlikte alınır. Erteleme hakkı hesabınızdaki sayaçla sınırlıdır; hak bitince yeni randevu yeni harç anlamına gelebilir. Bu yüzden her hareketten önce kalan hak ekrandan okunur.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>Kontrol, resmi randevu takvimi üzerindedir.</li>
          <li>Hesaba, siz olmadan girilmez.</li>
          <li>Otomatik yer kapma, başkasına ait günü tutma veya “yer ayırdık” vaadi yoktur.</li>
          <li>Daha erken gün çıkacağı garanti edilmez. Konsolosluk kararı ve takvim bizde değildir.</li>
          <li>Hizmet bedeli, mevcut tarihinize bakıldıktan sonra söylenir. Konsolosluk harcı resmi siteye, ayrıca ödenir.</li>
        </ul>
        <p className="mt-6">
          <a
            href={wa}
            className="inline-flex min-h-12 items-center rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            Randevu takibi için WhatsApp’tan yazın
          </a>
        </p>

        <h2 className="mt-12 text-xl font-semibold text-navy-900 dark:text-slate-50">
          Sorgulama üç ayrı iştir
        </h2>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Randevu gününüz.</strong> Resmi randevu hesabınıza girince seçtiğiniz mülakat tarihi görünür.
          </li>
          <li>
            <strong>Başvuru durumu.</strong> Mülakattan sonra pasaport ve vize basım durumu CEAC durum ekranındadır. Randevu takvimiyle aynı sayfa değildir.
          </li>
          <li>
            <strong>Bu sayfadaki not.</strong> İstanbul veya Ankara için o gün görülen en erken B1/B2 günüdür. Sizin adınıza ayrılmış bir yer değildir.
          </li>
        </ol>

        <h2 className="mt-12 text-xl font-semibold text-navy-900 dark:text-slate-50">
          İlgili rehberler
        </h2>
        <ul className="mt-3 space-y-2">
          {guides.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="text-sky-700 underline-offset-2 hover:underline dark:text-sky-300">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </SiteLayout>
  );
}
