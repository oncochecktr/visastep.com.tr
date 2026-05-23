# Gemini + DS-160 işleme rehberi (opsiyonel)

> **Ana yol:** Yapılandırılmış JSON → tarayıcı uzantısı → DS-160 alanları. Bkz. **[`EXTENSION-DS160.md`](./EXTENSION-DS160.md)**.

Bu belge, isteğe bağlı LLM (Gemini) kullanımı içindir. Veri zaten `exportSchema: 2` JSON olarak geldiğinde **uzantı eşlemesi yeterlidir**; Gemini zorunlu değildir.

> VisaStep web formu resmi DS-160 sitesine otomatik veri göndermez.

---

## 1. Veri akışı (özet)

```text
Yolcu (tarayıcı)
  → /basvuru/abd adımları (localStorage taslak)
  → Son adım: JSON indir + WhatsApp
Operatör
  → JSON alır
  → meta.validation ile kalite kontrol
  → (isteğe bağlı) Gemini: normalize / eksik alan / DS-160 alan önerisi
  → DS-160 resmi sitesinde manuel veya extension ile doldurma
  → Yolcu onayı
```

Kod tarafında zincir:

| Katman | Dosya |
|--------|--------|
| UI + taslak | `app/components/application/StepFormWizard.tsx` |
| Adım validasyonu | `lib/application-form/validate-us-*.ts` |
| Tutarlılık uyarıları | `lib/application-form/validate-us-consistency.ts` |
| Export özeti | `lib/application-form/export-validation.ts` |
| Temiz export | `lib/application-form/sanitize-export.ts` |
| JSON üretimi | `lib/application-form/export.ts` |

---

## 2. Gelen dosya formatı (`exportSchema: 2`)

Dosya adı örneği: `visastep-basvuru-2026-05-23.json`

### 2.1 `meta`

```json
{
  "version": 1,
  "exportSchema": 2,
  "exportedAt": "2026-05-23T17:07:52.414Z",
  "source": "visastep-web",
  "locale": "tr",
  "formFlow": "us",
  "validation": {
    "completionPercent": 82,
    "stepsComplete": 8,
    "stepsTotal": 10,
    "missingFields": ["passport.issueDate", "address.homeCountry"],
    "warnings": ["formerSpouseWhileSingle"],
    "readyToSubmit": false
  }
}
```

| Alan | Kullanım |
|------|----------|
| `formFlow` | `"us"` → ABD DS-160; `"schengen"` → ayrı şema |
| `exportSchema` | `2` = temizlenmiş export; eski düz/şişkin JSON’dan ayırır |
| `validation.completionPercent` | Operatör / panel özeti |
| `validation.missingFields` | `bölüm.alan` — Gemini’ye “önce bunları tamamla” listesi |
| `validation.warnings` | Engel değil; tutarlılık kodları (aşağıda) |
| `validation.readyToSubmit` | Zorunlu adımlar dolu mu |

### 2.2 `applicant` (US)

US export’ta **yalnızca** şu üst bölümler bulunur (Schengen `education` vb. yok):

- `personal`, `travel`, `travelCompanions`, `previousUsTravel`
- `address`, `passport`, `usContact`, `family`
- `profession` (iş + eğitim + ek sorular)
- `securityBackground`

Boş alanlar ve “Hayır” olduğu halde gereksiz diziler export’tan **çıkarılmıştır** (`sanitize-export.ts`).

---

## 3. Operatör kontrol listesi (Gemini öncesi)

1. `meta.validation.readyToSubmit === true` mi?
2. `missingFields` boş mu? Değilse yolcuyla tamamlat veya operatör tamamlar.
3. `warnings` oku (Türkçe metinler locale’de `consistency.*`):
   - `formerSpouseWhileSingle` — bekar + eski eş
   - `spouseMissingWhileMarried` — evli + eş eksik
   - `formerSpouseCountMismatch` — eski eş sayısı uyuşmuyor
4. Kritik kimlik: `personal.nationalIdNumber`, `passport.passportNumber`, tarihler `GG/AA/YYYY`.
5. `personal.visaApplicationLocation`: `istanbul` | `ankara` → DS-160 Getting Started ile aynı olmalı.

Otomatik test (geliştirici):

```bash
npm run test:form
```

---

## 4. Gemini’nin rolü (hedef)

Gemini **şunları yapmalı:**

| Görev | Açıklama |
|-------|----------|
| **Okuma** | `applicant` + `meta.validation` yorumlama |
| **Eksik alan raporu** | `missingFields` → insan dilinde özet |
| **DS-160 eşleme önerisi** | JSON alanını → DS-160 ekran/bölüm adı (tahmini) |
| **Normalizasyon önerisi** | Örn. ülke adı `tukriye` → `TURKEY`; tarih formatı notu |
| **Tutarlılık** | `warnings` kodlarını açıklama |
| **Doldurma metni** | Operatör için adım adım “şu alana şu değer” listesi |

Gemini **şunları yapmamalı** (şimdilik):

- Resmi DS-160 sitesine otomatik gönderim
- Vize onayı / red tahmini
- Yolcuya “kesin onaylı” ifadesi

---

## 5. Önerilen Gemini entegrasyon mimarisi

### 5.1 Faz A — Manuel (şimdi)

1. WhatsApp’tan JSON indir.
2. Gemini chat / AI Studio’ya yapıştır veya dosya yükle.
3. Aşağıdaki **sistem prompt şablonunu** kullan.
4. Çıktıyı operatör DS-160’ta uygular.

### 5.2 Faz B — Script / API (sonraki)

