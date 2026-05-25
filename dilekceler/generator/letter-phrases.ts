import type { GeneratorFormValues, LetterLang } from "./types";

export const LETTER_PHRASES: Record<
  LetterLang,
  {
    salutation: string;
    closing: string;
    dateMissing: string;
    travelMissing: string;
    fullNameMissing: string;
    companyMissing: string;
    positionMissing: string;
    nationalityMissing: string;
    passport: string;
    phone: string;
    email: string;
  }
> = {
  tr: {
    salutation: "Sayın Vize Görevlisi,",
    closing: "Saygılarımla,",
    dateMissing: "[tarih]",
    travelMissing: "[seyahat tarihleri] arasında",
    fullNameMissing: "[Ad Soyad]",
    companyMissing: "[Şirket Adı]",
    positionMissing: "[görev]",
    nationalityMissing: "[uyruk]",
    passport: "Pasaport No",
    phone: "Telefon",
    email: "E-posta",
  },
  en: {
    salutation: "Dear Visa Officer,",
    closing: "Respectfully yours,",
    dateMissing: "[date]",
    travelMissing: "[travel dates]",
    fullNameMissing: "[Full Name]",
    companyMissing: "[Company Name]",
    positionMissing: "[position]",
    nationalityMissing: "[nationality]",
    passport: "Passport No",
    phone: "Phone",
    email: "Email",
  },
  de: {
    salutation: "Sehr geehrte Damen und Herren,",
    closing: "Mit freundlichen Grüßen",
    dateMissing: "[Datum]",
    travelMissing: "zwischen [Reisedaten]",
    fullNameMissing: "[Name]",
    companyMissing: "[Firmenname]",
    positionMissing: "[Position]",
    nationalityMissing: "[Staatsangehörigkeit]",
    passport: "Pass-Nr.",
    phone: "Telefon",
    email: "E-Mail",
  },
  es: {
    salutation: "Estimado/a oficial de visados:",
    closing: "Atentamente,",
    dateMissing: "[fecha]",
    travelMissing: "entre [fechas de viaje]",
    fullNameMissing: "[Nombre completo]",
    companyMissing: "[Nombre de la empresa]",
    positionMissing: "[puesto]",
    nationalityMissing: "[nacionalidad]",
    passport: "N.º de pasaporte",
    phone: "Teléfono",
    email: "Correo electrónico",
  },
  it: {
    salutation: "Egregio/a Funzionario/a del Visto,",
    closing: "Cordiali saluti,",
    dateMissing: "[data]",
    travelMissing: "tra [date di viaggio]",
    fullNameMissing: "[Nome e cognome]",
    companyMissing: "[Nome azienda]",
    positionMissing: "[posizione]",
    nationalityMissing: "[nazionalità]",
    passport: "N. passaporto",
    phone: "Telefono",
    email: "E-mail",
  },
  fr: {
    salutation: "Madame, Monsieur,",
    closing: "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.",
    dateMissing: "[date]",
    travelMissing: "entre [dates de voyage]",
    fullNameMissing: "[Nom et prénom]",
    companyMissing: "[Nom de l'entreprise]",
    positionMissing: "[poste]",
    nationalityMissing: "[nationalité]",
    passport: "N° de passeport",
    phone: "Téléphone",
    email: "E-mail",
  },
  nl: {
    salutation: "Geachte heer/mevrouw,",
    closing: "Met vriendelijke groet,",
    dateMissing: "[datum]",
    travelMissing: "tussen [reisdata]",
    fullNameMissing: "[Volledige naam]",
    companyMissing: "[Bedrijfsnaam]",
    positionMissing: "[functie]",
    nationalityMissing: "[nationaliteit]",
    passport: "Paspoortnr.",
    phone: "Telefoon",
    email: "E-mail",
  },
  pt: {
    salutation: "Exmo.(a) Senhor(a) Oficial de Vistos,",
    closing: "Com os melhores cumprimentos,",
    dateMissing: "[data]",
    travelMissing: "entre [datas de viagem]",
    fullNameMissing: "[Nome completo]",
    companyMissing: "[Nome da empresa]",
    positionMissing: "[cargo]",
    nationalityMissing: "[nacionalidade]",
    passport: "N.º de passaporte",
    phone: "Telefone",
    email: "E-mail",
  },
};

