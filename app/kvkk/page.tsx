import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { getSiteUrl } from "@/lib/site";
import { contactEmail, siteBrand, siteOgImage } from "@/lib/seo";

const kvkkTitle = "KVKK Aydınlatma Metni";

const kvkkDescription =
  "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerin işlenmesine ilişkin aydınlatma metni.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/kvkk", base);

  return {
    title: kvkkTitle,
    description: kvkkDescription,
    alternates: {
      canonical: url.toString(),
    },
    openGraph: {
      type: "article",
      locale: "tr_TR",
      url,
      siteName: siteBrand,
      title: kvkkTitle,
      description: kvkkDescription,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: kvkkTitle,
      description: kvkkDescription,
      images: [siteOgImage.url],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h3 id={id} className="mt-8 scroll-mt-24 text-base font-semibold text-navy-900 first:mt-0 dark:text-slate-50">
      {children}
    </h3>
  );
}

function Body({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{children}</p>;
}

export default function KvkkPage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">
          Kişisel verilerin işlenmesine ilişkin aydınlatma metni
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca, {siteBrand} tarafından yürütülen
          veri işleme faaliyetleri hakkında sizleri bilgilendiriyoruz.
        </p>

        <article lang="tr" className="mt-10 border-t border-slate-200 pt-10 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">Türkçe</h2>

          <SectionTitle>1. Veri sorumlusu</SectionTitle>
          <Body>
            Veri sorumlusu: <strong className="font-semibold text-navy-900 dark:text-slate-100">{siteBrand}</strong>.
            İletişim:{" "}
            <a className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-600 dark:text-sky-400" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            .
          </Body>

          <SectionTitle>2. Toplanan veriler</SectionTitle>
          <Body>
            İletişim kanallarımız aracılığıyla tarafımıza ilettiğiniz ad ve soyad, e-posta adresi ile mesajınızın metin
            içeriği işlenmektedir.
          </Body>

          <SectionTitle>3. İşleme amacı</SectionTitle>
          <Body>
            Kişisel verileriniz yalnızca talep ettiğiniz danışmanlık hizmetinin sunulması, sorularınızın yanıtlanması ve
            ön değerlendirme sürecinin yürütülmesi amacıyla işlenir.
          </Body>

          <SectionTitle>4. Hukuki dayanak</SectionTitle>
          <Body>
            KVKK madde 5/2-(c): &quot;Sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması kaydıyla,
            sözleşmenin taraflarına ait kişisel verilerin işlenmesinin gerekli olması.&quot;
          </Body>

          <SectionTitle>5. Üçüncü taraflarla paylaşım</SectionTitle>
          <Body>Toplanan kişisel veriler üçüncü kişi veya kuruluşlarla paylaşılmaz.</Body>

          <SectionTitle>6. Saklama süresi</SectionTitle>
          <Body>
            Kişisel verileriniz, hizmet tamamlandıktan hemen sonra sistemlerimizden kalıcı olarak silinir. Herhangi bir
            veri tabanında saklanmaz.
          </Body>

          <SectionTitle>7. Haklarınız</SectionTitle>
          <Body>
            KVKK madde 11 kapsamında veri sorumlusuna başvurarak kişisel verilerinizin işlenip işlenmediğini öğrenme,
            işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını
            öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse
            düzeltilmesini isteme, KVKK&apos;da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,
            aktarılan üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemler ile analiz edilmesi suretiyle
            aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işlenmesi sebebiyle zararın
            giderilmesini talep etme haklarına sahipsiniz. Başvurularınız için:{" "}
            <a className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-600 dark:text-sky-400" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            .
          </Body>

          <SectionTitle id="cerezler">8. Çerezler ve yerel depolama</SectionTitle>
          <Body>
            Web sitemizde ziyaretinizi sürdürebilmeniz için aşağıdaki zorunlu teknolojiler kullanılır; bunlar tarayıcınızda
            çerez veya yerel depolama (localStorage / sessionStorage) olarak saklanabilir:
          </Body>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <li>Dil tercihi</li>
            <li>Açık / koyu tema ve büyük yazı seçimi</li>
            <li>Çerez tercihinizin kaydı</li>
            <li>Başvuru formlarında taslak verileriniz (yalnızca cihazınızda)</li>
            <li>Ana sayfa tanıtım turunun tamamlanma bilgisi</li>
            <li>WhatsApp kısayol düğmesinin gizlenme tercihi (oturum süresince)</li>
          </ul>
          <Body>
            Şu an <strong className="font-semibold">istatistik, reklam veya profil çıkarma amaçlı üçüncü taraf çerezleri</strong>{" "}
            kullanılmamaktadır. İleride eklenecek analitik araçlar yalnızca açık rızanız ile devreye alınacaktır. Tercihinizi
            sitedeki çerez bildirimi üzerinden yönetebilirsiniz.
          </Body>
        </article>

        <article lang="en" className="mt-12 border-t border-slate-200 pt-12 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">English</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Informal translation for your convenience. The Turkish text above reflects the notice under Turkish Law No.
            6698 (KVKK).
          </p>

          <SectionTitle>1. Data controller</SectionTitle>
          <Body>
            Data controller: <strong className="font-semibold text-navy-900 dark:text-slate-100">{siteBrand}</strong>.
            Contact:{" "}
            <a className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-600 dark:text-sky-400" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            .
          </Body>

          <SectionTitle>2. Personal data collected</SectionTitle>
          <Body>Full name, email address, and the text of the message you send through our contact channels.</Body>

          <SectionTitle>3. Purpose of processing</SectionTitle>
          <Body>
            Your personal data are processed solely to provide the consultancy you request, answer your questions, and
            carry out preliminary assessment.
          </Body>

          <SectionTitle>4. Legal basis</SectionTitle>
          <Body>
            Turkish DPA Law No. 6698, Article 5(2)(c): processing is necessary for the establishment or performance of a
            contract, provided the processing concerns data of the parties to the contract.
          </Body>

          <SectionTitle>5. Sharing with third parties</SectionTitle>
          <Body>Personal data collected are not shared with third parties.</Body>

          <SectionTitle>6. Retention period</SectionTitle>
          <Body>
            After the service is completed, your personal data are permanently erased from our systems and are not kept
            in any database.
          </Body>

          <SectionTitle>7. Your rights</SectionTitle>
          <Body>
            Under Article 11 of Law No. 6698 you may request information on processing, rectification or erasure where
            data are incomplete or inaccurate, restriction or objection where applicable, and communication of
            rectification/erasure to recipients, as well as remedies for unlawful processing. To exercise these rights,
            contact:{" "}
            <a className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-600 dark:text-sky-400" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            .
          </Body>
        </article>

        <article lang="ru" className="mt-12 border-t border-slate-200 pb-8 pt-12 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">Русский</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Неофициальный перевод для удобства. Юридически значимым является турецкий текст (Закон № 6698).
          </p>

          <SectionTitle>1. Оператор персональных данных</SectionTitle>
          <Body>
            Оператор: <strong className="font-semibold text-navy-900 dark:text-slate-100">{siteBrand}</strong>. Связь:{" "}
            <a className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-600 dark:text-sky-400" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            .
          </Body>

          <SectionTitle>2. Собираемые данные</SectionTitle>
          <Body>Фамилия и имя, адрес электронной почты и текст сообщения, направленного через наши каналы связи.</Body>

          <SectionTitle>3. Цель обработки</SectionTitle>
          <Body>
            Персональные данные обрабатываются исключительно для оказания запрошенной вами консультационной услуги,
            ответа на обращения и предварительной оценки.
          </Body>

          <SectionTitle>4. Правовое основание</SectionTitle>
          <Body>
            Закон Турции № 6698, ст. 5 п. 2(c): обработка необходима для заключения или исполнения договора, если данные
            относятся к сторонам договора.
          </Body>

          <SectionTitle>5. Передача третьим лицам</SectionTitle>
          <Body>Собранные персональные данные третьим лицам не передаются.</Body>

          <SectionTitle>6. Срок хранения</SectionTitle>
          <Body>
            После оказания услуги персональные данные безвозвратно удаляются из наших систем и не хранятся в базе
            данных.
          </Body>

          <SectionTitle>7. Ваши права</SectionTitle>
          <Body>
            В соответствии со ст. 11 Закона № 6698 вы вправе запрашивать информацию об обработке, требовать
            исправления или удаления при неточности или неполноте, ограничивать обработку или возражать против неё, а
            также требовать уведомления получателей об исправлении/удалении и возмещения убытков при незаконной
            обработке. Обращения:{" "}
            <a className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-600 dark:text-sky-400" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            .
          </Body>
        </article>

        <p className="mt-10 border-t border-slate-200 pt-8 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-500">
          Mevzuattaki değişikliklere bağlı olarak bu metin güncellenebilir. Uyuşmazlıklarda yürürlükteki mevzuat hükümleri
          geçerlidir.
        </p>
      </div>
    </SiteLayout>
  );
}
