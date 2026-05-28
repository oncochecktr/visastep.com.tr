export type NorwayWorkRouteId = "skilledWorker" | "sponsored" | "other";

export type NorwayWorkRoute = {
  id: NorwayWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const NORWAY_WORK_ROUTES_TR: Record<NorwayWorkRouteId, NorwayWorkRoute> = {
  skilledWorker: {
    id: "skilledWorker",
    title: "Skilled Worker (nitelikli iş)",
    oneLiner: "En çok konuşulan rota: nitelikli bir iş + sözleşme + UDI süreci.",
    who: ["Teknik meslekler", "Uzman roller", "Eğitim/deneyimle desteklenen işler"],
    core: ["Pasaport", "İş sözleşmesi/teklif", "Eğitim/deneyim kanıtı", "UDI başvurusu", "Biyometri randevusu"],
    whereApply: "Online başvuru genelde UDI üzerinden; sonra randevu/biyometri adımı olur.",
    whyGood: ["Kurallar UDI’da net yazılıdır", "Doğru profile en standart yol"],
    watchOut: ["Norveç AB değil; ulusal kurallar geçerli", "Şartlar pozisyona göre değişebilir"],
  },
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu iş (işverenle)",
    oneLiner: "İşverenin verdiği iş teklifiyle ilerleyen senaryolar.",
    who: ["İş teklifi olanlar", "Şirketin süreci bildiği profiller"],
    core: ["Pasaport", "Sözleşme/teklif", "İşveren bilgisi", "UDI başvurusu"],
    whereApply: "UDI online + konsolosluk/başvuru noktası adımı (duruma göre).",
    whyGood: ["İş teklifi varsa süreç somutlaşır"],
    watchOut: ["İşveren evrakları ve şartlar kritik"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Bazı özel izinler/istisnalar olabilir (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi kurala göre değişir (UDI).",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan UDI şartlarına bakmak gerekir"],
  },
} as const;

