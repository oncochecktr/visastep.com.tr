"use client";

import type { HomeCopy, Locale } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import { UsAppointmentBoard } from "@/app/components/us/UsAppointmentBoard";
import { homeBtnPrimaryClass, homeBtnWhatsAppClass } from "./home-styles";
import { IconCalendar, IconCheck, IconClipboard, IconFile, IconForm, IconMic } from "./HomeIcons";

type Copy = HomeCopy["landingDs160"];

const text = {
  tr: {
    eyebrow: "ABD odaklı destek",
    title: "ABD vizesi, DS-160 ve randevu hazırlığı",
    lead:
      "Form, belge ve mülakat bilgilerinizi tek akışta düzenleyelim; başvuruya daha net, daha tutarlı ve daha hazır girin.",
    disclaimer:
      "VisaStep resmi kurum değildir; hazırlık, kontrol ve yönlendirme desteği sunar. Başvuru kararı ilgili konsolosluğa aittir.",
    formTitle: "Hızlı ön değerlendirme",
    formBody: "Vize türünüzü seçin, hangi aşamada olduğunuzu yazın; WhatsApp mesajınız hazır açılsın.",
    name: "Ad Soyad",
    phone: "Telefon",
    route: "Vize türü / randevu durumu",
    routePlaceholder: "Örn. B1/B2 - randevum var / erken tarih arıyorum",
    send: "WhatsApp'ta başlat",
    call: "Hemen görüş",
    page: "DS-160 sayfası",
    servicesTitle: "ABD için net hizmet başlıkları",
    servicesLead: "Ana hizmet odağı ABD; diğer VisaStep destekleri aşağıda ayrı bloklar halinde devam eder.",
    proof: ["2021'den beri operasyon deneyimi", "DS-160 kontrol listesi", "Randevu öncesi belge kontrolü", "Sonuç garantisi verilmez"],
    cards: [
      ["DS-160 form hazırlığı", "Yanlış, eksik veya çelişkili alanları randevu öncesi birlikte kontrol ederiz."],
      ["Randevu öncesi kontrol", "Profil, belge, seyahat planı ve mülakat notlarını aynı çizgide toparlarız."],
      ["B1/B2, F1, J1 yönlendirme", "Turistik, öğrenci ve değişim başvurularında rota ve belge dilini netleştiririz."],
      ["Mülakat tutarlılığı", "Formda yazılan bilgi ile mülakatta anlatılacak hikayenin çelişmemesine odaklanırız."],
      ["Resmi takvimde randevu takibi", "Geç gününüz varsa daha erken tarih, sizin hesabınızla resmi siteden bakılır. Otomatik yer kapma ve tarih garantisi yoktur."],
    ],
    select: ["B1/B2 - Turist/Ticari", "F1 - Öğrenci", "J1 - Değişim", "C1/D - Mürettebat", "Diğer / emin değilim"],
  },
  en: {
    eyebrow: "US-focused support",
    title: "US visa, DS-160 and pre-appointment preparation",
    lead:
      "Bring your form, documents and interview details into one clear flow before the appointment.",
    disclaimer:
      "VisaStep is not a government authority; we provide preparation, review and guidance support. The consulate makes the final decision.",
    formTitle: "Quick pre-check",
    formBody: "Choose your visa type and stage; your WhatsApp message opens ready.",
    name: "Full name",
    phone: "Phone",
    route: "Visa type / appointment status",
    routePlaceholder: "e.g. B1/B2 - booked / looking for earlier date",
    send: "Start on WhatsApp",
    call: "Talk now",
    page: "DS-160 page",
    servicesTitle: "Clear US service paths",
    servicesLead: "US support is the primary focus; other VisaStep services continue below as separate sections.",
    proof: ["Operations experience since 2021", "DS-160 checklist", "Pre-appointment document review", "No outcome guarantee"],
    cards: [
      ["DS-160 form preparation", "We review incomplete, incorrect or conflicting fields before the appointment."],
      ["Pre-appointment review", "We align profile, documents, travel plan and interview notes."],
      ["B1/B2, F1, J1 guidance", "We clarify route and document language for tourist, student and exchange cases."],
      ["Interview consistency", "We focus on keeping the form and interview story consistent."],
      ["Official calendar watch", "If your date is late, an earlier day is checked with you on the official site. No bots and no date guarantee."],
    ],
    select: ["B1/B2 - Tourist/Business", "F1 - Student", "J1 - Exchange", "C1/D - Crew", "Other / not sure"],
  },
  ru: {
    eyebrow: "Поддержка по США",
    title: "Виза США, DS-160 и подготовка перед записью",
    lead:
      "Соберём анкету, документы и данные для собеседования в один понятный процесс до записи.",
    disclaimer:
      "VisaStep не является госорганом; мы помогаем с подготовкой, проверкой и ориентирами. Решение принимает консульство.",
    formTitle: "Быстрая оценка",
    formBody: "Выберите тип визы и этап; сообщение в WhatsApp откроется готовым.",
    name: "Имя и фамилия",
    phone: "Телефон",
    route: "Тип визы / статус записи",
    routePlaceholder: "Напр. B1/B2 - запись есть / ищу раннюю дату",
    send: "Начать в WhatsApp",
    call: "Связаться",
    page: "Страница DS-160",
    servicesTitle: "Понятные услуги по США",
    servicesLead: "Фокус на США; другие услуги VisaStep ниже идут отдельными блоками.",
    proof: ["Опыт с 2021 года", "Чек-лист DS-160", "Проверка документов перед записью", "Без гарантии результата"],
    cards: [
      ["Подготовка DS-160", "Проверяем неполные, неверные или противоречивые поля до записи."],
      ["Проверка перед записью", "Сверяем профиль, документы, план поездки и заметки к интервью."],
      ["B1/B2, F1, J1", "Уточняем маршрут и документы для туризма, учёбы и обмена."],
      ["Согласованность интервью", "Следим, чтобы анкета и рассказ на интервью не противоречили друг другу."],
      ["Следим за официальным календарём", "Если дата поздняя, более ранний день смотрим вместе с вами на официальном сайте. Без ботов и без гарантии даты."],
    ],
    select: ["B1/B2 - Туризм/бизнес", "F1 - Студент", "J1 - Обмен", "C1/D - Экипаж", "Другое / не уверен(а)"],
  },
} satisfies Record<Locale, {
  eyebrow: string;
  title: string;
  lead: string;
  disclaimer: string;
  formTitle: string;
  formBody: string;
  name: string;
  phone: string;
  route: string;
  routePlaceholder: string;
  send: string;
  call: string;
  page: string;
  servicesTitle: string;
  servicesLead: string;
  proof: string[];
  cards: [string, string][];
  select: string[];
}>;