export function nationalityPhrase(v: GeneratorFormValues, lang: LetterLang): string {
  const p = LETTER_PHRASES[lang];
  if (v.uyrukTipi === "tc") {
    const tc: Record<LetterLang, string> = {
      tr: "Türkiye Cumhuriyeti vatandaşıyım",
      en: "a citizen of the Republic of Türkiye",
      de: "Staatsbürger/in der Republik Türkei",
      es: "ciudadano/a de la República de Turquía",
      it: "cittadino/a della Repubblica di Turchia",
      fr: "citoyen/ne de la République de Turquie",
      nl: "burger van de Republiek Turkije",
      pt: "cidadão/ã da República da Turquia",
    };
    return tc[lang];
  }
  const uyruk = v.uyrukMetin?.trim() || p.nationalityMissing;
  const other: Record<LetterLang, string> = {
    tr: `${uyruk} vatandaşıyım`,
    en: `a citizen of ${uyruk}`,
    de: `Staatsbürger/in von ${uyruk}`,
    es: `ciudadano/a de ${uyruk}`,
    it: `cittadino/a di ${uyruk}`,
    fr: `citoyen/ne de ${uyruk}`,
    nl: `burger van ${uyruk}`,
    pt: `cidadão/ã de ${uyruk}`,
  };
  return other[lang];
}

export function occupationPhrase(v: GeneratorFormValues, lang: LetterLang): string {
  const p = LETTER_PHRASES[lang];
  if (v.meslek === "emekli") {
    const emekli: Record<LetterLang, string> = {
      tr: "emekliyim",
      en: "retired",
      de: "im Ruhestand",
      es: "jubilado/a",
      it: "pensionato/a",
      fr: "retraité(e)",
      nl: "met pensioen",
      pt: "reformado/a",
    };
    return emekli[lang];
  }
  if (v.meslek === "ogrenci") {
    const ogrenci: Record<LetterLang, string> = {
      tr: "öğrenciyim",
      en: "a student",
      de: "Student/in",
      es: "estudiante",
      it: "studente",
      fr: "étudiant(e)",
      nl: "student",
      pt: "estudante",
    };
    return ogrenci[lang];
  }
  if (v.meslek === "issiz") {
    const issiz: Record<LetterLang, string> = {
      tr: "halihazırda çalışmamaktayım",
      en: "currently unemployed",
      de: "derzeit nicht erwerbstätig",
      es: "actualmente en situación de desempleo",
      it: "attualmente disoccupato/a",
      fr: "actuellement sans emploi",
      nl: "momenteel werkloos",
      pt: "atualmente desempregado/a",
    };
    return issiz[lang];
  }
  if (v.meslek === "evHanimi") {
    const ev: Record<LetterLang, string> = {
      tr: "ev hanımıyım",
      en: "a homemaker",
      de: "Hausfrau/Hausmann",
      es: "dedicado/a al hogar",
      it: "casalinga/o",
      fr: "au foyer",
      nl: "huisouder",
      pt: "dedicado/a ao lar",
    };
    return ev[lang];
  }
  const sirket = v.sirketAdi?.trim() || p.companyMissing;
  const pozisyon = v.pozisyon?.trim() || (lang === "tr" ? "şirket sahibi" : "company owner");
  if (v.meslek === "sirketSahibi") {
    const sahip: Record<LetterLang, string> = {
      tr: `halihazırda ${sirket} şirketinin sahibiyim`,
      en: `the owner of ${sirket}`,
      de: `Inhaber/in von ${sirket}`,
      es: `propietario/a de ${sirket}`,
      it: `titolare di ${sirket}`,
      fr: `gérant(e) / propriétaire de ${sirket}`,
      nl: `eigenaar van ${sirket}`,
      pt: `proprietário/a da ${sirket}`,
    };
    return sahip[lang];
  }
  const pozisyonCalisan = v.pozisyon?.trim() || p.positionMissing;
  const calisan: Record<LetterLang, string> = {
    tr: `halihazırda ${sirket} şirketinde ${pozisyonCalisan} görevi yapmaktayım`,
    en: `currently employed at ${sirket} as ${pozisyonCalisan}`,
    de: `derzeit bei ${sirket} als ${pozisyonCalisan} tätig`,
    es: `actualmente empleado/a en ${sirket} como ${pozisyonCalisan}`,
    it: `attualmente impiegato/a presso ${sirket} come ${pozisyonCalisan}`,
    fr: `actuellement employé(e) chez ${sirket} en qualité de ${pozisyonCalisan}`,
    nl: `momenteel werkzaam bij ${sirket} als ${pozisyonCalisan}`,
    pt: `atualmente empregado/a na ${sirket} como ${pozisyonCalisan}`,
  };
  return calisan[lang];
}

