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
    oneLiner: "Çekya’da en yaygın model: oturum + çalışma izni birleşik gelir, sponsorlu sistemdir.",
    who: [
      "Depo / warehouse",
      "Üretim / fabrika",
      "Lojistik",
      "Teknik operatör",
      "Orta seviye çalışan",
      "Bazı IT işleri",
    ],
    core: ["Pasaport", "İş sözleşmesi", "Konaklama kanıtı", "Fotoğraf", "Başvuru formu", "İşe göre eğitim/deneyim"],
    whereApply: "Genelde Çekya Konsolosluğu / Büyükelçilik / resmi vize merkezi üzerinden.",
    whyGood: ["Çekya’nın ana ve sistematik çalışma yolu", "Oturum + çalışma iznini tek kartta birleştirir"],
    watchOut: ["Sponsor/ajans süreci kritik", "Konaklama kanıtı genelde zorunlu parçadır"],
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

