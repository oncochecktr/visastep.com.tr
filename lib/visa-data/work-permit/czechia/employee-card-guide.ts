import type { CzechiaOfficialSource } from "./official-sources";

const MZV_EMPLOYEE_CARD =
  "https://mzv.gov.cz/jnp/en/information_for_aliens/long_stay_visa/employment_card.html";
const IPC_EMPLOYEE_CARD =
  "https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permits/employee-card/";
const MZV_ISTANBUL_VISA = "https://mzv.gov.cz/istanbul/en/information_for_aliens/about_visa/index.html";

export type CzechiaGuideSection = {
  id: string;
  title: string;
  items: readonly string[];
  /** Bölüm sonunda tıklanabilir resmi kaynak */
  source: Pick<CzechiaOfficialSource, "label_tr" | "href">;
};

export const CZECHIA_EMPLOYEE_CARD_GUIDE = {
  title: "Çekya Çalışma İzni (Employee Card)",
  intro:
    "Bu bölüm, Çek Cumhuriyeti resmi kaynaklarındaki Employee Card bilgisinin sadeleştirilmiş özetidir. VisaStep resmi makam değildir; güncel şart ve evrak listesi için her zaman bağlantıdaki resmi sayfayı doğrulayın.",
  primarySources: [
    { label_tr: "Çek Dışişleri Bakanlığı — Employee Card", href: MZV_EMPLOYEE_CARD },
    { label_tr: "ipc.gov.cz — Employee Card", href: IPC_EMPLOYEE_CARD },
  ] as const,
  sections: [
    {
      id: "what",
      title: "Employee Card nedir?",
      items: [
        "Uzun süreli oturum ve çalışma iznini tek kartta birleştiren ana sistemdir.",
        "Süre, başvuru türüne göre değişebilir; resmi metinde en fazla iki yıla kadar verilebileceği belirtilir.",
        "AB dışı üçüncü ülke vatandaşları için tasarlanmıştır.",
      ],
      source: { label_tr: "mzv.gov.cz — Employee Card", href: MZV_EMPLOYEE_CARD },
    },
    {
      id: "who",
      title: "Kimler başvurabilir?",
      items: [
        "AB dışı vatandaşlar (Employee Card kapsamındaki başvurular).",
        "Çekya’da belirli bir iş pozisyonu için işveren desteği / iş teklifi olanlar.",
        "Merkezi iş pozisyonu (central register of jobs) sistemindeki uygun pozisyonlara başvuranlar.",
      ],
      source: { label_tr: "mzv.gov.cz — Employee Card", href: MZV_EMPLOYEE_CARD },
    },
    {
      id: "docs",
      title: "Gerekli evraklar (özet)",
      items: [
        "Geçerli pasaport.",
        "Biyometrik fotoğraf.",
        "İş sözleşmesi veya işveren taahhüdü (resmi listede belirtilen formatta).",
        "Konaklama kanıtı (çoğu başvuruda zorunlu parça).",
        "Mesleki yeterlilik / eğitim belgeleri (pozisyona göre).",
        "Seyahat sağlık sigortası (başvuru aşamasında istenebilir).",
      ],
      source: { label_tr: "ipc.gov.cz — Employee Card", href: IPC_EMPLOYEE_CARD },
    },
    {
      id: "process",
      title: "Başvuru süreci (genel akış)",
      items: [
        "İşveren / işe alım süreci netleşir.",
        "İş pozisyonu merkezi kayıtta açılır veya numara alınır (resmi prosedüre göre).",
        "Konsolosluk veya yetkili temsilcilikte randevu alınır.",
        "Evrak teslimi ve biyometri.",
        "Uzun süreli vize etiketi (D) veya eşdeğer izin adımı.",
        "Çekya’ya giriş.",
        "Ülke içinde Employee Card’ın teslimi ve kayıt adımları.",
      ],
      source: { label_tr: "mzv.gov.cz — Employee Card", href: MZV_EMPLOYEE_CARD },
    },
    {
      id: "appointment",
      title: "Randevu sistemi",
      items: [
        "Türkiye’den başvurularda genelde Çekya İstanbul Başkonsolosluğu veya resmi vize merkezi kanalı kullanılır.",
        "Randevu slotları ve kota yoğunluğa göre değişir; güncel randevu bağlantısı resmi sayfada yayımlanır.",
        "Employee Card başvurusu ile kısa süreli Schengen vizesi karıştırılmamalıdır — rota resmi kaynakta netleştirilir.",
      ],
      source: { label_tr: "İstanbul Başkonsolosluğu — vize", href: MZV_ISTANBUL_VISA },
    },
    {
      id: "job-change",
      title: "İş değişikliği",
      items: [
        "Employee Card belirli bir işveren ve pozisyona bağlıdır; iş değişikliği resmi bildirim / yeni izin adımları gerektirebilir.",
        "Yeni işveren veya pozisyon için merkezi kayıt ve göç idaresi prosedürü ipc.gov.cz ve mzv.gov.cz üzerinden doğrulanmalıdır.",
      ],
      source: { label_tr: "ipc.gov.cz — Employee Card", href: IPC_EMPLOYEE_CARD },
    },
    {
      id: "extension",
      title: "Uzatma",
      items: [
        "Süre dolmadan önce uzatma başvurusu planlanmalıdır; evrak ve süre resmi portalda güncellenir.",
        "Uzatma şartları ilk karttaki iş ilişkisi ve konaklama kanıtı ile uyumlu olmalıdır.",
      ],
      source: { label_tr: "ipc.gov.cz — Employee Card", href: IPC_EMPLOYEE_CARD },
    },
    {
      id: "waiting",
      title: "Gerçekçi bekleme süresi",
      items: [
        "Randevu müsaitliği, kota ve başvuru yoğunluğu nedeniyle bekleme süreleri değişkendir.",
        "Hiçbir danışmanlık firması kesin süre veya kesin onay garantisi veremez; nihai karar Çek makamlarındadır.",
        "Güncel işlem süreleri için resmi sayfadaki duyuruları takip edin.",
      ],
      source: { label_tr: "mzv.gov.cz — Employee Card", href: MZV_EMPLOYEE_CARD },
    },
  ] as const satisfies readonly CzechiaGuideSection[],
};