```text
visastep-basvuru.json
  → Node script (lib/application-form/export okuyucu)
  → Gemini API (structured output JSON)
  → ds160-fill-plan.json  (alan listesi + değerler + notlar)
  → (ileride) browser extension inject
```

Ortam değişkeni örneği (henüz projede yok):

```env
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-2.0-flash
```

API anahtarı **yalnızca sunucu/script** tarafında; frontend’e konmaz.

### 5.3 Faz C — Panel (ileride)

- Yüklenen JSON → `validation` özeti
- Gemini “DS-160 doldurma planı” butonu
- Operatör onayı sonrası export

---

## 6. Sistem prompt şablonu (kopyala-yapıştır)

Aşağıyı Gemini’ye **system** veya ilk mesaj olarak verin; ardından tam JSON’u ekleyin.

```markdown
Sen bir ABD DS-160 vize başvuru operatör asistanısın.

Girdi: VisaStep export JSON (exportSchema 2, formFlow us).

Kurallar:
- Sadece JSON'daki veriye dayan; uydurma.
- meta.validation.missingFields varsa önce bunları listele.
- meta.validation.warnings kodlarını Türkçe açıkla.
- applicant içindeki değerler çoğunlukla DS-160 select/radio kodlarıdır (yes/no, male, RT, istanbul).
- Tarihler GG/AA/YYYY; DS-160'ta DD-MMM-YYYY'ye çevrilmesi gerekebilir — her tarih için dönüşümü yaz.
- Güvenlik sorularında çoğu "no"; "yes" ise ilgili Explain alanını vurgula.
- Çıktıyı şu başlıklarla ver:
  1) Özet (ad, pasaport, başvuru yeri, tamamlanma %)
  2) Eksik / düzeltilmesi gereken alanlar
  3) Tutarlılık uyarıları
  4) DS-160 bölüm bölüm doldurma planı (Personal, Travel, … Security)
  5) Operatör notları (belirsiz veya şüpheli alanlar)

Resmi siteye otomatik gönderim önerme. Vize sonucu tahmin etme.
```

---

## 7. JSON → DS-160 bölüm eşlemesi (US)

| `applicant` bölümü | DS-160 (yaklaşık) |
|--------------------|-------------------|
| `personal` (+ `visaApplicationLocation`) | Getting Started + Personal 1–2 |
| `travel` | Travel |
| `travelCompanions` | Travel Companions |
| `previousUsTravel` | Previous U.S. Travel |
| `address` | Address & Phone |
| `passport` | Passport |
| `usContact` | U.S. Point of Contact |
| `family` | Family |
| `profession` | Work / Education / Training + ek sorular |
| `securityBackground` | Security and Background (Parts 1–5) |

### Sık kodlar

| JSON | Anlam |
|------|--------|
| `yes` / `no` | Evet / Hayır |
| `male` / `female` | Cinsiyet |
| `visaApplicationLocation: istanbul` | İstanbul Başkonsolosluk |
| `visaApplicationLocation: ankara` | Ankara Büyükelçilik |
| `presentOccupation: RT` | Emekli (DS-160 occupation kodu) |
| `tripPayer: O` | Other (seyahati ödeyen) |
| `passportType: R` | Regular passport |

Tam meslek kodları: `lib/application-form/us-occupations.ts`  
Güvenlik soru anahtarları: `lib/application-form/security-background-questions.ts`

---

## 8. Gemini çıktısı için hedef JSON (Faz B)

İleride API’den **yapılandırılmış** cevap istenebilir:

```json
{
  "summary": {
    "fullName": "",
    "passportNumber": "",
    "applicationLocation": "ISTANBUL",
    "completionPercent": 82
  },
  "blockers": ["passport.issueDate"],
  "warningsHuman": ["Medeni durum bekar ama eski eş sayısı 1"],
  "ds160Sections": [
    {
      "section": "Personal",
      "fields": [
        { "ds160Hint": "Surname", "value": "SOYISIM", "source": "personal.lastName" }
      ]
    }
  ],
  "normalizations": [
    { "field": "personal.birthCountry", "from": "tukriye", "suggested": "TURKEY" }
  ]
}
```

Bu şema henüz kodda yok; extension / panel için referans taslağıdır.

---

## 9. Gizlilik ve uyumluluk

- JSON **KIŞISEL VERİ** içerir (T.C. kimlik, pasaport, aile, güvenlik cevapları).
- Gemini’ye göndermeden önce: KVKK aydınlatması, yolcu onayı, mümkünse **veri minimizasyonu**.
- API kullanımında: Google AI veri işleme şartları, log retention, enterprise/API ayarları kontrol edilmeli.
- Üretimde JSON’u kalıcı loglama (console, Sentry) **kapalı** tutulmalı.

---

## 10. Yol haritası (kod)

| Faz | İş | Durum |
|-----|-----|--------|
| 1 | `sanitize-export`, `meta.validation`, `test:form`, Form durumu UI | ✅ |
| 2 | Export’ta `contact` gruplama; `securityBackground.answers/explanations` | Planlı |
| 2 | `scripts/gemini-ds160-plan.ts` + env | Planlı |
| 3 | Operatör paneli, extension inject, semantic normalize (“hotel” → `organizationName`) | Planlı |

---

## 11. İlgili komutlar

```bash
npm run dev          # form test
npm run test:form    # export pipeline smoke test
npm run build        # production build
```

---

## 12. Sorular / güncelleme

Export şeması değişirse `exportSchema` artırılır; bu belge ve `npm run test:form` birlikte güncellenir.

Son güncelleme: exportSchema **2**, US form **10 adım**, güvenlik **27 soru**.
