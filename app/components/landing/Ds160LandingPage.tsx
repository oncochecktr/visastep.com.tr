"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { CommonMistakes } from "@/app/components/home/CommonMistakes";
import { DocumentChecklist } from "@/app/components/home/DocumentChecklist";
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

export function Ds160LandingPage({ guidePosts = [] }: { guidePosts?: BlogPost[] }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => homeCopy[locale], [locale]);
  const waHref = whatsappHref(t.landingDs160.message);

  return (
    <SiteChrome>
      <section className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <div className="mx-auto max-w-2xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-wide text-sky-600 dark:text-sky-400">DS-160</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-50">
            {t.landingDs160.title}
          </h1>
          <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">{t.landingDs160.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/basvuru/abd"
              className="touch-manipulation inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-navy-900 px-6 py-4 text-base font-semibold text-white shadow-md transition hover:bg-navy-800 dark:bg-sky-600 sm:w-auto"
            >
              {t.landingDs160.startForm}
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-manipulation inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#25D366] px-6 py-4 text-base font-semibold text-white shadow-md transition hover:bg-[#20bd5a] sm:w-auto"
            >
              {t.landingDs160.cta}
            </a>
          </div>
          <p className="mt-4">
            <Link
              href="/"
              className="text-sm font-medium text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-navy-900 dark:text-slate-400 dark:hover:text-slate-200"
            >
              ← {t.landingDs160.backHome}
            </Link>
          </p>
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
