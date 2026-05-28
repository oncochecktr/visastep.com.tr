export type EstoniaWorkRouteId = "sponsored" | "blueCard" | "other";

export type EstoniaWorkRoute = {
  id: EstoniaWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const ESTONIA_WORK_ROUTES_TR: Record<EstoniaWorkRouteId, EstoniaWorkRoute> = {
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu çalışma (ana rota)",
    oneLiner: "En yaygın yol: Estonya işvereni iş verir, sözleşme ile süreç başlar.",
    who: ["IT / teknik", "Üretim", "Depo / lojistik", "Servis (role göre)"],
    core: ["Pasaport", "İş sözleşmesi", "İşveren evrakları", "Adli sicil", "Sağlık sigortası (rotaya göre)"],
    whereApply: "PPA resmi süreç + konsolosluk/başvuru adımı (rotaya göre).",
    whyGood: ["Resmi süreç PPA’da adım adım takip edilir"],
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
    whereApply: "Resmi duyuru/kurala göre değişir (Estonya).",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi rotayı seçmek gerekir"],
  },
} as const;