const serviceIcons = [IconForm, IconCalendar, IconClipboard, IconMic] as const;

function buildMessage(copy: Copy, values: FormData) {
  const route = String(values.get("route") ?? "").trim();
  const name = String(values.get("name") ?? "").trim();
  const phone = String(values.get("phone") ?? "").trim();
  return [copy.message, name ? `Ad Soyad: ${name}` : "", phone ? `Telefon: ${phone}` : "", route ? `Vize/Randevu: ${route}` : ""]
    .filter(Boolean)
    .join("\n");
}

export function UsDs160PrioritySection({ copy, locale }: { copy: Copy; locale: Locale }) {
  const t = text[locale];

  return (
    <section
      className="relative overflow-hidden border-b border-sky-200/80 bg-navy-950 bg-cover bg-center text-white dark:border-slate-800"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(2, 6, 23, 0.9) 0%, rgba(7, 17, 31, 0.78) 46%, rgba(2, 6, 23, 0.68) 100%), linear-gradient(180deg, rgba(2, 6, 23, 0.5) 0%, rgba(2, 6, 23, 0.78) 100%), url('/images/us-visa-hero.jpg')",
      }}
      aria-labelledby="us-ds160-priority-title"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500/70 via-white to-sky-600/75"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.54fr)] lg:items-stretch">
          <div className="rounded-2xl border border-white/15 bg-navy-950/62 p-5 shadow-2xl shadow-slate-950/25 backdrop-blur-sm sm:p-7">
            <p className="inline-flex rounded-full border border-sky-300/35 bg-sky-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-sky-100">
              {t.eyebrow}
            </p>
            <h1
              id="us-ds160-priority-title"
              className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-[2.15rem]"
            >
              {t.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
              {t.lead}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.proof.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm font-medium text-slate-100"
                >
                  <IconCheck className="text-emerald-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200">
              Resmi kurum değiliz. Kararı konsolosluk verir.
            </p>
            <div className="mt-6">
              <a href="tel:+905335677303" className={homeBtnWhatsAppClass}>
                {t.call}
              </a>
            </div>
          </div>

          <form
            className="rounded-2xl border border-white/70 bg-white/96 p-5 text-slate-900 shadow-2xl shadow-slate-950/25 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-950/96 dark:text-slate-100 sm:p-6"
            onSubmit={(event) => {
              event.preventDefault();
              const message = buildMessage(copy, new FormData(event.currentTarget));
              window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-red-600">{t.formTitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.formBody}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                {t.name}
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="mt-1.5 min-h-[2.75rem] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                {t.phone}
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="mt-1.5 min-h-[2.75rem] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
            </div>
            <label className="mt-3 block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
              {t.route}
              <input
                name="route"
                type="text"
                list="us-visa-routes"
                placeholder={t.routePlaceholder}
                className="mt-1.5 min-h-[2.75rem] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <datalist id="us-visa-routes">
                {t.select.map((item) => (
                  <option key={item} value={item} />
                ))}
              </datalist>
            </label>
            <button type="submit" className={`${homeBtnPrimaryClass} mt-5 w-full`}>
              {t.send} →
            </button>
          </form>
        </div>

        <div className="mt-8">
          <UsAppointmentBoard compact onDark />
        </div>

        <div className="mt-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-200">
                {copy.title}
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                {t.servicesTitle}
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-slate-200">{t.servicesLead}</p>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.cards.map(([title, body], index) => {
              const Icon = serviceIcons[index] ?? IconFile;
              return (
                <article
                  key={title}
                  className="group min-h-[12rem] rounded-xl border border-white/18 bg-white/92 p-5 text-slate-900 shadow-lg shadow-slate-950/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:bg-white hover:shadow-xl hover:shadow-slate-950/15 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-100 dark:hover:border-sky-700"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-50 text-sky-700 transition group-hover:bg-navy-900 group-hover:text-white dark:bg-sky-950/35 dark:text-sky-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="mt-4 text-base font-semibold leading-snug text-navy-900 dark:text-slate-50">
                    {title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
