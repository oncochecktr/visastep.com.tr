import type {
  AssessmentEngineResult,
  AssessmentFormData,
  AssessmentSeverity,
  RetSebep,
} from "./form-types";
import { HEDEF_TXT, ISTIHDAM_TXT } from "./labels";

export function runAssessment(d: AssessmentFormData): AssessmentEngineResult {
  let score = 50;
  const guclu: string[] = [];
  const risk: string[] = [];
  const eksik: string[] = [];
  const todo: string[] = [];
  let retAnaliz: string | null = null;
  let retiKir: string[] = [];
  let senaryo = "";

  switch (d.istihdam) {
    case "calisan":
      score -= 20;
      guclu.push("Maaşlı çalışan — güçlü profil sinyali; işveren yazısıyla desteklenmeli");
      break;
    case "serbest":
      score -= 8;
      guclu.push("Serbest meslek — vergi levhası, faaliyet belgesi ve son 3 yıl beyanname şart");
      eksik.push("Vergi levhası + oda/birlik kaydı + son 6 ay banka ekstresi");
      break;
    case "emekli":
      score -= 10;
      guclu.push("Emekli — düzenli SGK geliri ve Türkiye bağı olarak güçlü referans");
      break;
    case "ogrenci":
      risk.push("Öğrenci profili — okul kaydı, burs belgesi ve sponsor taahhütnamesi kritik");
      break;
    case "issiz":
      score += 30;
      risk.push("İşsizlik — dönüş güvencesi kanıtlanması gereken en kritik faktör");
      eksik.push("Mali sponsor (noter onaylı taahhütname + sponsorun 6 ay banka ekstresi)");
      eksik.push("SGK tescil belgesi, son çalışma dönemi evrakları");
      break;
  }

  const bag = d.bag ?? [];
  if (bag.includes("mulk")) {
    score -= 15;
    guclu.push("Türkiye'de mülk sahibi — tapu fotokopisi dosyaya eklenmeli, güçlü dönüş kanıtı");
  }
  if (bag.includes("aile")) {
    score -= 10;
    guclu.push("Türkiye'de eş/çocuk — nüfus kayıt örneği ve aile cüzdanı bağı belgeler");
  }
  if (bag.includes("isyeri")) {
    score -= 10;
    guclu.push("Türkiye'de işyeri/şirket — ticaret sicil ve imza sirküleri dosyaya dahil edilmeli");
  }
  if (!bag.length || bag.includes("hicbiri")) {
    score += 20;
    risk.push("Türkiye bağları belgelenememiş — dönüş motivasyonu sorgulanabilir");
    eksik.push("Kira sözleşmesi, elektrik/su faturası, bölgede sosyal bağ kanıtları");
  }

  const gelir = parseInt(d.gelir, 10) || 0;
  const bakiye = parseInt(d.bakiye, 10) || 0;

  if (gelir === 0) {
    score += 25;
    risk.push("Belgelenebilir gelir yok — mali yeterlilik kanıtlanamıyor");
    eksik.push("En az 3 aylık düzenli gelir hareketi oluşturun — elden ödeme tercih etmeyin");
  } else if (gelir >= 100000) {
    score -= 20;
    guclu.push("Yüksek gelir seviyesi — seyahat masraflarını rahatça karşılayabilir profil");
  } else if (gelir >= 60000) {
    score -= 15;
    guclu.push("İyi gelir seviyesi — banka ekstresiyle desteklenirse güçlü durum");
  } else if (gelir >= 30000) {
    score -= 5;
  } else {
    score += 5;
    risk.push("Düşük gelir — kısa ve düşük maliyetli seyahat planı hazırlanmalı");
  }

  if (bakiye === 0) {
    score += 20;
    risk.push("Banka bakiyesi yetersiz — Schengen için günlük min. 50 EUR, ABD için 200 USD beklenir");
    eksik.push("Bakiyeyi başvurudan en az 3 ay önce artırın — ani para girişi şüphe yaratır");
  } else if (bakiye >= 300000) {
    score -= 15;
    guclu.push("Güçlü banka bakiyesi — mali yeterlilik kolayca kanıtlanır");
  } else if (bakiye >= 150000) {
    score -= 10;
    guclu.push("Yeterli banka bakiyesi — orta süreli seyahatler için destekleyici");
  } else if (bakiye >= 50000) {
    score += 3;
    risk.push("Bakiye sınırda — uzun seyahat için yetersiz kalabilir, belge listesi tam olmalı");
  } else {
    score += 12;
    risk.push("Düşük bakiye — dosyanın diğer güçlü evraklarla desteklenmesi zorunlu");
  }

  switch (d.gelirDuzen) {
    case "duzenli":
      score -= 15;
      guclu.push("Düzenli maaş akışı — banka ekstresi net ve tutarlı görünüm verir");
      break;
    case "duzensiz":
      score += 10;
      risk.push("Farklı kaynaklardan gelir — açıklama yazısı ve destekleyici belgeler gerekir");
      break;
    case "elden":
      score += 15;
      risk.push("Kısmen elden ödeme — ekstresi gelirin tamamını yansıtmıyor, açıklama gerekebilir");
      todo.push("Maaşın tamamını bankaya yatırtın — başvurudan en az 3 ay önce bu alışkanlığa geçin");
      break;
    case "sezonluk":
      score += 20;
      risk.push("Düzensiz gelir — ekstrede tutarsız akış görülebilir, açıklama yazısı gerekir");
      break;
  }

  switch (d.yurtdisi) {
    case "schengen":
      score -= 20;
      guclu.push("Önceki Schengen deneyimi — kurallara uyum geçmişi güçlü sinyal");
      break;
    case "baska":
      score -= 10;
      guclu.push("Uluslararası seyahat geçmişi — pasaport aktif, vize uyum sicili var");
      break;
    case "ilk":
      score += 10;
      risk.push("İlk yurt dışı başvurusu — referans geçmiş yok, destekleyici belgeler çok önemli");
      break;
  }

  switch (d.aktif) {
    case "schengen":
      score -= 25;
      guclu.push("Geçerli Schengen vizesi — dosya profilini güçlendiren sinyal, pasaportta görünür olmalı");
      break;
    case "abd":
      score -= 15;
      guclu.push("Geçerli ABD vizesi — güçlü uluslararası güvenilirlik göstergesi");
      break;
    case "uk":
      score -= 12;
      guclu.push("Geçerli UK vizesi — Schengen başvurularında destekleyici referans");
      break;
  }

  switch (d.ret) {
    case "bir":
      score += 20;
      risk.push("1 önceki ret — dosyada görünür; aynı eksiklikle gitmeyin");
      retAnaliz = buildRetAnaliz(d, 1);
      retiKir = buildRetiKir(d);
      break;
    case "iki":
      score += 35;
      risk.push("2 önceki ret — aynı profille yeniden başvurmak riskli; dosya baştan kurulmalı");
      eksik.push("Her iki reddin temel sebebi tespit edilmeden başvurmayın");
      retAnaliz = buildRetAnaliz(d, 2);
      retiKir = buildRetiKir(d);
      break;
    case "uc":
      score += 50;
      risk.push("3+ ret — farklı strateji ve ülke değerlendirin");
      eksik.push("Ret nedenlerini profesyonel analizle belirleyin");
      eksik.push("Farklı Schengen ülkesinden başvuru veya sponsor güçlendirme stratejisi şart");
      retAnaliz = buildRetAnaliz(d, 3);
      retiKir = buildRetiKir(d);
      break;
  }

  if (d.medeni === "evli_cocuklu") {
    score -= 10;
    guclu.push("Evli ve çocuklu — dönüş motivasyonu güçlü, nüfus kayıt örneği hazır olmalı");
  } else if (d.medeni === "evli") {
    score -= 5;
    guclu.push("Evli — aile bağı dönüş güvencesini destekler");
  }
  if (d.yas === "18-25") {
    score += 10;
    risk.push("18–25 yaş aralığı — sosyal/ekonomik bağlar belgelerle kanıtlanmalı");
  } else if (d.yas === "55+") {
    score -= 5;
  }

  const belge = d.belge ?? [];
  if (belge.includes("ekstre")) {
    score -= 5;
    guclu.push("3 aylık banka ekstresi hazır — sürekliliği göster, ani girişler olmasın");
  }
  if (belge.includes("isveren_yazisi")) {
    score -= 5;
    guclu.push("İşveren yazısı hazır — içeriği tutarlı olmalı");
  }
  if (belge.includes("sigorta")) {
    score -= 3;
  }
  if (!belge.includes("sigorta")) {
    eksik.push("Seyahat sağlık sigortası (Schengen için zorunlu, 30.000 EUR min. teminat)");
  }
  if (!belge.includes("ekstre")) {
    eksik.push("3 ay+ banka ekstresi — gelir akışını ve bakiyeyi göstermeli");
  }

  if (d.sure === "cok_uzun") {
    score += 8;
    risk.push("30+ gün seyahat — ekonomik olarak karşılanabildiğini belgelerle net göster");
  }

  if (d.istihdam === "calisan" && !belge.includes("isveren_yazisi")) {
    todo.push("İşveren yazısı aldırın — maaş, pozisyon, izin onayı ve geri dönüş taahhüdü içermeli");
  }
  if (!belge.includes("sigorta")) {
    todo.push("Seyahat sigortası yaptırın — Schengen için zorunlu, ABD için güçlü destek");
  }
  if (d.yurtdisi === "ilk") {
    todo.push("Kısa süreli güçlü bir ilk başvuru yapın — 7–10 gün, popüler destinasyon, eksiksiz dosya");
  }
  if (d.gelirDuzen === "elden") {
    todo.push("Maaş ödemelerinizin tamamını bankaya yatırtın, en az 3 ay bekleyin");
  }
  if (d.istihdam === "issiz") {
    todo.push("Sponsor taahhütnamesi noter onaylı olmalı — akraba veya eş üstlenebilir");
  }
  if (d.ret !== "yok") {
    todo.push("Önceki ret gerekçelerini belgeleyin ve yeni dosyada bu eksiklikleri kapatın");
  }
  if (!bag.length || bag.includes("hicbiri")) {
    todo.push("Türkiye'deki bağlarınızı belgeleyin — kira sözleşmesi, fatura, araç ruhsatı, aile cüzdanı");
  }
  if (!belge.includes("ekstre")) {
    todo.push("Bankadan resmi onaylı ekstre alın — son 3–6 ay, şubeye giderek imzalı alın");
  }
  todo.push("Tüm belgelerin birbiriyle tutarlı olduğunu kontrol edin — ad, adres, tarih çelişkisi olmasın");

  senaryo = buildSenaryo(d, score);
  score = Math.max(5, Math.min(95, score));

  let sev: AssessmentSeverity;
  if (score <= 30) sev = "GÜÇLÜ";
  else if (score <= 52) sev = "MAKUL";
  else if (score <= 72) sev = "RİSKLİ";
  else sev = "KRİTİK";

  return {
    score,
    sev,
    ozet: buildOzet(d, sev),
    guclu,
    risk,
    eksik,
    todo: [...new Set(todo)],
    retAnaliz,
    retiKir,
    senaryo,
  };
}

