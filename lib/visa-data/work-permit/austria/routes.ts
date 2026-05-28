export type AustriaWorkRouteId = "rwr" | "blueCard" | "other";

export type AustriaWorkRoute = {
  id: AustriaWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const AUSTRIA_WORK_ROUTES_TR: Record<AustriaWorkRouteId, AustriaWorkRoute> = {
  rwr: {
    id: "rwr",
    title: "RWR (Rot‑Weiß‑Rot)",
    oneLiner: "Puanlama / kategoriye göre çalışma + oturum kartı sistemi.",
    who: ["Nitelikli çalışan profilleri", "Bazı kategorilerde iş teklifi olanlar"],
    core: ["Kategori şartları", "İş teklifi (bazı rotalarda)", "Pasaport", "Evrak seti"],
    whereApply: "Genelde konsolosluk/VFS (TR) + Avusturya’daki süreç.",
    whyGood: ["Resmi sistematik çerçeve"],
    watchOut: ["Puan tablosu/şartlar sık değişir; resmi kaynakla doğrula"],
  },
  blueCard: {
    id: "blueCard",
    title: "EU Blue Card (Avusturya)",
    oneLiner: "Yüksek nitelik + maaş eşiği olan uzmanlar için.",
    who: ["Diplomalı uzmanlar", "Yüksek maaşlı roller"],
    core: ["Diploma", "Maaş eşiği", "İş sözleşmesi", "Pasaport"],
    whereApply: "Genelde konsolosluk/VFS + Avusturya’da oturum adımı.",
    whyGood: ["Doğru profilde güçlü rota olabilir"],
    watchOut: ["Eşik/şartlar resmi kaynaktan doğrulanmalı"],
  },
  other: {
    id: "other",
    title: "Diğer çalışma rotaları",
    oneLiner: "Başka kategoriler de olabilir (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Kategoriye göre değişir"],
    whereApply: "Resmi kategoriye göre değişir.",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi kategori seçmek gerekir"],
  },
} as const;

