"use client";

import Link from "next/link";
import type { Locale } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import {
  homeBtnOutlineClass,
  homeBtnPrimaryClass,
  homeHeadingClass,
  homeSectionClass,
  homeSectionInnerClass,
  homeSubheadingClass,
} from "./home-styles";

const copy = {
  tr: {
    eyebrow: "Schengen dışı turistik destek",
    title: "Hindistan turistik vize hazırlığı",
    subtitle:
      "Online form, belge yükleme, çıktı-imza ve konsolosluk randevusunda fiziki dosya teslimini tek akışta kontrol edin.",
    flowTitle: "Başvuru akışı",
    steps: [
      "Indian Visa Online formu doldurulur; fotoğraf ve gerekli belgeler sisteme yüklenir.",
      "Form yazdırılıp imzalanır; Application ID ve dosya çıktısı korunur.",
      "Konsolosluk randevusunda online yüklenen belgelerin fiziki kopyalarıyla dosya teslim edilir.",
    ],
    docsTitle: "Sık hazırlanan evraklar",
    docs: [
      "Pasaport ve fotokopisi",
      "İki güncel 5x5 cm / 2x2 inch fotoğraf",
      "İkametgah / residence proof",
      "Otel rezervasyonu",
      "Gidiş-dönüş uçuş bilgileri",
      "Güncel banka hesap dökümü",
      "Meslek durumuna göre izin/okul/şirket belgeleri",
      "Davet varsa davet mektubu ve davet eden kişi bilgileri",
    ],
    formTitle: "Formda kaçırılmaması gereken alanlar",
    formPoints: [
      "Hindistan'daki otel/adres bilgisi",
      "Hindistan'daki referans kişi veya kurum",
      "Türkiye'de başvuru sahibini tanıyan referans kişi",
      "Meslek bilgileri ve önceki Hindistan seyahatleri",
      "Ticari başvuruda davetiye ve şirket belgeleri",
    ],
    noteTitle: "Dikkat edilmesi gerekenler",
    notes: [
      "Fotoğraf yüklenmemiş başvurular kabul edilmeyebilir.",
      "Online yüklenen belgeler ile randevu günü teslim edilen fiziki dosya aynı olmalıdır.",
      "İstanbul Konsolosluğu Türk vatandaşları / Türkiye'de yerleşik başvurular için işlem süresini genelde 1 iş günü olarak belirtir.",
      "Pasaport, Hindistan'dan planlanan dönüş tarihinden sonra en az 6 ay geçerli olmalıdır.",
      "Türkiye'de yerleşik olmayan başvuru sahipleri uygun görülmeyebilir.",
      "Vize ücreti iade edilmez ve vize sonucu garanti edilmez.",
    ],
    cta: "Hindistan için WhatsApp'ta sor",
    form: "Resmi online form",
    checklist: "Konsolosluk evrak listesi",
    disclaimer:
      "VisaStep resmi kurum değildir; Hindistan vize başvurularında form, belge ve randevu öncesi hazırlık desteği sunar.",
    whatsapp:
      "Merhaba, Hindistan turistik vize başvurusu için form ve evrak hazırlığı konusunda bilgi almak istiyorum.",
  },
  en: {
    eyebrow: "Non-Schengen tourist support",
    title: "India tourist visa preparation",
    subtitle:
      "Check the online form, document upload, print-sign step and physical file submission at the consulate in one flow.",
    flowTitle: "Application flow",
    steps: [
      "Complete the Indian Visa Online form and upload the photo and required documents.",
      "Print and sign the form; keep the Application ID and printed file.",
      "Submit physical copies of the uploaded documents at the consular appointment.",
    ],
    docsTitle: "Common documents",
    docs: [
      "Passport and copy",
      "Two recent 5x5 cm / 2x2 inch photos",
      "Residence proof",
      "Hotel booking",
      "Return flight details",
      "Recent bank statement",
      "Employment/school/company documents as applicable",
      "Invitation letter and inviter details if visiting someone",
    ],
    formTitle: "Fields that need attention",
    formPoints: [
      "Hotel/address in India",
      "Reference person or organization in India",
      "Reference person in Turkey who knows the applicant",
      "Occupation details and previous India travel",
      "Invitation and company documents for business applications",
    ],
    noteTitle: "Important notes",
    notes: [
      "Applications without uploaded photograph may be rejected.",
      "Uploaded documents and the physical file submitted at the appointment should match.",
      "The Istanbul Consulate states processing is generally 1 working day for Turkish nationals / bona fide residents of Turkey.",
      "Passport should be valid for at least 6 months beyond the intended departure from India.",
      "Non-residents may not be eligible.",
      "Visa fee is non-refundable and visa issuance is not guaranteed.",
    ],
    cta: "Ask on WhatsApp",
    form: "Official online form",
    checklist: "Consulate checklist",
    disclaimer:
      "VisaStep is not an official institution; it provides form, document and pre-appointment preparation support.",
    whatsapp: "Hello, I would like information about India tourist visa form and document preparation.",
  },
  ru: {
    eyebrow: "Туристическая поддержка вне Шенгена",
    title: "Подготовка к туристической визе в Индию",
    subtitle: "Проверьте онлайн-анкету, загрузку документов, печать/подпись и физическую подачу в консульстве.",
    flowTitle: "Процесс заявки",
    steps: [
      "Анкета Indian Visa Online заполняется; фото и нужные документы загружаются в систему.",
      "Анкета распечатывается и подписывается; Application ID и распечатка сохраняются.",
      "На приеме в консульстве подаются физические копии загруженных документов.",
    ],
    docsTitle: "Часто готовятся",
    docs: [
      "Паспорт и копия",
      "Две актуальные фотографии 5x5 см / 2x2 inch",
      "Подтверждение проживания",
      "Бронь отеля",
      "Данные рейсов туда и обратно",
      "Актуальная банковская выписка",
      "Документы по работе/учебе/компании",
      "Приглашение и данные приглашающего лица при визите",
    ],
    formTitle: "Поля, требующие внимания",
    formPoints: [
      "Отель/адрес в Индии",
      "Контактное лицо или организация в Индии",
      "Контактное лицо в Турции, знающее заявителя",
      "Профессия и предыдущие поездки в Индию",
      "Приглашение и документы компании для бизнес-заявки",
    ],
    noteTitle: "Важно",
    notes: [
      "Заявления без загруженной фотографии могут быть отклонены.",
      "Загруженные документы и физическая папка на приеме должны совпадать.",
      "Консульство в Стамбуле обычно указывает срок 1 рабочий день для граждан Турции / резидентов Турции.",
      "Паспорт должен быть действителен минимум 6 месяцев после планируемого выезда из Индии.",
      "Лица без резидентства в Турции могут не подходить для подачи.",
      "Визовый сбор не возвращается; выдача визы не гарантируется.",
    ],
    cta: "Спросить в WhatsApp",
    form: "Официальная онлайн-анкета",
    checklist: "Список консульства",
    disclaimer:
      "VisaStep не является официальным учреждением; мы помогаем с анкетой, документами и подготовкой к подаче.",
    whatsapp: "Здравствуйте, хочу получить информацию по туристической визе в Индию и подготовке документов.",
  },
} as const;

