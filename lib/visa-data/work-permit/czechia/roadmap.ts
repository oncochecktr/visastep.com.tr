import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

const MZV_EMPLOYEE_CARD =
  "https://mzv.gov.cz/jnp/en/information_for_aliens/long_stay_visa/employment_card.html";
const MZV_ISTANBUL_VISA = "https://mzv.gov.cz/istanbul/en/information_for_aliens/about_visa/index.html";
const IPC_EMPLOYEE_CARD =
  "https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permits/employee-card/";

export const CZECHIA_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "CZ",
  countryName: "Çekya",
  title: "Çekya — çalışma izni yol haritası",
  subtitle:
    "Resmi kaynaklara göre özet adımlar: önce Employee Card / Blue Card rotası, sonra evrak ve konsolosluk süreci.",
  storageKey: "work-permit:czechia:v1",
  assessmentHref: "/degerlendirme/uzun-donem/cekya/calisma-izni",
  steps: [
    {
      id: "cz-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Önce rota seç: Employee Card mı, Blue Card mı?",
      detail:
        "Çek resmi kaynaklarına göre ana sistem Employee Card’dır (oturum + çalışma birleşik). Yüksek nitelikteysen EU Blue Card ayrı rota olabilir; kısa dönem seasonal/short-term ayrı değerlendirilir.",
      officialLink: {
        href: MZV_EMPLOYEE_CARD,
        label: "mzv.gov.cz — Employee Card",
        external: true,
      },
    },
    {
      id: "cz-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren / ajans",
      headline: "İş teklifi + merkezi iş pozisyonu",
      detail:
        "Sponsorlu sistemde işveren, merkezi iş pozisyonu kaydı (central register of jobs) ve sözleşme adımları resmi prosedürün parçasıdır. Ajans modeli yaygın olabilir; yine de evrak işveren adına tutarlı olmalıdır.",
      officialLink: {
        href: IPC_EMPLOYEE_CARD,
        label: "ipc.gov.cz — Employee Card",
        external: true,
      },
    },
    {
      id: "cz-work-03-accommodation",
      order: 3,
      icon: "document",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Konaklama kanıtını hazırlayın",
      detail:
        "Resmi evrak listesine göre konaklama kanıtı çoğu Employee Card başvurusunda zorunlu parçadır. Ajans/işveren plan sağlasa bile belge formatı resmi şartlara uymalıdır.",
      officialLink: {
        href: IPC_EMPLOYEE_CARD,
        label: "ipc.gov.cz — evrak listesi",
        external: true,
      },
    },
    {
      id: "cz-work-04-core-docs",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak setini tamamla",
      detail:
        "Pasaport, fotoğraf, başvuru formu, iş sözleşmesi, konaklama kanıtı, seyahat sağlık sigortası ve pozisyona göre mesleki belgeler. Liste resmi sayfada güncellenir.",
      officialLink: {
        href: MZV_EMPLOYEE_CARD,
        label: "mzv.gov.cz — gerekli belgeler",
        external: true,
      },
    },
    {
      id: "cz-work-05-appointment",
      order: 5,
      icon: "consulate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Konsolosluk randevusu (İstanbul / Ankara)",
      detail:
        "Türkiye’den başvuruda randevu slotları ve başvuru kanalı resmi konsolosluk veya yetkili temsilcilik sayfasında yayımlanır. Kota ve yoğunluk nedeniyle randevu süresi değişebilir.",
      officialLink: {
        href: MZV_ISTANBUL_VISA,
        label: "İstanbul Başkonsolosluğu — vize",
        external: true,
      },
    },
    {
      id: "cz-work-06-wait",
      order: 6,
      icon: "wait",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "İnceleme — gerçekçi bekleme süresi",
      detail:
        "Randevu, kota ve yoğunluğa göre süreler değişir. Kesin süre veya kesin onay garantisi verilemez; güncel durum yalnızca resmi makamlardan doğrulanır.",
      officialLink: {
        href: MZV_EMPLOYEE_CARD,
        label: "mzv.gov.cz — süreç",
        external: true,
      },
    },
    {
      id: "cz-work-07-arrival",
      order: 7,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Çekya’da",
      headline: "Giriş + kart teslimi + uzatma / iş değişikliği",
      detail:
        "Girişten sonra Employee Card teslimi ve kayıt adımları tamamlanır. İş değişikliği veya uzatma için ipc.gov.cz üzerindeki resmi prosedür ayrıca izlenmelidir.",
      officialLink: {
        href: IPC_EMPLOYEE_CARD,
        label: "ipc.gov.cz — uzatma / değişiklik",
        external: true,
      },
    },
  ],
};