export function travelRangePhrase(v: GeneratorFormValues, lang: LetterLang): string {
  const p = LETTER_PHRASES[lang];
  const bas = formatDateDots(v.seyahatBaslangic, lang);
  const bit = formatDateDots(v.seyahatBitis, lang);
  const hasRange =
    bas && bit && bas !== p.dateMissing && bit !== p.dateMissing;

  if (lang === "tr") {
    return hasRange ? `${bas} – ${bit} tarihleri arasında` : p.travelMissing;
  }
  if (lang === "en") {
    return hasRange ? `between ${bas} and ${bit}` : p.travelMissing;
  }
  if (lang === "de") {
    return hasRange ? `vom ${bas} bis ${bit}` : p.travelMissing;
  }
  if (lang === "es") {
    return hasRange ? `del ${bas} al ${bit}` : p.travelMissing;
  }
  if (lang === "it") {
    return hasRange ? `dal ${bas} al ${bit}` : p.travelMissing;
  }
  if (lang === "fr") {
    return hasRange ? `du ${bas} au ${bit}` : p.travelMissing;
  }
  if (lang === "nl") {
    return hasRange ? `van ${bas} tot ${bit}` : p.travelMissing;
  }
  return hasRange ? `de ${bas} a ${bit}` : p.travelMissing;
}

function formatDateDots(iso: string, lang: LetterLang): string {
  const missing = LETTER_PHRASES[lang].dateMissing;
  if (!iso) return missing;
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  const dd = String(parseInt(d, 10)).padStart(2, "0");
  const mm = String(parseInt(m, 10)).padStart(2, "0");
  return `${dd}.${mm}.${y}`;
}

