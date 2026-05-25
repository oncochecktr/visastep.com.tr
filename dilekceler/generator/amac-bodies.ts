import { buildIyiNiyetParagraphs, nationalityPhrase, occupationPhrase, travelRangePhrase } from "./letter-phrases";
import { formatDateDots } from "./format-date";
import type { Amac, GeneratorFormValues, LetterLang, MasrafKarsilayan } from "./types";

/** Yerel dillerde ticari/aile vb. için şimdilik İngilizce gövde (turistik tam çevrili). */
function bodyLang(lang: LetterLang): "tr" | "en" {
  return lang === "tr" ? "tr" : "en";
}

function ph(v: string, fallbackTr: string, fallbackEn: string, lang: "tr" | "en"): string {
  return v?.trim() || (lang === "tr" ? fallbackTr : fallbackEn);
}

export function buildLetterParagraphs(
  v: GeneratorFormValues,
  lang: LetterLang,
  amac: Amac,
): string[] {
  if (amac === "turistik") {
    return buildIyiNiyetParagraphs(v, lang);
  }
  const L = bodyLang(lang);
  const paragraphs =
    amac === "ticari"
      ? buildTicari(v, L)
      : amac === "aile"
        ? buildAile(v, L)
        : amac === "kulturel"
          ? buildKulturel(v, L)
          : buildOgrenci(v, L);

  if (v.ekNot?.trim()) paragraphs.push(v.ekNot.trim());
  return paragraphs;
}

function masrafPhrase(v: GeneratorFormValues, lang: "tr" | "en"): string {
  const sirket = ph(v.sirketAdi, "[Şirket]", "[Company]", lang);
  const davet = ph(v.davetKurum, "[Davet eden kurum]", "[Inviting organisation]", lang);
  const tr: Record<MasrafKarsilayan, string> = {
    sahsi:
      "Ticari amaçlı seyahatim esnasında yol ve konaklama masrafları şahsım tarafından karşılanacaktır.",
    sirketim: `Ticari amaçlı seyahatim esnasında yol ve konaklama masrafları bağlı olduğum ${sirket} tarafından karşılanacaktır.`,
    davetEden: `Ticari amaçlı seyahatim esnasında yol ve konaklama masrafları davet eden ${davet} tarafından karşılanacaktır.`,
  };
  const en: Record<MasrafKarsilayan, string> = {
    sahsi:
      "During my business trip, travel and accommodation expenses will be covered by myself.",
    sirketim: `During my business trip, travel and accommodation expenses will be covered by my employer, ${sirket}.`,
    davetEden: `During my business trip, travel and accommodation expenses will be covered by the inviting organisation, ${davet}.`,
  };
  return (lang === "tr" ? tr : en)[v.masrafKarsilayan];
}

function buildTicari(v: GeneratorFormValues, lang: "tr" | "en"): string[] {
  const tarihAr = travelRangePhrase(v, lang === "tr" ? "tr" : "en");
  const uyruk = nationalityPhrase(v, lang === "tr" ? "tr" : "en");
  const meslek = occupationPhrase(v, lang === "tr" ? "tr" : "en");
  const davet = ph(v.davetKurum, "[Davet eden kurum]", "[Inviting organisation]", lang);
  const konu = ph(v.toplantiKonusu, "[Görüşme / etkinlik konusu]", "[Meeting / event subject]", lang);
  const masraf = masrafPhrase(v, lang);

  if (lang === "tr") {
    return [
      `Ben ${uyruk} ve ${meslek}. ${tarihAr} ticari amaçla ülkenizi ziyaret etmek istiyorum.`,
      `Ziyaretim ${davet} ile planlanan iş görüşmesi ve etkinlikler kapsamındadır. Görüşme / etkinlik konusu: ${konu}.`,
      masraf,
      `Vize süresini aşmayacağımı ve izin verilen kalış sürem dolmadan önce ülkenizden ayrılacağımı burada garanti ve beyan ederim. Ticari seyahatlerimi sürdürebilmem adına tarafıma uzun süreli ve çok girişli bir vize vermenizi saygılarımla rica ederim. Ziyaret sonunda Türkiye'deki iş ve görevlerime döneceğimi taahhüt ederim.`,
      `Göstereceğiniz ilgi ve değerli vaktiniz için teşekkür ederim.`,
    ];
  }
  return [
    `I am ${uyruk} and ${meslek}. I wish to visit your country for business purposes ${tarihAr}.`,
    `My visit relates to business meetings and activities planned with ${davet}. Subject: ${konu}.`,
    masraf,
    `I hereby guarantee and declare that I will not exceed the permitted visa duration and that I will leave your country before my authorised stay expires. I respectfully request a long-term, multiple-entry visa to facilitate my ongoing business travel. I will return to my duties in Türkiye after each visit.`,
    `Thank you for your attention and valuable time.`,
  ];
}

