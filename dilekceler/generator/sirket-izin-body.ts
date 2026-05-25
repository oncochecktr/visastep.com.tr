import { formatDateDots, formatLetterDate } from "./format-date";
import type { Amac, GeneratorFormValues, LetterLang } from "./types";
import type { SirketMasrafKarsilayan } from "./types";

function ph(v: string, fbTr: string, fbEn: string, lang: "tr" | "en"): string {
  return v?.trim() || (lang === "tr" ? fbTr : fbEn);
}

const AMAC_PHRASE_TR: Record<Amac, string> = {
  turistik: "turistik amaçlı",
  ticari: "ticari amaçlı",
  aile: "aile ziyareti amaçlı",
  kulturel: "kültürel amaçlı",
  ogrenci: "öğrenim amaçlı",
};

const AMAC_PHRASE_EN: Record<Amac, string> = {
  turistik: "for tourism purposes",
  ticari: "for business purposes",
  aile: "for a family visit",
  kulturel: "for cultural purposes",
  ogrenci: "for educational purposes",
};

function sirketMasrafPhrase(v: GeneratorFormValues, lang: "tr" | "en"): string {
  const calisan = ph(v.adSoyad, "[Çalışan adı]", "[Employee name]", lang);
  const sirket = ph(v.sirketAdi, "[Şirket]", "[Company]", lang);
  const davet = ph(v.davetKurum, "[Davet eden kurum]", "[Inviting organisation]", lang);
  const yakin = ph(v.yakinAdi, "[Davet eden akraba]", "[Inviting relative]", lang);
  const key = v.sirketMasrafKarsilayan as SirketMasrafKarsilayan;

  const tr: Record<SirketMasrafKarsilayan, string> = {
    kenisi: `seyahat esnasında oluşabilecek tüm konaklama ve yol masrafları çalışanımız ${calisan} tarafından karşılanmakta olup`,
    sirketimiz: "seyahat esnasında oluşabilecek tüm konaklama ve yol masrafları şirketimiz tarafından karşılanmakta olup",
    davetSirket: `seyahat esnasında oluşabilecek tüm konaklama ve yol masrafları davet eden ${davet} tarafından karşılanmakta olup`,
    davetAkraba: `seyahat esnasında oluşabilecek tüm konaklama ve yol masrafları davet eden akrabası ${yakin} tarafından karşılanmakta olup`,
  };
  const en: Record<SirketMasrafKarsilayan, string> = {
    kenisi: `all travel and accommodation expenses during the trip will be covered by our employee ${calisan}, and`,
    sirketimiz: "all travel and accommodation expenses during the trip will be covered by our company, and",
    davetSirket: `all travel and accommodation expenses will be covered by the inviting organisation ${davet}, and`,
    davetAkraba: `all travel and accommodation expenses will be covered by the inviting relative ${yakin}, and`,
  };
  return (lang === "tr" ? tr : en)[key];
}

export function buildSirketIzinDocument(
  v: GeneratorFormValues,
  amac: Amac,
  lang: LetterLang,
): {
  letterhead: { company: string; info: string };
  toLines: string[];
  date: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signerName: string;
  signerPosition: string;
} {
  const L: "tr" | "en" = lang === "tr" ? "tr" : "en";
  const calisan = ph(v.adSoyad, "[Çalışan adı soyadı]", "[Employee full name]", L);
  const pozisyon = ph(v.pozisyon, "[görev]", "[position]", L);
  const sirket = ph(v.sirketAdi, "[Şirket Adı]", "[Company Name]", L);
  const baslangic = formatDateDots(v.calismaBaslangic, lang);
  const tarihAr =
    L === "tr"
      ? (() => {
          const bas = formatDateDots(v.seyahatBaslangic, "tr");
          const bit = formatDateDots(v.seyahatBitis, "tr");
          return bas && bit && bas !== "[tarih]" && bit !== "[tarih]"
            ? `${bas} – ${bit} tarihleri arasında`
            : "[seyahat tarihleri] arasında";
        })()
      : (() => {
          const bas = formatDateDots(v.seyahatBaslangic, "en");
          const bit = formatDateDots(v.seyahatBitis, "en");
          return bas && bit && bas !== "[date]" && bit !== "[date]"
            ? `from ${bas} to ${bit}`
            : "[travel dates]";
        })();
  const amacPhrase = L === "tr" ? AMAC_PHRASE_TR[amac] : AMAC_PHRASE_EN[amac];
  const masraf = sirketMasrafPhrase(v, L);
  const maasEk =
    v.maasBelirt === "evet" && v.maasTutar?.trim()
      ? L === "tr"
        ? ` Aylık net ücreti ${v.maasTutar.trim()} olup,`
        : ` with a monthly net salary of ${v.maasTutar.trim()},`
      : "";

  const p1 =
    L === "tr"
      ? `Şirketimiz bünyesinde ${pozisyon} olarak ${baslangic} tarihinden bu yana görev yapan sayın ${calisan}${maasEk} ülkenize ${tarihAr} ${amacPhrase} seyahat gerçekleştirecektir.`
      : `Our employee, ${calisan}, has been working at ${sirket} as ${pozisyon} since ${baslangic}${maasEk} and will travel to your country ${tarihAr} ${amacPhrase}.`;

  const p2 =
    L === "tr"
      ? `${masraf.charAt(0).toUpperCase() + masraf.slice(1)} vize süresi dolmadan ülkenizi terk edeceğini garanti ederiz.`
      : `${masraf.charAt(0).toUpperCase() + masraf.slice(1)} we guarantee that they will leave your country before their visa expires.`;

  const yetkili = ph(v.yetkiliAdi, "[Yetkili adı]", "[Authorised signatory]", L);
  const yetkiliPoz = ph(v.yetkiliPozisyon, "[Pozisyon]", "[Title]", L);

  return {
    letterhead: {
      company: sirket,
      info: `${ph(v.sirketAdres, "[Adres]", "[Address]", L)} | ${ph(v.sirketTel, "[Tel]", "[Phone]", L)}`,
    },
    toLines: [], // filled by build-document
    date: formatLetterDate(v.mektupTarihi, lang),
    salutation: L === "tr" ? "Sayın Vize Görevlisi," : "Dear Visa Officer,",
    paragraphs: [p1, p2],
    closing: L === "tr" ? "Saygılarımızla," : "Respectfully,",
    signerName: yetkili,
    signerPosition: yetkiliPoz,
  };
}
