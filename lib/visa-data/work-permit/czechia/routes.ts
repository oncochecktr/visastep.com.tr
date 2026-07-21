export type CzechiaWorkRouteId = "employeeCard" | "blueCard" | "seasonal" | "special";

export type CzechiaWorkRoute = {
  id: CzechiaWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const CZECHIA_WORK_ROUTES_TR: Record<CzechiaWorkRouteId, CzechiaWorkRoute> = {
  employeeCard: {
    id: "employeeCard",
    title: "Employee Card (Ana Sistem)",
    oneLiner:
      "Çek resmi kaynaklarına göre ana rota: oturum + çalışma izni tek kartta; sponsorlu ve merkezi iş pozisyonu kaydı ile ilerler.",
    who: [
      "AB dışı vatandaşlar",
      "İş teklifi / işveren desteği olanlar",
      "Merkezi iş pozisyonu kaydındaki uygun pozisyonlara başvuranlar",
      "Depo, üretim, lojistik, teknik ve orta seviye roller (pozisyona göre)",
    ],
    core: [
      "Pasaport",
      "Biyometrik fotoğraf",
      "İş sözleşmesi / işveren taahhüdü",
      "Konaklama kanıtı",
      "Seyahat sağlık sigortası (gerektiğinde)",
      "Mesleki yeterlilik belgeleri (pozisyona göre)",
    ],
    whereApply:
      "Türkiye’den: Çekya İstanbul Başkonsolosluğu veya resmi vize merkezi — güncel randevu bağlantısı mzv.gov.cz’de.",
    whyGood: [
      "Çekya’nın resmi ana çalışma/oturum yolu",
      "Oturum + çalışma iznini tek kartta birleştirir",
    ],
    watchOut: [
      "Randevu ve kota nedeniyle bekleme süresi değişir",
      "İş değişikliği ve uzatma ayrı resmi adım gerektirir",
      "Konaklama kanıtı çoğu başvuruda zorunludur",
    ],
  },
  blueCard: {
    id: "blueCard",
    title: "EU Blue Card (Yüksek Nitelikli)",
    oneLiner: "Yüksek nitelik + yüksek maaşlı uzmanlar için üst segment rota.",
    who: ["Mühendis", "Yazılım", "Uzman", "Yüksek maaşlı teknik çalışan"],
    core: ["Üniversite diploması", "1+ yıllık kontrat", "Maaş eşiğini karşılayan sözleşme", "Pasaport", "Konaklama kanıtı"],
    whereApply: "Genelde konsolosluk/vize merkezi; detaylar resmi kaynakla netleştirilir.",
    whyGood: ["AB içinde daha güçlü mobilite", "Uzun vadede daha avantajlı statü"],
    watchOut: ["Maaş eşiği belirleyici (ortalamanın ~1.5x gibi konuşuluyor)", "Şartlar yıldan yıla güncellenebilir"],
  },
  seasonal: {
    id: "seasonal",
    title: "Seasonal / Short-Term Work",
    oneLiner: "Kısa dönem geçici işler: tarım ve benzeri alanlarda sınırlı süre.",
    who: ["Tarım", "Kısa dönem işler", "Geçici üretim", "Sezonluk işler"],
    core: ["Pasaport", "Kısa dönem iş kontratı", "Konaklama kanıtı", "Fotoğraf", "Biyometri"],
    whereApply: "Genelde konsolosluk/vize merkezi.",
    whyGood: ["Kısa süreli net hedef", "Bazı profiller için giriş yolu olabilir"],
    watchOut: ["Uzun vadeli kariyer yolu gibi düşünmeyin", "Süre kısıtlı (3–6 ay tipik)"],
  },
  special: {
    id: "special",
    title: "Special Work Visa (Program bazlı)",
    oneLiner: "Devletin bazı ülke/programlar için açabildiği özel bir rota.",
    who: ["Program kapsamına giren başvurular", "Özel anlaşma/kvota kapsamı"],
    core: ["Program şartına göre evrak", "Pasaport", "İş sözleşmesi (çoğu zaman)"],
    whereApply: "Program ve duyuruya göre değişir; resmi açıklama ile doğrulanır.",
    whyGood: ["Bazı senaryolarda hız/kolaylık sağlayabilir"],
    watchOut: ["Her zaman açık değildir", "Ana kariyer yolu gibi planlanmaz"],
  },
} as const;

