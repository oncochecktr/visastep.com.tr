/** PageSpeed Insights ve manuel performans kontrolü için öncelikli rotalar */
export type PerfRoute = {
  path: string;
  label: string;
  group: string;
};

export const PERF_MONITOR_ROUTES: PerfRoute[] = [
  { path: "/", label: "Ana sayfa", group: "Çekirdek" },
  { path: "/degerlendirme", label: "Değerlendirme hub", group: "Çekirdek" },
  { path: "/degerlendirme/schengen", label: "Schengen test", group: "Çekirdek" },
  { path: "/degerlendirme/uzun-donem", label: "Uzun dönem hub", group: "Çekirdek" },
  { path: "/basvuru/schengen", label: "Schengen başvuru", group: "Çekirdek" },
  { path: "/araclar", label: "Araçlar", group: "Araçlar" },
  { path: "/araclar/schengen-formlar", label: "Schengen formlar", group: "Araçlar" },
  { path: "/guncel-harclar", label: "Güncel harçlar", group: "Araçlar" },
  { path: "/fuar-takvimi", label: "Fuar takvimi", group: "Araçlar" },
  { path: "/dilekce-merkezi", label: "Dilekçe merkezi", group: "Araçlar" },
  { path: "/blog", label: "Blog liste", group: "İçerik" },
  { path: "/abd-ds160-formu", label: "DS-160", group: "İçerik" },
  {
    path: "/degerlendirme/uzun-donem/almanya/calisma-izni",
    label: "Almanya çalışma izni testi",
    group: "Uzun dönem (örnek)",
  },
  {
    path: "/basvuru/uzun-donem/almanya/calisma-izni",
    label: "Almanya çalışma izni yol haritası",
    group: "Uzun dönem (örnek)",
  },
];

export function psiReportUrl(siteOrigin: string, path: string): string {
  const target = encodeURIComponent(`${siteOrigin.replace(/\/$/, "")}${path}`);
  return `https://pagespeed.web.dev/report?url=${target}`;
}

export const PERF_EXTERNAL_LINKS = [
  {
    label: "Google Search Console",
    href: "https://search.google.com/search-console",
    note: "Index coverage, sorgular, sayfa deneyimi",
  },
  {
    label: "PageSpeed Insights (ana)",
    href: "https://pagespeed.web.dev/",
    note: "Core Web Vitals — mobil + masaüstü",
  },
  {
    label: "Rich Results Test",
    href: "https://search.google.com/test/rich-results",
    note: "Yapılandırılmış veri",
  },
  {
    label: "Mobile-Friendly Test",
    href: "https://search.google.com/test/mobile-friendly",
    note: "Mobil uyumluluk",
  },
] as const;
