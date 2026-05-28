export type NetherlandsWorkRouteId = "gvva" | "twv" | "highlySkilled" | "blueCard" | "other";

export type NetherlandsWorkRoute = {
  id: NetherlandsWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const NETHERLANDS_WORK_ROUTES_TR: Record<NetherlandsWorkRouteId, NetherlandsWorkRoute> = {
  highlySkilled: {
    id: "highlySkilled",
    title: "Highly Skilled Migrant (Sponsorlu uzman)",
    oneLiner: "En bilinen rota: IND’de sponsor olan işveren üzerinden uzman çalışan başvurusu.",
    who: ["Uzman roller", "Mühendis", "IT", "Nitelikli teknik pozisyonlar"],
    core: ["Sponsor işveren", "İş sözleşmesi", "Pasaport", "Maaş ve pozisyon şartları (rotaya göre)"],
    whereApply: "Genelde işveren IND üzerinden yürütür; MVV gerekiyorsa konsolosluk adımı olur.",
    whyGood: ["Süreç sponsor üzerinden sistematik yürür", "Uzman profiller için net rota"],
    watchOut: ["Sponsor işveren şartı kritik", "Maaş/pozisyon şartları güncellenebilir"],
  },
  gvva: {
    id: "gvva",
    title: "GVVA (tek izin) — MVV + oturum",
    oneLiner: "Çalışma + oturum adımlarının birlikte yürüdüğü rota (duruma göre).",
    who: ["Sponsorlu çalışanlar (rotaya göre)"],
    core: ["İş sözleşmesi", "Sponsor işveren", "Pasaport", "Gerekli evraklar (rotaya göre)"],
    whereApply: "İşveren/IND; Türkiye’den MVV gerekiyorsa randevu adımı olabilir.",
    whyGood: ["Tek çatı altında ilerleyebilir"],
    watchOut: ["Rotaya göre GVVA/TWV ayrımı değişebilir"],
  },
  twv: {
    id: "twv",
    title: "TWV (çalışma izni) — bazı senaryolar",
    oneLiner: "Bazı pozisyonlarda ayrı çalışma izni (TWV) mantığı devreye girer.",
    who: ["Belirli sektör/pozisyonlar (rotaya göre)"],
    core: ["İşveren süreci", "İş sözleşmesi", "Pasaport", "Rol bazlı evraklar"],
    whereApply: "İşveren üzerinden; detaylar rotaya göre netleşir.",
    whyGood: ["Bazı işlerde seçenek olabilir"],
    watchOut: ["Hangi durumda geçerli olduğu rotaya göre doğrulanmalı"],
  },
  blueCard: {
    id: "blueCard",
    title: "EU Blue Card",
    oneLiner: "Yüksek nitelik + yüksek maaşlı uzmanlar için AB üst segment rota.",
    who: ["Yüksek maaşlı uzmanlar", "Mühendis", "Senior IT"],
    core: ["Diploma", "Maaş eşiğini karşılayan sözleşme", "Sponsor işveren", "Pasaport"],
    whereApply: "IND + (gerekirse) MVV/konsolosluk adımı.",
    whyGood: ["AB içinde daha güçlü mobilite", "Uzun vadede avantajlı statü"],
    watchOut: ["Maaş eşiği ve şartlar resmi kaynaktan doğrulanmalı"],
  },
  other: {
    id: "other",
    title: "Diğer özel rotalar",
    oneLiner: "Startup, araştırma, iç transfer vb. özel rotalar olabilir.",
    who: ["Özel durumlar"],
    core: ["Rotaya göre değişir"],
    whereApply: "IND rehberi ile doğrulanır.",
    whyGood: ["Uygun profilde daha doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi rotayı seçmek gerekir"],
  },
} as const;