export function buildIyiNiyetParagraphs(v: GeneratorFormValues, lang: LetterLang): string[] {
  const tarihAr = travelRangePhrase(v, lang);
  const uyruk = nationalityPhrase(v, lang);
  const meslek = occupationPhrase(v, lang);

  const p1: Record<LetterLang, string> = {
    tr: `Ben ${uyruk} ve ${meslek}. Ülkenize ${tarihAr} turistik amaçlı seyahat gerçekleştirmek istiyorum.`,
    en: `I am ${uyruk} and ${meslek}. I wish to travel to your country for tourism purposes ${tarihAr}.`,
    de: `Ich bin ${uyruk} und ${meslek}. Ich möchte ${tarihAr} aus touristischen Gründen in Ihr Land reisen.`,
    es: `Soy ${uyruk} y ${meslek}. Deseo viajar a su país con fines turísticos ${tarihAr}.`,
    it: `Sono ${uyruk} e ${meslek}. Desidero recarmi nel Suo paese per motivi turistici ${tarihAr}.`,
    fr: `Je suis ${uyruk} et ${meslek}. Je souhaite me rendre dans votre pays à des fins touristiques ${tarihAr}.`,
    nl: `Ik ben ${uyruk} en ${meslek}. Ik wil ${tarihAr} voor toeristische doeleinden naar uw land reizen.`,
    pt: `Sou ${uyruk} e ${meslek}. Pretendo viajar ao seu país para fins turísticos ${tarihAr}.`,
  };

  const p2: Record<LetterLang, string> = {
    tr: "Vize süresini aşmayacağımı ve izin verilen kalış sürem dolmadan önce ülkenizden ayrılacağımı burada garanti ve beyan ederim. Bu doğrultuda, seyahat planlarımı gerçekleştirebilmem adına tarafıma uzun süreli ve çok girişli bir vize vermenizi sizden rica ediyorum.",
    en: "I hereby guarantee and declare that I will not exceed the permitted visa duration and that I will leave your country before my authorised stay expires. In this regard, I respectfully request that you grant me a long-term, multiple-entry visa so that I may carry out my travel plans.",
    de: "Ich garantiere und erkläre hiermit, dass ich die zulässige Aufenthaltsdauer nicht überschreiten und Ihr Land vor Ablauf der genehmigten Aufenthaltsdauer verlassen werde. Ich bitte Sie daher höflich, mir ein langfristiges Mehrfachvisum zu erteilen, damit ich meine Reisepläne verwirklichen kann.",
    es: "Por la presente garantizo y declaro que no superaré la duración del visado permitida y que abandonaré su país antes de que expire la estancia autorizada. En este sentido, le ruego amablemente que me conceda un visado de larga duración y múltiple entrada para poder realizar mis planes de viaje.",
    it: "Con la presente garantisco e dichiaro che non supererò la durata del visto consentita e che lascerò il Suo paese prima della scadenza del soggiorno autorizzato. A tal fine, La prego cortesemente di concedermi un visto a lungo termine e plurimo per poter realizzare i miei piani di viaggio.",
    fr: "Je garantis et déclare par la présente que je ne dépasserai pas la durée du visa autorisée et que je quitterai votre pays avant l'expiration du séjour autorisé. En conséquence, je vous prie de bien vouloir m'accorder un visa de longue durée à entrées multiples afin de réaliser mes projets de voyage.",
    nl: "Ik verklaar en garandeer hierbij dat ik de toegestane visumduur niet zal overschrijden en uw land zal verlaten vóór het einde van het toegestane verblijf. Ik verzoek u daarom vriendelijk mij een langdurig visum met meerdere inreizen te verlenen, zodat ik mijn reisplannen kan uitvoeren.",
    pt: "Declaro e garanto que não excederei a duração do visto permitida e que deixarei o seu país antes do termo da estadia autorizada. Neste sentido, solicito respeitosamente a concessão de um visto de longa duração e múltiplas entradas para poder concretizar os meus planos de viagem.",
  };

  const p3: Record<LetterLang, string> = {
    tr: "Göstereceğiniz ilgi ve değerli vaktiniz için teşekkür ederim.",
    en: "Thank you for your attention and valuable time.",
    de: "Ich danke Ihnen für Ihre Aufmerksamkeit und Ihre wertvolle Zeit.",
    es: "Le agradezco su atención y su valioso tiempo.",
    it: "La ringrazio per l'attenzione e il tempo che vorrà dedicarmi.",
    fr: "Je vous remercie de l'attention que vous porterez à ma demande.",
    nl: "Ik dank u voor uw aandacht en waardevolle tijd.",
    pt: "Agradeço a sua atenção e o tempo dispensado.",
  };

  const paragraphs = [p1[lang], p2[lang], p3[lang]];
  if (v.ekNot?.trim()) {
    paragraphs.push(v.ekNot.trim());
  }
  return paragraphs;
}

export function buildContactLines(v: GeneratorFormValues, lang: LetterLang): string[] {
  const p = LETTER_PHRASES[lang];
  const lines: string[] = [];
  if (v.pasaportNo) lines.push(`${p.passport}: ${v.pasaportNo}`);
  if (v.telefon) lines.push(`${p.phone}: ${v.telefon}`);
  if (v.eposta) lines.push(`${p.email}: ${v.eposta}`);
  return lines;
}
