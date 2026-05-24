export type SchengenChecklistData = {
  baseNote: string;
  basePreview: readonly string[];
  base: readonly string[];
  categories: Record<
    string,
    {
      label: string;
      description: string;
      modalTitle: string;
      preview: readonly string[];
      extra: readonly string[];
      note?: string;
    }
  >;
  countries: Record<string, { label: string; center: string; note: string; centerUrl?: string }>;
};

/** Schengen belge hazırlık rehberi — TR (manuel curated). */
export const schengenChecklistTr: SchengenChecklistData = {
  baseNote: "Ülke ve seyahat amacına göre ek belgeler istenebilir.",
  basePreview: [
    "Geçerli pasaport",
    "Biyometrik fotoğraf (3,5×4,5)",
    "Seyahat sağlık sigortası",
    "Uçuş rezervasyonu",
    "Konaklama bilgileri",
    "Finansal durum belgeleri",
  ],
  base: [
    "Geçerli pasaport (genelde en az 2 boş sayfa)",
    "Biyometrik fotoğraf (3,5×4,5 cm)",
    "Başvuru formu (hedef ülkeye göre)",
    "Uçak rezervasyonu (gidiş / dönüş)",
    "Konaklama bilgileri (otel veya davetiye)",
    "Seyahat sağlık sigortası (Schengen kapsamı, en az 30.000 €)",
    "Finansal durum belgeleri (banka hesap özeti / hareketler)",
    "Nüfus kayıt örneği (tam vukuatlı)",
    "Yerleşim yeri belgesi (ikamet)",
    "Kimlik ve pasaport fotokopileri",
  ],
  categories: {
    turistik: {
      label: "Turistik",
      description: "Gezi / kısa seyahat",
      modalTitle: "Turistik — hazırlık listesi",
      preview: ["Seyahat planı", "Otel rezervasyonu", "Kişisel finans"],
      extra: ["Seyahat planı", "Otel rezervasyonu", "Kişisel finans belgeleri"],
    },
    ticari: {
      label: "Ticari",
      description: "İş toplantısı / fuar / şirket",
      modalTitle: "Ticari — hazırlık listesi",
      preview: ["Şirket davetiyesi", "İşveren yazısı", "Faaliyet belgesi"],
      extra: [
        "Şirket davetiyesi",
        "İşveren yazısı",
        "Faaliyet belgesi",
        "Vergi levhası",
        "SGK hizmet dökümü",
      ],
    },
    aile: {
      label: "Aile ziyareti",
      description: "Akraba / arkadaş ziyareti",
      modalTitle: "Aile ziyareti — hazırlık listesi",
      preview: ["Davetiye", "Yakınlık belgesi", "Sponsor evrakları"],
      extra: [
        "Davetiye",
        "Oturum kartı veya kimlik (davet eden)",
        "Yakınlık kanıtı",
        "Gerekirse sponsor finansal belgeleri",
      ],
    },
    ogrenci: {
      label: "Öğrenci",
      description: "Eğitim / kısa kurs",
      modalTitle: "Öğrenci — hazırlık listesi",
      preview: ["Öğrenci belgesi", "Sponsor evrakları", "Okul izin yazısı"],
      extra: [
        "Öğrenci belgesi",
        "Sponsor veya aile finansal belgeleri",
        "Finansal destek göstergesi",
        "Varsa okul izin yazısı",
      ],
    },
    kulturel: {
      label: "Kültürel",
      description: "Festival / etkinlik / sanat",
      modalTitle: "Kültürel — hazırlık listesi",
      preview: ["Etkinlik davetiyesi", "Organizasyon bilgisi"],
      extra: ["Etkinlik davetiyesi", "Organizasyon bilgileri", "Katılım kanıtı"],
    },
    spor: {
      label: "Spor",
      description: "Turnuva / spor etkinliği",
      modalTitle: "Spor — hazırlık listesi",
      preview: ["Turnuva daveti", "Federasyon yazısı"],
      extra: [
        "Turnuva veya etkinlik daveti",
        "Spor federasyonu yazısı",
        "Organizasyon belgeleri",
      ],
    },
    konferans: {
      label: "Konferans / fuar",
      description: "Etkinlik / business event",
      modalTitle: "Konferans / fuar — hazırlık listesi",
      preview: ["Etkinlik kaydı", "Davetiye", "Şirket yazısı"],
      extra: ["Etkinlik kaydı", "Davetiye", "Şirket yazısı"],
    },
    transit: {
      label: "Transit",
      description: "Aktarma / kısa geçiş",
      modalTitle: "Transit — hazırlık listesi",
      preview: ["Nihai destinasyon bileti", "Transit planı"],
      extra: ["Nihai destinasyon uçak bileti", "Transit seyahat planı"],
    },
    saglik: {
      label: "Sağlık / tedavi",
      description: "Medikal amaç",
      modalTitle: "Sağlık / tedavi — hazırlık listesi",
      preview: ["Hastane yazısı", "Tedavi planı"],
      extra: ["Hastane veya hekim yazısı", "Tedavi planı", "Finansal yeterlilik belgeleri"],
    },
    resmi: {
      label: "Resmi / delegasyon",
      description: "Kurumsal / devlet",
      modalTitle: "Resmi / delegasyon — hazırlık listesi",
      preview: ["Resmi davet", "Kurum yazısı"],
      extra: ["Resmi davet", "Kurum yazısı", "Görev yazısı"],
    },
    diger: {
      label: "Diğer",
      description: "Özel durum",
      modalTitle: "Diğer amaç — hazırlık",
      preview: ["Duruma özel evrak"],
      extra: ["Başvuru amacına göre ek belgeler değişebilir"],
    },
  },
  countries: {
    spain: {
      label: "İspanya",
      center: "BLS International",
      centerUrl: "https://turkey.blsspainvisa.com/",
      note: "Banka hesap hareketleri genellikle son 6 ay olarak hazırlanır. Güncel evrak listesi için BLS randevu sistemini kontrol edin.",
    },
    germany: {
      label: "Almanya",
      center: "iDATA",
      centerUrl: "https://www.idata.com.tr/",
      note: "Başvuru merkezi iDATA üzerinden yürütülür. Form ve randevu adımlarını güncel sistemden doğrulayın.",
    },
    italy: {
      label: "İtalya",
      center: "iDATA",
      centerUrl: "https://www.idata.com.tr/",
      note: "İşveren belgelerinde imza ve kaşe istenebilir. iDATA üzerinden güncel listeyi kontrol edin.",
    },
    greece: {
      label: "Yunanistan",
      center: "Kosmos",
      centerUrl: "https://kosmosvize.com.tr/tr-tr/ucretler",
      note: "Başvuru süreci Kosmos üzerinden ilerler; konaklama ve seyahat tarihleri tutarlı olsun.",
    },
    france: {
      label: "Fransa",
      center: "TLScontact / VFS",
      note: "Konaklama ve seyahat planının birbiriyle tutarlı olması önemlidir. TLScontact veya VFS üzerinden güncel bilgi alın.",
    },
    netherlands: {
      label: "Hollanda",
      center: "VFS Global",
      centerUrl: "https://www.netherlandsworldwide.nl/consular-fees/turkiye",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    belgium: {
      label: "Belçika",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/bel/visa-type/#turistik(visac)",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    switzerland: {
      label: "İsviçre",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/one-pager/switzerland/turkey/turkish/",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    sweden: {
      label: "İsveç",
      center: "VFS Global",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    norway: {
      label: "Norveç",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/nor/visa-type#turistik",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    denmark: {
      label: "Danimarka",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/dnk/visa-type/#turistziyareti",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    finland: {
      label: "Finlandiya",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/fin/visa-type#schengenvizesi",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    austria: {
      label: "Avusturya",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/aut/visa-type/#turizm",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    poland: {
      label: "Polonya",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/pol/visa-type#turistik",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    czechia: {
      label: "Çekya",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/cze/visa-type/#turizm",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    hungary: {
      label: "Macaristan",
      center: "AS Visa",
      centerUrl: "https://www.as-visa.com/DynamicPage.aspx?ID=389",
      note: "Kısa süreli Schengen başvuruları AS Visa üzerinden yürütülür.",
    },
    slovakia: {
      label: "Slovakya",
      center: "BLS International",
      centerUrl: "https://blsslovakiavisa.com/turkey/istanbul/schengen_tourism.php",
      note: "Kısa süreli Schengen başvuruları BLS International üzerinden yürütülür.",
    },
    estonia: {
      label: "Estonya",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/en/est/visa-type#tourist",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    latvia: {
      label: "Letonya",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/lva/visa-type/#turistik",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    lithuania: {
      label: "Litvanya",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/en/ltu/visa-type/#tourism/otherprivatevisits",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    iceland: {
      label: "İzlanda",
      center: "VFS Global",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    malta: {
      label: "Malta",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/mlt/visa-type#turist",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    luxembourg: {
      label: "Lüksemburg",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/en/lux/visa-type#tourist",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    croatia: {
      label: "Hırvatistan",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/hrv/visa-type/#turistik",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    slovenia: {
      label: "Slovenya",
      center: "AS Visa",
      centerUrl: "https://www.as-visa.com/DynamicPage.aspx?ID=389",
      note: "Başvuru süreci AS Visa üzerinden yürütülebilir; güncel adımları operatörden doğrulayın.",
    },
    portugal: {
      label: "Portekiz",
      center: "AS Visa",
      centerUrl: "https://www.as-visa.com/DynamicPage.aspx?ID=389",
      note: "Başvuru süreci AS Visa üzerinden yürütülebilir; güncel evrak listesini kontrol edin.",
    },
    northMacedonia: {
      label: "Kuzey Makedonya",
      center: "AS Visa",
      centerUrl: "https://www.as-visa.com/",
      note: "Başvuru süreci AS Visa üzerinden yürütülebilir.",
    },
  },
} as const;

export const schengenCountryOrderTr = [
  "spain",
  "germany",
  "france",
  "italy",
  "greece",
  "netherlands",
  "belgium",
  "austria",
  "switzerland",
  "poland",
  "czechia",
  "hungary",
  "portugal",
  "croatia",
  "sweden",
  "norway",
  "denmark",
  "finland",
  "slovakia",
  "slovenia",
  "estonia",
  "latvia",
  "lithuania",
  "iceland",
  "malta",
  "luxembourg",
  "northMacedonia",
] as const;

export const schengenCategoryOrderTr = [
  "turistik",
  "ticari",
  "aile",
  "ogrenci",
  "kulturel",
  "spor",
  "konferans",
  "transit",
  "saglik",
  "resmi",
  "diger",
] as const;