function buildOzet(d: AssessmentFormData, sev: AssessmentSeverity): string {
  let base = `${HEDEF_TXT[d.hedef]} ${d.amac} başvurusu — ${ISTIHDAM_TXT[d.istihdam]} profili. `;
  if (sev === "GÜÇLÜ") {
    base += "Dosya profili güçlü sinyaller taşıyor; belgeler eksiksiz teslim edilirse hazırlık durumu olumlu.";
  } else if (sev === "MAKUL") {
    base += "Profil genel olarak kabul edilebilir; tespit edilen eksiklikler giderildikçe dosya güçlenir.";
  } else if (sev === "RİSKLİ") {
    base += "Birden fazla hazırlık alanı tespit edildi. Eksiklikler giderilmeden başvurmak riski artırır.";
  } else {
    base += "Yoğun hazırlık gerektiren profil. Önce eksiklikleri tamamlayın.";
  }
  return base;
}

function buildRetAnaliz(d: AssessmentFormData, sayi: number): string {
  const sebepTxt: Record<RetSebep, string> = {
    bilinmiyor: "Ret sebebi bilinmiyor — ret mektubunu inceleyin, genellikle 214(b)/5(b) gibi kodlar ipucu verir.",
    mali: "Mali yetersizlik — banka bakiyesi veya gelir yetersiz bulunmuş.",
    bag: "Dönüş bağı zayıf — Türkiye'ye dönüleceğine dair kanıt yetersiz bulunmuş.",
    evrak: "Evrak eksikliği — kritik bir belge eksik veya hatalı teslim edilmiş.",
    tutarsiz: "Form tutarsızlığı — beyan edilen bilgiler belgelerle çelişmiş.",
    mulakat: "Mülakat başarısız — cevaplar çelişkili veya yetersiz bulunmuş.",
  };
  return `${sayi} önceki ret. ${sebepTxt[d.retSebep]} Aynı eksiklikle tekrar başvurmak olumsuz sinyal oluşturabilir.`;
}

