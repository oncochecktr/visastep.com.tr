export type GreeceWorkRouteId = "sponsored" | "blueCard" | "other";

export type GreeceWorkRoute = {
  id: GreeceWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const GREECE_WORK_ROUTES_TR: Record<GreeceWorkRouteId, GreeceWorkRoute> = {
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu çalışma (ana rota)",
    oneLiner: "En yaygın yol: Yunan işvereni iş verir, sözleşme ile süreç başlar.",
    who: ["Turizm / otel", "Restoran / servis", "Depo / lojistik", "Teknik işler (role göre)"],
    core: ["Pasaport", "İş sözleşmesi", "İşveren evrakları", "Adli sicil", "Sağlık sigortası (rotaya göre)"],
    whereApply: "Resmi Yunan kanalı + konsolosluk/başvuru adımı (rotaya göre).",
    whyGood: ["En pratik ve yaygın rota"],
    watchOut: ["Kategori/şartlar rotaya göre değişir", "Resmi kaynak üzerinden doğrulamak şart"],
  },
  blueCard: {
    id: "blueCard",
    title: "EU Blue Card",
    oneLiner: "Yüksek nitelik + yüksek maaşlı uzmanlar için AB üst segment rota.",
    who: ["Mühendis", "Yazılım", "Uzman", "Yüksek maaşlı teknik çalışan"],
    core: ["Diploma", "Maaş eşiğini karşılayan sözleşme", "İşveren", "Pasaport"],
    whereApply: "Resmi kategori üzerinden (ülkeye göre süreç).",
    whyGood: ["AB içinde daha güçlü mobilite (kurala göre)", "Uzun vadede avantajlı statü olabilir"],
    watchOut: ["Maaş eşiği belirleyici", "Şartları resmi kaynaktan doğrula"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Bazı özel izinler veya programlar olabilir.",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi duyuru/kurala göre değişir (Yunanistan).",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi rotayı seçmek gerekir"],
  },
} as const;

