export type GermanyWorkRouteId = "blueCard" | "skilledWorker" | "other";

export type GermanyWorkRoute = {
  id: GermanyWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const GERMANY_WORK_ROUTES_TR: Record<GermanyWorkRouteId, GermanyWorkRoute> = {
  blueCard: {
    id: "blueCard",
    title: "EU Blue Card (Almanya)",
    oneLiner: "Yüksek nitelik + maaş eşiği olan uzmanlar için.",
    who: ["Diplomalı uzmanlar", "Yüksek maaşlı teknik roller"],
    core: ["Diploma/denklik (duruma göre)", "Maaş eşiği", "İş sözleşmesi", "Pasaport"],
    whereApply: "Genelde konsolosluk üzerinden ulusal vize; sonra Almanya’da oturum kartı.",
    whyGood: ["Uzman profilde güçlü rota olabilir"],
    watchOut: ["Maaş eşiği ve denklik kritik; resmi kaynaktan doğrula"],
  },
  skilledWorker: {
    id: "skilledWorker",
    title: "Skilled Worker (nitelikli çalışan)",
    oneLiner: "İş teklifi + nitelik/denklik (işe göre).",
    who: ["Meslek sahibi", "Teknik/usta", "Nitelikli çalışan"],
    core: ["İş sözleşmesi", "Nitelik/denklik", "Pasaport", "Evrak seti"],
    whereApply: "Konsolosluk / iDATA (TR) + Almanya’da yabancılar dairesi adımları.",
    whyGood: ["Blue Card eşiği olmayan işler için daha esnek olabilir"],
    watchOut: ["Denklik/meslek şartları değişir; resmi listeye göre git"],
  },
  other: {
    id: "other",
    title: "Diğer çalışma rotaları",
    oneLiner: "Özel durumlar ve farklı kategoriler olabilir.",
    who: ["Özel durumlar"],
    core: ["Kategoriye göre değişir"],
    whereApply: "Resmi kategoriye göre değişir.",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi kategori seçmek gerekir"],
  },
} as const;

