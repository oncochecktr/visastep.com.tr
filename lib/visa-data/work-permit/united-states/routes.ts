export type UsaWorkRouteId = "h1b" | "l1" | "o1" | "other";

export type UsaWorkRoute = {
  id: UsaWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const USA_WORK_ROUTES_TR: Record<UsaWorkRouteId, UsaWorkRoute> = {
  h1b: {
    id: "h1b",
    title: "H‑1B (specialty occupation)",
    oneLiner: "ABD işvereni sponsor olur; çoğu senaryoda işveren petition sürecini yürütür.",
    who: ["Diplomalı uzman işler (ör. yazılım, mühendislik, analiz)"],
    core: ["İş teklifi", "Diploma/alan", "USCIS petition (işveren)", "DS‑160 + konsolosluk"],
    whereApply: "İşveren → USCIS; sonra DS‑160 ve ABD Konsolosluğu (kategoriye göre).",
    whyGood: ["Uzman pozisyonlar için en bilinen rota"],
    watchOut: ["Kural/limit/başvuru penceresi değişebilir; resmi kaynaktan doğrula"],
  },
  l1: {
    id: "l1",
    title: "L‑1 (şirket içi transfer)",
    oneLiner: "Aynı şirket grubunda ABD’ye transfer (koşullara göre).",
    who: ["Şirket içi transfer imkanı olanlar"],
    core: ["Şirket ilişkisi", "Önceki çalışma süresi kanıtı", "USCIS petition", "DS‑160 + konsolosluk"],
    whereApply: "İşveren → USCIS; sonra DS‑160 ve ABD Konsolosluğu.",
    whyGood: ["Transfer senaryosunda güçlü rota olabilir"],
    watchOut: ["Şirket/rol şartları katıdır; resmi kaynaktan doğrula"],
  },
  o1: {
    id: "o1",
    title: "O‑1 (olağanüstü yetenek/başarı)",
    oneLiner: "Kariyer kanıtı güçlü olanlar için ‘üst seviye’ kategori.",
    who: ["Ödül/medya/başarı kanıtı güçlü uzmanlar"],
    core: ["Başarı kanıtları", "Sponsor/petitioner", "USCIS petition", "DS‑160 + konsolosluk"],
    whereApply: "Petitioner → USCIS; sonra DS‑160 ve ABD Konsolosluğu.",
    whyGood: ["Doğru profilde çok güçlü olabilir"],
    watchOut: ["Kanıt standardı yüksektir; dosya kalitesi kritiktir"],
  },
  other: {
    id: "other",
    title: "Diğer çalışma rotaları",
    oneLiner: "Başka kategoriler de var (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Kategoriye göre değişir"],
    whereApply: "Resmi kategoriye göre değişir.",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi kategori seçmek gerekir"],
  },
} as const;

