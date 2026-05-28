export type DenmarkWorkRouteId = "sponsored" | "positiveList" | "other";

export type DenmarkWorkRoute = {
  id: DenmarkWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const DENMARK_WORK_ROUTES_TR: Record<DenmarkWorkRouteId, DenmarkWorkRoute> = {
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu çalışma (ana mantık)",
    oneLiner: "İş teklifi + sözleşme ile işveren üzerinden ilerleyen rota.",
    who: ["İş teklifi olanlar", "İşverenin süreci bildiği profiller"],
    core: ["Pasaport", "İş teklifi/sözleşme", "İşveren bilgileri", "Online başvuru", "Biyometri randevusu"],
    whereApply: "Genelde New to Denmark / SIRI üzerinden online; sonra randevu/biyometri adımı olur.",
    whyGood: ["İş teklifi varsa süreç somutlaşır", "Danimarka’da süreçler portallarda adım adım anlatılır"],
    watchOut: ["Rota ve şartlar kategoriye göre değişir", "Belgeler ve pozisyon tanımı tutarlı olmalı"],
  },
  positiveList: {
    id: "positiveList",
    title: "Positive List (nitelikli/eksik meslek listesi)",
    oneLiner: "Bazı nitelikli meslekler listelerde yer alır; uygun meslek + şartlarla rota güçlenir.",
    who: ["Listede olan mesleklerde çalışanlar", "Nitelikli/uzman profiller (role göre)"],
    core: ["Meslek/pozisyon uyumu", "Sözleşme", "Eğitim/deneyim kanıtı", "Online başvuru (SIRI)"],
    whereApply: "Resmi portal (New to Denmark) üzerinden uygun kategori seçilerek.",
    whyGood: ["Meslek listeleri süreçte yol gösterir", "Şartlar daha net olabilir"],
    watchOut: ["Liste ve şartlar güncellenebilir", "Yanlış kategori seçimi büyük hata olur"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Bazı özel izinler/programlar olabilir (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi kurala göre değişir (SIRI/New to Denmark).",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi kategoriye bakmak gerekir"],
  },
} as const;

