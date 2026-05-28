export type NorthMacedoniaWorkRouteId = "sponsored" | "other";

export type NorthMacedoniaWorkRoute = {
  id: NorthMacedoniaWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const NORTH_MACEDONIA_WORK_ROUTES_TR: Record<
  NorthMacedoniaWorkRouteId,
  NorthMacedoniaWorkRoute
> = {
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu çalışma (ana rota)",
    oneLiner: "Genelde işveren iş teklif eder; süreç bu teklif/sözleşme üzerinden yürür.",
    who: ["İş teklifi olanlar", "Şirket transferi (varsa)", "Nitelikli/niteliksiz (role göre)"],
    core: ["Pasaport", "İş sözleşmesi/teklif", "Adli sicil", "Eğitim/deneyim (işe göre)", "Sağlık sigortası (kategoriye göre)"],
    whereApply: "Resmi kurum süreci + konsolosluk adımı (kategoriye göre).",
    whyGood: ["En net başlangıç: yazılı iş teklifi ve işveren desteği"],
    watchOut: ["Kategori/evrak listesi değişebilir", "Resmi kaynaklardan doğrulama şart"],
  },
  other: {
    id: "other",
    title: "Diğer özel izinler",
    oneLiner: "Bazı özel izinler/programlar olabilir (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi duyuru/kurala göre değişir.",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi rotayı seçmek gerekir"],
  },
} as const;

