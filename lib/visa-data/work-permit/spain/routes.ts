export type SpainWorkRouteId = "hq" | "blueCard" | "standard" | "seasonal" | "nomad" | "arraigo";

export type SpainWorkRoute = {
  id: SpainWorkRouteId;
  title: string;
  /** Çocuk gibi: 1 cümle */
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const SPAIN_WORK_ROUTES_TR: Record<SpainWorkRouteId, SpainWorkRoute> = {
  hq: {
    id: "hq",
    title: "Highly Qualified (Yüksek Nitelikli)",
    oneLiner: "Uzman işlerde, İspanyol şirket sponsor olur ve süreç daha hızlı olabilir.",
    who: ["Mühendis", "Senior IT", "Teknik uzman", "Yönetici / operasyon yöneticisi", "Özel deneyimli çalışan"],
    core: ["İş kontratı", "Pasaport", "Diploma veya güçlü deneyim kanıtı", "Şirket evrakları", "Temiz sicil", "Sağlık sigortası"],
    whereApply: "Genelde konsolosluk/BLS; bazı durumlarda İspanya içinden legal statüyle.",
    whyGood: ["Diğer sponsorlu rotalara göre daha hızlı olabilme ihtimali", "Uzman profiller için net bir yol"],
    watchOut: ["Sponsorluk ve evrak kalitesi kritik", "Herkes için uygun değil (uzmanlık şart)"],
  },
  blueCard: {
    id: "blueCard",
    title: "EU Blue Card",
    oneLiner: "Yüksek maaşlı uzmanlarda AB’nin üst seviye çalışma rotası.",
    who: ["Yüksek maaşlı uzmanlar", "Mühendis", "Senior IT", "Teknik roller"],
    core: ["Sponsor şirket", "Diploma", "Maaş eşiğini karşılayan sözleşme", "Pasaport", "Temiz sicil", "Sağlık sigortası"],
    whereApply: "Genelde konsolosluk/BLS; ülkeye göre detaylar resmi kaynakla doğrulanır.",
    whyGood: ["AB içinde tanınan güçlü statü", "Uzun vadeli kariyer rotası olabilir"],
    watchOut: ["Maaş eşiği şartı belirleyici", "Şartlar yıldan yıla güncellenir"],
  },
  standard: {
    id: "standard",
    title: "Standart Sponsorlu Çalışma",
    oneLiner: "Klasik model: İspanyol şirket ‘sponsor’ olur.",
    who: ["Depo", "Lojistik", "Fabrika", "Restoran", "Bakım", "Otel"],
    core: ["İş sözleşmesi", "Sponsor şirket evrakı", "Pasaport", "Temiz sicil", "Sağlık sigortası", "Bazen konaklama bilgisi"],
    whereApply: "Genelde konsolosluk/BLS.",
    whyGood: ["En yaygın rota", "Mavi yaka profiller için en gerçekçi seçenek olabilir"],
    watchOut: ["İşverenin süreç ve evrakı yönetmesi gerekir", "Yerel işgücü/izin mantığı nedeniyle süreç uzayabilir"],
  },
  seasonal: {
    id: "seasonal",
    title: "Seasonal (Sezonluk)",
    oneLiner: "Tarım veya turizm gibi alanlarda 3–9 ay gibi geçici çalışma.",
    who: ["Tarım", "Sera", "Hasat", "Turizm (sezon)"],
    core: ["Sezonluk iş kontratı", "Pasaport", "Temiz sicil", "Sağlık sigortası", "Biyometri"],
    whereApply: "Genelde konsolosluk/BLS.",
    whyGood: ["Daha net süre ve iş tanımı", "Bazı profillerde hızlı başlangıç sağlayabilir"],
    watchOut: ["Uzun vadeli oturuma dönüş her zaman güçlü değildir", "Sezon bitince geri dönüş planı önemlidir"],
  },
  nomad: {
    id: "nomad",
    title: "Digital Nomad",
    oneLiner: "İspanya’da yaşa; İspanya dışındaki şirkete uzaktan çalış.",
    who: ["Remote çalışan", "Freelancer (gelir kanıtı güçlü olan)"],
    core: ["Remote iş kanıtı", "Gelir kanıtı", "Deneyim veya diploma", "Sağlık sigortası", "Pasaport"],
    whereApply: "Bazı başvurular İspanya içinden yapılabilir; rotaya göre doğrulanır.",
    whyGood: ["Sponsor işveren şartı olmadan yol açabilir", "Remote çalışanlar için doğal rota"],
    watchOut: ["Gelir kanıtı ve iş ilişkisinin netliği kritik", "Her remote iş modeli uygun olmayabilir"],
  },
  arraigo: {
    id: "arraigo",
    title: "Arraigo (İçeriden düzenleme)",
    oneLiner: "Bu ‘direkt dışarıdan vize’ değil; genelde İspanya’da belli süre bulunanlar içindir.",
    who: ["İspanya’da zaten bulunan kişiler", "Belirli süre/koşulları sağlayanlar"],
    core: ["İspanya’da bulunma kanıtı", "Duruma göre sosyal/laboral/formación evrakları", "Temel kimlik/başvuru evrakları"],
    whereApply: "İspanya içinden (genelde).",
    whyGood: ["Ülkede bulunan kişiler için kapı açabilir"],
    watchOut: ["Dışarıdan ‘sıfırdan’ başvuru rotası değildir", "Türüne göre şartlar çok değişir"],
  },
} as const;