function Pill({ children }: { children: string }) {
  return (
    <li className="rounded-xl border border-amber-200/80 bg-white/85 px-3 py-2 text-sm font-medium leading-snug text-slate-800 shadow-sm shadow-amber-950/[0.03] dark:border-amber-900/45 dark:bg-slate-900/70 dark:text-slate-100">
      {children}
    </li>
  );
}

export function IndiaTouristSection({ locale }: { locale: Locale }) {
  const t = copy[locale] ?? copy.tr;

  return (
    <section
      id="hindistan-turistik-vize"
      className={`${homeSectionClass} bg-[linear-gradient(180deg,#fffaf0_0%,#ffffff_52%,#f7fbff_100%)] dark:bg-[linear-gradient(180deg,#111827_0%,#020617_100%)]`}
      aria-labelledby="india-tourist-title"
    >
      <div className={homeSectionInnerClass}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:items-start">
          <div className="rounded-2xl border border-amber-200/80 bg-white/88 p-5 shadow-sm shadow-amber-950/[0.04] dark:border-amber-900/40 dark:bg-slate-950/45 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
              {t.eyebrow}
            </p>
            <h2 id="india-tourist-title" className={`${homeHeadingClass} mt-2`}>
              {t.title}
            </h2>
            <p className={homeSubheadingClass}>{t.subtitle}</p>

            <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50/70 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t.flowTitle}
              </p>
              <ol className="mt-3 space-y-2">
                {t.steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-amber-800 shadow-sm dark:bg-slate-900 dark:text-amber-300">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={whatsappHref(t.whatsapp)} className={`${homeBtnPrimaryClass} w-full justify-center sm:w-auto`}>
                {t.cta} →
              </a>
              <a
                href="https://indianvisaonline.gov.in/visa/Registration"
                target="_blank"
                rel="noopener noreferrer"
                className={`${homeBtnOutlineClass} w-full justify-center sm:w-auto`}
              >
                {t.form} →
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm shadow-slate-900/[0.04] dark:border-slate-700/80 dark:bg-slate-900/55 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t.docsTitle}
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {t.docs.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </ul>

            <div className="mt-5 rounded-xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t.formTitle}
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {t.formPoints.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm font-medium leading-snug text-slate-800 dark:text-slate-100">
                    <span className="text-emerald-500" aria-hidden>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/75 p-4 dark:border-slate-700 dark:bg-slate-950/40">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t.noteTitle}
              </p>
              <ul className="mt-3 space-y-2">
                {t.notes.map((note) => (
                  <li key={note} className="flex gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <span className="mt-0.5 text-amber-500" aria-hidden>
                      •
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="https://www.cgiistanbul.gov.in/page/tourist-visa/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${homeBtnOutlineClass} w-full justify-center sm:w-auto`}
              >
                {t.checklist} →
              </a>
              <Link href="/blog" className={`${homeBtnOutlineClass} w-full justify-center sm:w-auto`}>
                Blog rehberleri →
              </Link>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{t.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
