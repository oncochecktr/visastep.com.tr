"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { CommonMistakes } from "@/app/components/home/CommonMistakes";
import { DocumentChecklist } from "@/app/components/home/DocumentChecklist";
import { IconCalendar, IconCheck, IconClipboard, IconForm, IconMic, IconShield } from "@/app/components/home/HomeIcons";
import { ProcessFlow } from "@/app/components/home/ProcessFlow";
import { Ds160BlogLinks } from "@/app/components/landing/Ds160BlogLinks";
import type { BlogPost } from "@/lib/blog";
import { SiteChrome } from "@/app/components/site/SiteChrome";
import { homeCopy, type Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import { whatsappHref } from "@/lib/whatsapp";

const searchTopics = [
  {
    title: "DS-160 formu doldurma",
    body: "DS-160 nasıl doldurulur, application ID nerede bulunur, confirmation page ve barcode neden önemlidir gibi temel adımları başvuru akışında sadeleştiriyoruz.",
  },
  {
    title: "ABD vize randevu hazırlığı",
    body: "ABD vize randevu alma, Ankara veya İstanbul randevu hazırlığı, randevu tarihi değiştirme ve sistem bilgilerini form verileriyle uyumlu tutmaya odaklanıyoruz.",
  },
  {
    title: "Hata ve güncelleme kontrolü",
    body: "DS-160 hatası, DS-160 numarası yanlış girilmesi, retrieve application, fotoğraf boyutu ve formu yeniden doldurma gibi riskli noktaları kontrol listesine alıyoruz.",
  },
  {
    title: "Vize türüne göre tutarlılık",
    body: "B1/B2 turist vizesi, öğrenci vizesi ve iş vizesi ABD randevu süreçlerinde DS-160 cevaplarının belge ve mülakat bilgileriyle aynı çizgide kalmasına yardım ediyoruz.",
  },
];

const ds160Faq = [
  {
    question: "DS-160 formu doldurduktan sonra randevu alınır mı?",
    answer:
      "Genellikle DS-160 confirmation number ve onay sayfası randevu sürecinde kullanılır. Bu yüzden formdaki pasaport, seyahat amacı ve iletişim bilgileri randevu hesabıyla tutarlı olmalıdır.",
  },
  {
    question: "DS-160 numarası yanlışsa ne olur?",
    answer:
      "Randevu hesabındaki DS-160 numarası ile gerçek confirmation page bilgisi uyuşmuyorsa sorun yaşanabilir. Duruma göre randevu hesabı, yeni DS-160 veya güncelleme adımı birlikte kontrol edilmelidir.",
  },
  {
    question: "VisaStep resmi ABD vize sitesi mi?",
    answer:
      "Hayır. VisaStep resmi kurum değildir; DS-160 hazırlık, kontrol ve randevu öncesi düzen desteği sunar. Başvuru kararı ilgili konsolosluk görevlisine aittir.",
  },
];

const serviceCards = [
  {
    title: "DS-160 form hazırlığı",
    body: "Kişisel bilgiler, seyahat amacı, iş/eğitim geçmişi ve güvenlik soruları aynı mantıkla hazırlanır.",
    icon: IconForm,
  },
  {
    title: "Randevu öncesi kontrol",
    body: "CEAC onay sayfası, randevu hesabı ve belge notları birlikte kontrol edilir.",
    icon: IconCalendar,
  },
  {
    title: "Belge ve mülakat uyumu",
    body: "Formdaki cevaplar, seyahat planı ve mülakatta anlatılacak bilgiler çelişmeyecek şekilde toparlanır.",
    icon: IconMic,
  },
];

const useCases = [
  "B1/B2 turist veya ticari başvuru",
  "F1 öğrenci ve SEVIS bilgileri",
  "J1 değişim programı",
  "Randevu aldıktan sonra DS-160 kontrolü",
  "Yanlış DS-160 numarası / yeni confirmation",
  "Mülakat öncesi son tutarlılık kontrolü",
];

function buildDs160LeadMessage(base: string, values: FormData) {
  const name = String(values.get("name") ?? "").trim();
  const phone = String(values.get("phone") ?? "").trim();
  const route = String(values.get("route") ?? "").trim();
  const stage = String(values.get("stage") ?? "").trim();

  return [
    base,
    name ? `Ad Soyad: ${name}` : "",
    phone ? `Telefon: ${phone}` : "",
    route ? `Vize türü: ${route}` : "",
    stage ? `Aşama: ${stage}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function Ds160LandingPage({ guidePosts = [] }: { guidePosts?: BlogPost[] }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => homeCopy[locale], [locale]);
  const waHref = whatsappHref(t.landingDs160.message);

  return (
    <SiteChrome>
      <section
        className="relative overflow-hidden border-b border-sky-200/80 bg-navy-950 bg-cover bg-center text-white dark:border-slate-800"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(2, 6, 23, 0.92) 0%, rgba(7, 17, 31, 0.82) 46%, rgba(2, 6, 23, 0.7) 100%), linear-gradient(180deg, rgba(2, 6, 23, 0.42) 0%, rgba(2, 6, 23, 0.82) 100%), url('/images/us-visa-hero.jpg')",
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-7 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.52fr)] lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex rounded-full border border-sky-300/35 bg-sky-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-sky-100">
              ABD DS-160 destek merkezi
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              ABD DS-160 formu, randevu ve mülakat öncesi hazırlık
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Formu sadece doldurmak değil; randevu hesabı, belge akışı ve mülakat anlatımıyla aynı çizgide tutmak için çalışıyoruz.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {["DS-160 alan kontrolü", "Confirmation page ve randevu uyumu", "B1/B2, F1, J1 yönlendirme", "Sonuç garantisi verilmez"].map((item) => (
                <div key={item} className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm font-medium text-slate-100">
                  <IconCheck className="text-emerald-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/basvuru/abd"
                className="touch-manipulation inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-navy-900 shadow-lg shadow-slate-950/20 transition hover:bg-sky-50"
              >
                {t.landingDs160.startForm} →
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-manipulation inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 transition hover:bg-[#20bd5a]"
              >
                {t.landingDs160.cta} →
              </a>
            </div>
          </div>

          <form
            className="rounded-2xl border border-white/70 bg-white/96 p-5 text-slate-900 shadow-2xl shadow-slate-950/25 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-950/96 dark:text-slate-100 sm:p-6"
            onSubmit={(event) => {
              event.preventDefault();
              const message = buildDs160LeadMessage(t.landingDs160.message, new FormData(event.currentTarget));
              window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-red-600">Hızlı DS-160 kontrol talebi</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Durumunuzu yazın; WhatsApp mesajı hazır açılsın.
            </p>
            <label className="mt-5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Ad Soyad
              <input name="name" type="text" autoComplete="name" className="mt-1.5 min-h-[2.75rem] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
            <label className="mt-3 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Telefon
              <input name="phone" type="tel" autoComplete="tel" className="mt-1.5 min-h-[2.75rem] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
            <label className="mt-3 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Vize türü
              <select name="route" className="mt-1.5 min-h-[2.75rem] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <option>B1/B2 turist veya ticari</option>
                <option>F1 öğrenci</option>
                <option>J1 değişim</option>
                <option>C1/D mürettebat</option>
                <option>Emin değilim</option>
              </select>
            </label>
            <label className="mt-3 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Şu an hangi aşamadasınız?
              <input name="stage" type="text" placeholder="Örn. formu doldurmadım / randevum var / mülakat yaklaştı" className="mt-1.5 min-h-[2.75rem] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            </label>
            <button type="submit" className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-navy-900/15 transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500">
              WhatsApp'ta başlat →
            </button>
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              <IconShield className="mt-0.5 h-4 w-4 text-emerald-600" />
              <span>VisaStep resmi kurum değildir; hazırlık ve kontrol desteği sunar.</span>
            </p>
          </form>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 lg:grid-cols-3">
            {serviceCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/[0.04] dark:border-slate-800 dark:bg-slate-900/55">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-950/35 dark:text-sky-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-lg font-semibold text-navy-900 dark:text-slate-50">{card.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{card.body}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-sky-200/80 bg-sky-50/70 p-5 dark:border-sky-900/40 dark:bg-sky-950/20">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy-900 dark:text-slate-50">
              <IconClipboard className="h-5 w-5 text-sky-700 dark:text-sky-300" />
              Bu sayfa hangi durumlar için?
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {useCases.map((item) => (
                <p key={item} className="rounded-lg border border-white/80 bg-white/78 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/35 dark:text-slate-300">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProcessFlow copy={t.processFlow} />
      <section className="border-y border-sky-100 bg-[linear-gradient(135deg,#ffffff_0%,#f4f9ff_54%,#fff7f7_100%)] py-14 dark:border-slate-800 dark:bg-[linear-gradient(135deg,#020617_0%,#07111f_58%,#160b10_100%)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
              Türkiye odaklı DS-160 rehberi
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
              ABD vize randevu ve DS-160 aramalarında en kritik konular
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Google'da en çok aranan konuları tek sayfada anlaşılır hale getiriyoruz: CEAC DS-160, confirmation
              number, ustraveldocs / usvisa-info randevu bilgileri, onay sayfası ve mülakat öncesi tutarlılık.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {searchTopics.map((topic) => (
              <article
                key={topic.title}
                className="rounded-lg border border-sky-200/80 bg-white/78 p-5 shadow-sm shadow-sky-950/[0.04] transition duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/35"
              >
                <h3 className="text-base font-semibold text-navy-900 dark:text-slate-50">{topic.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{topic.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-lg border border-slate-200 bg-white/75 p-5 dark:border-slate-800 dark:bg-slate-950/35">
            <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">DS-160 sık sorulan sorular</h2>
            <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
              {ds160Faq.map((item) => (
                <div key={item.question} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="text-sm font-semibold text-navy-900 dark:text-slate-100">{item.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <DocumentChecklist copy={t.checklist} />
      <CommonMistakes copy={t.commonMistakes} />
      <Ds160BlogLinks posts={guidePosts} />

      <section className="border-t border-slate-200 bg-navy-900 py-12 text-center text-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-lg px-4 sm:px-6">
          <p className="text-lg font-semibold">{t.landingDs160.lead}</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-manipulation mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#25D366] px-6 py-4 text-base font-semibold text-white transition hover:bg-[#20bd5a] sm:w-auto"
          >
            {t.landingDs160.cta}
          </a>
        </div>
      </section>
    </SiteChrome>
  );
}
