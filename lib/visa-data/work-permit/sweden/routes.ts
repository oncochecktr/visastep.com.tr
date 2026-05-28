export type SwedenWorkRouteId = "workPermit" | "sponsored" | "other";

export type SwedenWorkRoute = {
  id: SwedenWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const SWEDEN_WORK_ROUTES_TR: Record<SwedenWorkRouteId, SwedenWorkRoute> = {
  workPermit: {
    id: "workPermit",
    title: "Work permit (çalışma izni)",
    oneLiner: "En temel rota: İsveç’te iş + sözleşme + online başvuru süreci.",
    who: ["İş teklifi olanlar", "İşveren sponsorlu senaryolar"],
    core: ["Pasaport", "İş sözleşmesi/teklif", "İşveren bilgisi", "Online başvuru", "Biyometri randevusu"],
    whereApply: "Genelde Migration Agency online süreç; sonra randevu/biyometri adımı olur.",
    whyGood: ["Süreç ve şartlar Migration Agency’de açık anlatılır", "Doğru profilde standart rota"],
    watchOut: ["Şartlar pozisyona göre değişebilir", "Sözleşme/maaş şartları kritik olabilir"],
  },
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu iş (işverenle)",
    oneLiner: "İşverenin verdiği iş teklifiyle ilerleyen pratik senaryo.",
    who: ["İşverenle anlaşmış kişiler"],
    core: ["Sözleşme/teklif", "İşveren bilgileri", "Pasaport"],
    whereApply: "Online başvuru adımı Migration Agency üzerinden yürür (kategoriye göre).",
    whyGood: ["İş teklifi varsa süreç netleşir"],
    watchOut: ["İşveren evrakları ve şartlar kritik"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Bazı özel izinler/istisnalar olabilir (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi kurala göre değişir (Migration Agency).",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi kategoriye bakmak gerekir"],
  },
} as const;