function buildAile(v: GeneratorFormValues, lang: "tr" | "en"): string[] {
  const tarihAr = travelRangePhrase(v, lang === "tr" ? "tr" : "en");
  const uyruk = nationalityPhrase(v, lang === "tr" ? "tr" : "en");
  const meslek = occupationPhrase(v, lang === "tr" ? "tr" : "en");
  const yakin = ph(v.yakinAdi, "[Yakının adı soyadı]", "[Relative's full name]", lang);
  const yakinlik = ph(v.yakinlik, "akraba", "relative", lang);
  const adres = ph(v.yakinAdres, "[Yurt dışı adres]", "[Address abroad]", lang);

  if (lang === "tr") {
    return [
      `Ben ${uyruk} ve ${meslek}. Ülkenizde ikamet eden yakınımı ziyaret etmek amacıyla ${tarihAr} ülkenize seyahat etmek istiyorum.`,
      `Ziyaret edeceğim kişi: ${yakin} (${yakinlik}). Konaklama: ${adres}. Seyahat ve kişisel masraflarımı karşılayacağımı beyan ederim.`,
      `Vize süresi içinde yasalara uyacağımı, izin verilen kalış süresi dolmadan ülkenizden ayrılacağımı ve Türkiye'deki aile ve iş bağlarım nedeniyle dönüşümü gerçekleştireceğimi taahhüt ederim.`,
      `Göstereceğiniz ilgi ve değerli vaktiniz için teşekkür ederim.`,
    ];
  }
  return [
    `I am ${uyruk} and ${meslek}. I wish to travel to your country ${tarihAr} to visit my relative residing in your country.`,
    `Person to visit: ${yakin} (${yakinlik}). Accommodation: ${adres}. I will cover my travel and personal expenses.`,
    `I commit to complying with all laws during my stay, to leave before my authorised stay expires, and to return to Türkiye given my family and professional ties.`,
    `Thank you for your attention and valuable time.`,
  ];
}

function buildKulturel(v: GeneratorFormValues, lang: "tr" | "en"): string[] {
  const tarihAr = travelRangePhrase(v, lang === "tr" ? "tr" : "en");
  const uyruk = nationalityPhrase(v, lang === "tr" ? "tr" : "en");
  const meslek = occupationPhrase(v, lang === "tr" ? "tr" : "en");
  const etkinlik = ph(v.etkinlikAdi, "[Kültürel etkinlik / program]", "[Cultural event / programme]", lang);

  if (lang === "tr") {
    return [
      `Ben ${uyruk} ve ${meslek}. Ülkenize ${tarihAr} kültürel amaçlı ziyaret gerçekleştirmek istiyorum.`,
      `Ziyaret kapsamı: ${etkinlik}. Program; müzeler, tarihi alanlar ve kültürel etkinlikleri içermekte olup herhangi bir ücretli çalışma veya kazanç sağlayan faaliyet içermemektedir.`,
      `Konaklama ve ulaşım giderlerimi kendim karşılayacağımı; vize süresini aşmayacağımı ve süre dolmadan ülkenizden ayrılacağımı beyan ederim.`,
      `Göstereceğiniz ilgi ve değerli vaktiniz için teşekkür ederim.`,
    ];
  }
  return [
    `I am ${uyruk} and ${meslek}. I wish to visit your country ${tarihAr} for cultural purposes.`,
    `Purpose of visit: ${etkinlik}. The programme includes museums, historical sites and cultural events and does not involve paid work or income-generating activity.`,
    `I will cover all accommodation and transport costs. I declare that I will not exceed the permitted stay and will leave before expiry.`,
    `Thank you for your attention and valuable time.`,
  ];
}

function buildOgrenci(v: GeneratorFormValues, lang: "tr" | "en"): string[] {
  const tarihAr = travelRangePhrase(v, lang === "tr" ? "tr" : "en");
  const uyruk = nationalityPhrase(v, lang === "tr" ? "tr" : "en");
  const uni = ph(v.universiteAdi, "[Üniversite / okul]", "[University / school]", lang);
  const program = ph(v.programAdi, "[Program adı]", "[Programme name]", lang);
  const kabul = formatDateDots(v.kabulTarihi, lang === "tr" ? "tr" : "en");
  const baslangic = formatDateDots(v.programBaslangic, lang === "tr" ? "tr" : "en");

  if (lang === "tr") {
    return [
      `Ben ${uyruk}. ${uni} bünyesindeki ${program} programına kabul edilmiş bulunmaktayım ve ${tarihAr} ülkenizde eğitim amaçlı bulunmak istiyorum.`,
      `Kabul tarihi: ${kabul}. Program başlangıcı: ${baslangic}. Eğitim masraflarım burs, aile desteği ve/veya kişisel kaynaklarımla karşılanacaktır.`,
      `Program süresince öğrencilik yükümlülüklerimi eksiksiz yerine getireceğimi, kurallara uyacağımı ve program tamamlandığında ülkenizi terk ederek Türkiye'deki planlarıma döneceğimi taahhüt ederim.`,
      `Göstereceğiniz ilgi ve değerli vaktiniz için teşekkür ederim.`,
    ];
  }
  return [
    `I am ${uyruk}. I have been accepted to the programme ${program} at ${uni} and wish to stay in your country ${tarihAr} for educational purposes.`,
    `Acceptance date: ${kabul}. Programme start: ${baslangic}. My educational expenses will be covered by scholarship, family support and/or personal funds.`,
    `I commit to fulfilling my academic obligations, complying with regulations, and leaving your country upon completion of the programme to resume my plans in Türkiye.`,
    `Thank you for your attention and valuable time.`,
  ];
}
