export type FinlandWorkRouteId = "workPermit" | "sponsored" | "other";

export type FinlandWorkRoute = {
  id: FinlandWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const FINLAND_WORK_ROUTES_TR: Record<FinlandWorkRouteId, FinlandWorkRoute> = {
  workPermit: {
    id: "workPermit",
    title: "Residence permit for work (çalışma oturumu)",
    oneLiner: "En temel rota: iş + sözleşme + Enter Finland üzerinden başvuru.",
    who: ["İş teklifi olanlar", "İşveren sponsorlu senaryolar"],
    core: ["Pasaport", "İş sözleşmesi/teklif", "İşveren bilgisi", "Online başvuru", "Biyometri randevusu"],
    whereApply: "Genelde Enter Finland üzerinden online; sonra randevu/biyometri adımı olur.",
    whyGood: ["Migri süreçleri net anlatır", "Online başvuru ile düzenli ilerler"],
    watchOut: ["Şartlar pozisyona göre değişebilir", "Sözleşme/maaş şartları kritik olabilir"],
  },
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu iş (işverenle)",
    oneLiner: "İşverenin verdiği iş teklifiyle ilerleyen pratik senaryo.",
    who: ["İşverenle anlaşmış kişiler"],
    core: ["Sözleşme/teklif", "İşveren bilgileri", "Pasaport"],
    whereApply: "Online başvuru adımı genelde Enter Finland üzerinden yürür (kategoriye göre).",
    whyGood: ["İş teklifi varsa süreç netleşir"],
    watchOut: ["İşveren evrakları ve şartlar kritik"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Bazı özel izinler/istisnalar olabilir (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi kurala göre değişir (Migri).",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi kategoriye bakmak gerekir"],
  },
} as const;

