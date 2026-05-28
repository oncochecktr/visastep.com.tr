export type MaltaWorkRouteId = "singlePermit" | "blueCard" | "other";

export type MaltaWorkRoute = {
  id: MaltaWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const MALTA_WORK_ROUTES_TR: Record<MaltaWorkRouteId, MaltaWorkRoute> = {
  singlePermit: {
    id: "singlePermit",
    title: "Single Permit (sponsorlu çalışma)",
    oneLiner: "En yaygın rota: Malta işvereni iş verir, Single Permit ile süreç başlar.",
    who: ["Turizm / otel", "Servis", "Depo / lojistik", "Teknik işler (role göre)"],
    core: ["Pasaport", "İş sözleşmesi", "İşveren evrakları", "Adli sicil", "Sağlık sigortası (rotaya göre)"],
    whereApply: "Genelde Identità üzerinden resmi süreç (kategoriye göre).",
    whyGood: ["En pratik ve yaygın rota"],
    watchOut: ["Kategori/şartlar rotaya göre değişir", "Resmi kaynaktan doğrulamak şart"],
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
    whereApply: "Resmi duyuru/kurala göre değişir (Malta).",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi rotayı seçmek gerekir"],
  },
} as const;

