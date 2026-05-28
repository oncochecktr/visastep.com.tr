export type IcelandWorkRouteId = "workPermit" | "sponsored" | "other";

export type IcelandWorkRoute = {
  id: IcelandWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const ICELAND_WORK_ROUTES_TR: Record<IcelandWorkRouteId, IcelandWorkRoute> = {
  workPermit: {
    id: "workPermit",
    title: "Work permit (çalışma izni)",
    oneLiner: "En temel rota: iş + sözleşme + resmi süreç.",
    who: ["İş teklifi olanlar", "İşveren sponsorlu senaryolar"],
    core: ["Pasaport", "İş sözleşmesi/teklif", "İşveren bilgisi", "Başvuru", "Biyometri adımı (varsa)"],
    whereApply: "Genelde resmi göç/immigration kanalı üzerinden (kategorilere göre).",
    whyGood: ["Resmi portal üzerinden adımlar takip edilir"],
    watchOut: ["İzlanda AB değil; ulusal kurallar geçerli", "Kategori/şartlar role göre değişebilir"],
  },
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu iş (işverenle)",
    oneLiner: "İşverenin verdiği iş teklifiyle ilerleyen pratik senaryo.",
    who: ["İşverenle anlaşmış kişiler"],
    core: ["Sözleşme/teklif", "İşveren bilgileri", "Pasaport"],
    whereApply: "Resmi süreç (kategoriye göre).",
    whyGood: ["İş teklifi varsa süreç netleşir"],
    watchOut: ["İşveren evrakları ve şartlar kritik"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Bazı özel izinler/istisnalar olabilir (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi kurala göre değişir.",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi kategoriye bakmak gerekir"],
  },
} as const;

