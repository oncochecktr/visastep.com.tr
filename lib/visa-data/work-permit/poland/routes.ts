export type PolandWorkRouteId = "sponsored" | "blueCard" | "shortTerm" | "other";

export type PolandWorkRoute = {
  id: PolandWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const POLAND_WORK_ROUTES_TR: Record<PolandWorkRouteId, PolandWorkRoute> = {
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu çalışma (ana rota)",
    oneLiner: "En yaygın yol: Polonya işvereni iş verir, sözleşme ile süreç başlar.",
    who: ["Depo / lojistik", "Üretim / fabrika", "Restoran / servis", "Teknik roller (role göre)"],
    core: ["Pasaport", "İş sözleşmesi", "İşveren evrakları", "Adli sicil", "Sağlık sigortası", "Başvuru formu"],
    whereApply: "Genelde konsolosluk / vize merkezi; oturum adımları Polonya’da tamamlanır.",
    whyGood: ["En pratik ve yaygın rota", "Mavi yaka ve orta seviye profiller için gerçekçi olabilir"],
    watchOut: ["İşveren evrakları kritik", "Kurallar iş/rota bazında değişebilir"],
  },
  blueCard: {
    id: "blueCard",
    title: "EU Blue Card",
    oneLiner: "Yüksek nitelik + yüksek maaşlı uzmanlar için AB üst segment rota.",
    who: ["Mühendis", "Yazılım", "Uzman", "Yüksek maaşlı teknik çalışan"],
    core: ["Diploma", "Maaş eşiğini karşılayan sözleşme", "İşveren", "Pasaport"],
    whereApply: "Genelde konsolosluk/vize merkezi; detaylar resmi kaynakla doğrulanır.",
    whyGood: ["AB içinde daha güçlü mobilite", "Uzun vadede avantajlı statü olabilir"],
    watchOut: ["Maaş eşiği belirleyici", "Şartlar resmi kaynaktan doğrulanmalı"],
  },
  shortTerm: {
    id: "shortTerm",
    title: "Kısa dönem çalışma",
    oneLiner: "Süreli ve kısa dönem işler için (rota ve sektör bazlı).",
    who: ["Kısa süreli geçici işler", "Sezonluk benzeri işler (varsa)"],
    core: ["Pasaport", "Kısa dönem kontrat", "Konaklama/plan (gerekirse)", "Biyometri"],
    whereApply: "Konsolosluk/vize merkezi; rota bazında doğrulanır.",
    whyGood: ["Kısa hedef için seçenek olabilir"],
    watchOut: ["Uzun vadeli oturuma dönüş her zaman güçlü değil", "Süre kısıtlı olabilir"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Bazı durumlarda özel izinler veya programlar olabilir.",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "Resmi duyuru/kurala göre değişir.",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi rotayı seçmek gerekir"],
  },
} as const;

