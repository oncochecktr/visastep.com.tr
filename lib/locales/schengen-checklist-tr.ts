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
      center: "France-Visas + VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/fr/fra/",
      note: "Konaklama ve seyahat planının birbiriyle tutarlı olması önemlidir. France-Visas formu ve VFS Global randevu akışını birlikte kontrol edin.",
    },
    netherlands: {
      label: "Hollanda",
      center: "VFS Global",
      centerUrl:
        "https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-turkiye",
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
      centerUrl: "https://visa.vfsglobal.com/tur/tr/swe/visa-type/#turizm",
      note: "Schengen formu (VAF) VFS one-pager'dan PDF indirilir; randevuda teslim.",
    },
    norway: {
      label: "Norveç",
      center: "UDI + VFS Global",
      centerUrl: "https://www.udi.no/en/want-to-apply/visit-and-holiday/visitors-visa-to-norway/?c=tur",
      note: "Önce UDI'de online kayıt ve harç; sonra VFS'te evrak teslimi.",
    },
    denmark: {
      label: "Danimarka",
      center: "ApplyVisa + VFS Global",
      centerUrl: "https://applyvisa.um.dk/NVP.App/frontpage",
      note: "Önce ApplyVisa'da online form ve harç; sonra VFS'te teslim.",
    },
    finland: {
      label: "Finlandiya",
      center: "finlandvisa.fi + VFS",
      centerUrl: "https://finlandvisa.fi/",
      note: "Form finlandvisa.fi'de online; yazdırıp VFS'te teslim.",
    },
    austria: {
      label: "Avusturya",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/aut/visa-type/#turizm",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    poland: {
      label: "Polonya",
      center: "e-Konsulat + VFS",
      centerUrl: "https://secure.e-konsulat.gov.pl/",
      note: "Form online e-Konsulat; yazdır → imzala → VFS randevu ve teslim.",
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
      centerUrl: "https://www.as-visa.com/VisaType.aspx?ID=22",
      note: "Form AS Visa'dan indirilir; randevu online-randevu.aspx üzerinden.",
    },
    slovakia: {
      label: "Slovakya",
      center: "BLS International",
      centerUrl: "https://blsslovakiavisa.com/turkey/istanbul/schengen_tourism.php",
      note: "Kısa süreli Schengen başvuruları BLS International üzerinden yürütülür.",
    },
    estonia: {
      label: "Estonya",
      center: "eelviisataotlus + VFS",
      centerUrl: "https://eelviisataotlus.vm.ee/",
      note: "Form eelviisataotlus.vm.ee'de online; VFS'te teslim (Türkiye'de 13 merkez).",
    },
    latvia: {
      label: "Letonya",
      center: "VFS Global",
      centerUrl: "https://visa.vfsglobal.com/tur/tr/lva/visa-type/#turistik",
      note: "Başvuru merkezi genelde VFS Global üzerinden yürütülür.",
    },
    lithuania: {
      label: "Litvanya",
      center: "MIGRIS + VFS",
      centerUrl: "https://www.migracija.lt/home",
      note: "Form ve randevu migracija.lt (MIGRIS); evrak VFS'te teslim.",
    },
    iceland: {
      label: "İzlanda",
      center: "ApplyVisa + VFS (DK)",
      centerUrl: "https://applyvisa.um.dk/NVP.App/frontpage",
      note: "TR'den Danimarka temsil eder: ApplyVisa → VFS Danimarka merkezi.",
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
      center: "CroVisa + VFS Global",
      centerUrl: "https://crovisa.mvep.hr/?lang=tr",
      note: "Önce CroVisa online formu doldurulur; çıktı VFS Global ile randevuda teslim edilir.",
    },
    slovenia: {
      label: "Slovenya",
      center: "AS Visa",
      centerUrl: "https://www.as-visa.com/VisaType.aspx?ID=95",
      note: "Form ve evrak listesi AS Visa'da; ortak PDF indirme ID=389.",
    },
    portugal: {
      label: "Portekiz",
      center: "AS Visa",
      centerUrl: "https://www.as-visa.com/VisaType.aspx?ID=68",
      note: "C tipi Portekiz başvuruları yalnızca AS Visa İstanbul ofisinden.",
    },
    northMacedonia: {
      label: "Kuzey Makedonya",
      center: "Vizesiz (≤90/180)",
      centerUrl: "https://www.mfa.gov.tr/makedonya.tr.mfa",
      note: "Turistik/ticari kısa ziyaret vizesiz; çalışma/eğitim/>90 gün → elçilik şahsen.",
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
