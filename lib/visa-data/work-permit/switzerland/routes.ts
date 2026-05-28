export type SwitzerlandWorkRouteId = "standard" | "other";

export type SwitzerlandWorkRoute = {
  id: SwitzerlandWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const SWITZERLAND_WORK_ROUTES_TR: Record<SwitzerlandWorkRouteId, SwitzerlandWorkRoute> = {
  standard: {
    id: "standard",
    title: "Kanton bazlı çalışma izni (B/L)",
    oneLiner: "Genelde işveren + kanton onayı + federal adımlar (duruma göre).",
    who: ["İsviçre iş teklifi olanlar"],
    core: ["İş sözleşmesi", "Kanton başvurusu (işveren)", "Pasaport", "Nitelik/deneyim (işe göre)"],
    whereApply: "İşveren → kanton; sonra vize/başvuru adımı (uygunsa) ve giriş.",
    whyGood: ["İş teklifi varsa net rota"],
    watchOut: ["Kotalar/kanton kuralları kritiktir; resmi kaynaktan doğrula"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Bazı özel izinler olabilir (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi kategoriye göre değişir.",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi kategori seçmek gerekir"],
  },
} as const;

