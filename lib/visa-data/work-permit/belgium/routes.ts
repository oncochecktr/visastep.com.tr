export type BelgiumWorkRouteId = "singlePermit" | "blueCard" | "seasonal" | "other";

export type BelgiumWorkRoute = {
  id: BelgiumWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const BELGIUM_WORK_ROUTES_TR: Record<BelgiumWorkRouteId, BelgiumWorkRoute> = {
  singlePermit: {
    id: "singlePermit",
    title: "Single Permit (Sponsorlu ana rota)",
    oneLiner: "Belçika’da en yaygın rota: işveren süreci + izin, genelde bölgeye göre yürür.",
    who: ["Sponsorlu iş teklifi olanlar", "Mavi yaka / teknik roller (role göre)"],
    core: ["Pasaport", "İş sözleşmesi", "İşveren/bölge evrakı", "Adli sicil", "Sağlık sigortası", "Başvuru formu"],
    whereApply: "Genelde işveren + bölgesel süreç, ardından Türkiye’den konsolosluk/VFS aşaması.",
    whyGood: ["Ana sistem olduğu için en “standart” yol", "İşveren sponsor olursa net bir rota"],
    watchOut: ["Bölgeye göre süreç farklılaşabilir", "İşveren evrakları kritik"],
  },
  blueCard: {
    id: "blueCard",
    title: "EU Blue Card (Yüksek nitelikli)",
    oneLiner: "Yüksek nitelik + yüksek maaşlı uzmanlar için AB üst segment rota.",
    who: ["Mühendis", "Yazılım", "Uzman", "Yüksek maaşlı teknik çalışan"],
    core: ["Diploma", "Maaş eşiğini karşılayan sözleşme", "Pasaport", "İşveren evrakı"],
    whereApply: "Genelde işveren süreci + konsolosluk/VFS (rotaya göre).",
    whyGood: ["AB içinde daha güçlü mobilite", "Uzun vadede avantajlı statü"],
    watchOut: ["Maaş eşiği şartı belirleyici", "Kurallar resmi kaynakla doğrulanmalı"],
  },
  seasonal: {
    id: "seasonal",
    title: "Seasonal / kısa dönem çalışma",
    oneLiner: "Süreli ve geçici işler için kısa dönem çalışma rotaları.",
    who: ["Sezonluk işler", "Kısa süreli geçici işler (role göre)"],
    core: ["Pasaport", "Kısa dönem iş kontratı", "Konaklama/plan (gerekirse)", "Biyometri"],
    whereApply: "Konsolosluk/VFS — rotaya göre doğrulanır.",
    whyGood: ["Kısa dönem net hedef", "Bazı profiller için başlangıç olabilir"],
    watchOut: ["Uzun vadeli oturuma dönüş her zaman güçlü değil", "Süre kısıtlı"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Bazı durumlarda özel izinler veya programlar olabilir.",
    who: ["Özel durumlar", "Sektöre özel istisnalar (varsa)"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi duyuru/kurala göre değişir.",
    whyGood: ["Bazı senaryolarda uygun olabilir"],
    watchOut: ["Genelleme yapmak zor; resmi kaynakla doğrulamak şart"],
  },
} as const;