function buildRetiKir(d: AssessmentFormData): string[] {
  const arr: string[] = [];
  if (d.retSebep === "mali" || d.retSebep === "bilinmiyor") {
    arr.push("Banka bakiyesini başvurudan 3 ay önce artırın — ani para girişi şüphe çeker, kademeli artış görünsün");
    arr.push("Gelirin tamamını bankaya yatırtın, ekstre düzenli akış göstersin");
  }
  if (d.retSebep === "bag" || d.retSebep === "bilinmiyor") {
    arr.push("Türkiye bağlarınızı belgeleyin — tapu, nüfus kayıt, aile cüzdanı, araç ruhsatı, kira sözleşmesi");
    arr.push("İşveren yazısı güçlendirin — 'çalışanın görevine başlayacağını taahhüt ederiz' ifadesi olmalı");
  }
  if (d.retSebep === "evrak") {
    arr.push("Belge listesini resmi kaynaklardan teyit edin — VFS veya iDATA'nın güncel listesini kullanın");
  }
  if (d.retSebep === "tutarsiz") {
    arr.push("Tüm belgelerdeki ad, adres, işveren, tarih bilgilerini birbiriyle karşılaştırın");
    arr.push("Form öncesi tüm bilgileri bir kez daha doğrulayın — önceki vize tarihleri dahil");
  }
  if (d.retSebep === "mulakat") {
    arr.push("Mülakat soruları için hazırlanın — 'Neden bu ülkeyi seçtiniz, dönüş planınız ne?' sık sorulur");
    arr.push("Seyahat planınızı (itinerary) net hazırlayın, otel/uçak bilgilerini ezberlemeniz beklenebilir");
  }
  arr.push("Ret sonrası en az 6 ay bekleyin — aynı ay yeniden başvurmak genelde olumsuz sinyal oluşturur");
  return arr;
}

function buildSenaryo(d: AssessmentFormData, score: number): string {
  if (d.istihdam === "issiz") {
    return "İşsiz başvuru için 3 alternatif: (1) Çalışan eş/ebeveyn sponsor olur, noter taahhütnamesi + kendi banka ekstresiyle dosya kurulur. (2) Freelance/danışmanlık geliri varsa fatura/sözleşme ile belgelenebilir. (3) Emeklilik, kira veya hisse geliri gibi pasif gelir banka ekstresiyle güçlü dosya oluşturur.";
  }
  if (d.ret === "uc") {
    return "Üç ret sonrası farklı Schengen ülkesinden başvuru değerlendirin — Portekiz, Letonya, Estonya daha az başvuru alır. Alternatif: güçlü sponsor veya ABD/UK vizesi ile Schengen çok daha kolay olur.";
  }
  if (score > 60 && d.yurtdisi === "ilk") {
    return "İlk başvuruda düşük risk için: kısa süre (7–10 gün), popüler destinasyon, eksiksiz dosya. İlk Schengen sonraki başvurularda referans olur.";
  }
  return "";
}
