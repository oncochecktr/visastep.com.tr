export type PortugalWorkRouteId = "sponsored" | "blueCard" | "ict" | "other";

export type PortugalWorkRoute = {
  id: PortugalWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const PORTUGAL_WORK_ROUTES_TR: Record<PortugalWorkRouteId, PortugalWorkRoute> = {
  sponsored: {
    id: "sponsored",
    title: "Sponsorlu çalışma (ana rota)",
    oneLiner: "En yaygın yol: Portekiz işvereni iş verir, sözleşme ile süreç başlar.",
    who: ["Depo / lojistik", "Üretim / fabrika", "Restoran / servis", "Teknik roller (role göre)"],
    core: ["Pasaport", "İş sözleşmesi", "İşveren evrakları", "Adli sicil", "Sağlık sigortası", "Başvuru formu"],
    whereApply: "Genelde konsolosluk / vize merkezi; oturum adımları Portekiz’de tamamlanır.",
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
  ict: {
    id: "ict",
    title: "İç transfer (ICT) — bazı senaryolar",
    oneLiner: "Aynı şirket grubunda ülke içi transfer gibi özel rotalar olabilir.",
    who: ["Mevcut şirkette çalışanlar (iç transfer)", "Kurumsal transfer senaryoları"],
    core: ["Şirket yazısı", "Görev/pozisyon evrakı", "Pasaport", "Sözleşme (varsa)"],
    whereApply: "Rota ve şirkete göre değişir; resmi kaynakla doğrulanır.",
    whyGood: ["Bazı profillerde sponsor süreci daha net olabilir"],
    watchOut: ["Herkes için geçerli değil", "Şirket içi şartlar belirleyici"],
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

