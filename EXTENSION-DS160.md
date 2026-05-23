# Tarayıcı uzantısı — DS-160 doldurma rehberi

Bu belge, **VisaStep’ten gelen JSON** dosyasını okuyup **resmi DS-160** (`https://ceac.state.gov/genniv/`) sayfasındaki alanlara **deterministik** (kural tabanlı) şekilde yazacak tarayıcı uzantısını tasarlamak içindir.

> **LLM / Gemini gerekmez.** Veri zaten yapılandırılmış JSON’dur; uzantı `JSON path → DOM alanı` eşlemesi yapar.

---

## 1. Şu anki durum (proje)

| Bileşen | Durum |
|---------|--------|
| ABD formu (`/basvuru/abd`) | 10 adım, doldurulabilir |
| JSON export | ✅ Son adımda indirilir + panoya kopyalanır |
| `exportSchema` | **2** (temizlenmiş `applicant`) |
| `meta.validation` | Eksik alanlar, % tamamlanma, uyarılar |
| Uzantı | ❌ Henüz yok — bu belge implementasyon için |
| Schengen formu | 🔜 Sonraki aşama (ayrı `formFlow`, ayrı eşleme) |

Yolcu akışı:

```text
/basvuru/abd → doldur → «JSON oluştur ve WhatsApp'a gönder»
  → visastep-basvuru-YYYY-MM-DD.json indirilir
  → (isteğe bağlı) WhatsApp metni + JSON özeti
```

Operatör: JSON dosyasını alır → uzantıya yükler veya panodan okur → DS-160 sayfasında çalıştırır.

---

## 2. JSON kök yapısı

```json
{
  "meta": { ... },
  "applicant": { ... }
}
```

### 2.1 `meta` (uzantı giriş kontrolü)

```typescript
type ExportMeta = {
  version: 1;
  exportSchema: 2;
  exportedAt: string;       // ISO 8601
  source: "visastep-web";
  locale: "tr" | "en" | "ru";
  formFlow: "us";           // uzantı v1 yalnızca "us"
  visaPurpose?: string;     // URL ?amac= değeri, varsa
  validation?: {
    completionPercent: number;
    stepsComplete: number;
    stepsTotal: number;     // US için 10
    missingFields: string[]; // örn. "passport.issueDate"
    warnings: string[];      // örn. "formerSpouseWhileSingle"
    readyToSubmit: boolean;
  };
};
```

**Önerilen uzantı davranışı:**

- `formFlow !== "us"` → «Bu uzantı yalnızca ABD (DS-160) içindir» (Schengen için ayrı uzantı / modül).
- `exportSchema !== 2` → uyarı veya eski eşleme tablosu.
- `validation.readyToSubmit === false` → inject etmeden önce `missingFields` listesini göster; operatör onayı ile devam.

### 2.2 `applicant` (US)

Yalnızca şu üst anahtarlar export edilir (boş olanlar ve gereksiz diziler **çıkarılmıştır**):

| Anahtar | DS-160 bölümü (yaklaşık) |
|---------|---------------------------|
| `personal` | Getting Started + Personal |
| `travel` | Travel |
| `travelCompanions` | Travel Companions |
| `previousUsTravel` | Previous U.S. Travel |
| `address` | Address and Phone |
| `passport` | Passport |
| `usContact` | U.S. Point of Contact |
| `family` | Family |
| `profession` | Work / Education / Training (+ ek sorular) |
| `securityBackground` | Security and Background (1–5) |

**Olmayan anahtar = o soru Hayır veya boş** (özellikle diziler ve `*Explain` alanları).

Kaynak kod: `lib/application-form/sanitize-export.ts`

---

## 3. Değer tipleri ve dönüşümler

### 3.1 Evet / Hayır

```json
"hasOtherNationality": "yes"
"everBeenInUs": "no"
```

Uzantı: DS-160 radio/select için `yes` → Evet, `no` → Hayır (site İngilizce ise `Yes` / `No`).

### 3.2 Tarihler

Form ve JSON: **`GG/AA/YYYY`** (ör. `01/11/1985`).

DS-160 çoğu alanda: **`DD-MMM-YYYY`** (ör. `01-NOV-1985`).

```typescript
const TR_MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
function toDs160Date(masked: string): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(masked.trim());
  if (!m) return null;
  const [, dd, mm, yyyy] = m;
  const mon = TR_MONTHS[parseInt(mm, 10) - 1];
  if (!mon) return null;
  return `${dd}-${mon}-${yyyy}`;
}
```

### 3.3 Başvuru yeri

```json
"visaApplicationLocation": "istanbul" | "ankara"
```

DS-160 Getting Started’taki konsolosluk seçimi ile eşleştirin (site metni / option value DOM incelemesi gerekir).

### 3.4 Meslek kodu

```json
"presentOccupation": "RT"
```

Kod listesi: `lib/application-form/us-occupations.ts` (`A`, `B`, `RT`, `STU`, …).

### 3.5 Güvenlik soruları

Düz anahtarlar: `communicableDisease`, `arrestedOrConvicted`, … (27 adet).

- Değer: `"yes"` | `"no"`
- `"yes"` ise: `communicableDiseaseExplain` (export’ta doluysa vardır)
- `"no"` ise: `*Explain` anahtarı export’ta **yoktur**

Tam liste: `lib/application-form/security-background-questions.ts`

### 3.6 Diziler (Add Another)

| JSON yolu | Eleman alanları |
|-----------|-----------------|
| `address.socialMediaAccounts[]` | `platform`, `identifier` |
| `profession.languages[]` | `name` |
| `profession.previousEmployers[]` | `employerName`, `street1`, … (yalnızca `previouslyEmployed: "yes"`) |
| `profession.institutions[]` | okul alanları |
| `travel.visitLocations[]` | string |
| `travelCompanions.companions[]` | `surname`, `givenNames`, `relationship` |
| `family.immediateRelatives[]` | akraba alanları |
| `family.formerSpouses[]` | eski eş alanları |

Her dizi için: JSON uzunluğu kadar DS-160’ta «Add Another» tıklanır, sonra satır doldurulur.

---

## 4. JSON path okuma (önerilen yardımcı)

```typescript
function getPath(obj: unknown, path: string): unknown {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[p];
  }
  return cur;
}

// Kullanım
const payload: ApplicationExport = JSON.parse(text);
const { applicant, meta } = payload;
const surname = getPath(applicant, "personal.lastName") as string | undefined;
```

`meta.validation.missingFields` içindeki `"passport.issueDate"` doğrudan `getPath(applicant, field)` ile kontrol edilebilir.

---

## 5. Uzantı mimarisi (öneri)

### 5.1 Manifest (MV3)

- `permissions`: `storage`, `activeTab`, hedef host: `https://ceac.state.gov/*`
- `content_scripts`: DS-160 domain’inde (sayfa yapısına göre `document_idle`)
- `action` / popup: JSON yükle, özet göster, «Doldurmaya başla»

### 5.2 Modüller

```text
extension/
  manifest.json
  popup/           # JSON dosya seç | yapıştır, validation özeti
  background/      # mesaj yönlendirme
  content/
    inject.ts      # ana doldurma orchestrator
    mappings/      # bölüm bazlı: personal.ts, travel.ts, ...
    dom.ts         # setInput, setSelect, clickRadio, clickAddAnother
    dates.ts       # toDs160Date
  schema/
    us-export-v2.json   # (isteğe bağlı) alan listesi referansı
```

### 5.3 Çalışma sırası

1. Popup’ta JSON parse; `meta` kontrol.
2. Content script’e `POST_MESSAGE` ile `applicant` + ayarlar (dry-run, adım adım).
3. DS-160 **mevcut sayfa adımına** göre sadece ilgili mapping çalıştır (URL hash / breadcrumb parse).
4. Her alan: bul → yaz → kısa gecikme (CEAC bazen yavaş).
5. Sonuç raporu: doldurulan / bulunamayan / atlanan.

### 5.4 Eşleme kaydı (örnek şablon)

Her satır uzantı kodunda bir dizi elemanı olabilir:

```typescript
type FieldMapping = {
  jsonPath: string;           // "personal.lastName"
  /** DS-160: selector stratejisi — id, name, label metni, aria */
  locate: "id" | "label" | "name";
  locateValue: string;
  kind: "text" | "select" | "radio" | "checkbox" | "textarea" | "date";
  transform?: (v: string) => string;
  /** Yalnızca başka alan yes ise */
  when?: { path: string; equals: string };
};
```

Örnek:

```typescript
{ jsonPath: "personal.lastName", locate: "label", locateValue: "Surnames", kind: "text" }
{ jsonPath: "previousUsTravel.everBeenInUs", locate: "label", locateValue: "Have you ever been in the U.S.?", kind: "radio", transform: yesNoToPage }
```

> **Not:** CEAC DOM’u sık değişir; selector’lar `mappings/*.ts` içinde versiyonlanmalı (`ceacDomVersion: "2026-05"`).

---

## 6. Bölüm sırası (VisaStep form ≠ DS-160 sayfa sırası)

VisaStep adımları (`lib/application-form/us-steps.ts`):

1. personal → 2. travel → 3. travelCompanions → 4. previousUsTravel → 5. address → 6. passport → 7. usContact → 8. family → 9. workEducation → 10. securityBackground

DS-160 resmi sitede sıra farklı olabilir. Uzantı **sayfada ne görünüyorsa** onu doldurmalı; tüm JSON’u tek seferde tek sayfaya basmaya çalışmayın.

Öneri: operatör VisaStep sırasına benzer şekilde DS-160’ta ilerler; uzantı «Bu sayfayı doldur» butonu ile sadece o bölümün mapping’ini çalıştırır.

---

## 7. `meta.validation.warnings` (engel değil)

| Kod | Anlam |
|-----|--------|
| `formerSpouseWhileSingle` | Medeni hal bekar, eski eş bilgisi var |
| `spouseMissingWhileMarried` | Evli, eş alanları boş |
| `formerSpouseCountMismatch` | Eski eş sayısı ≠ doldurulan kayıt |

Uzantı: sarı banner; inject’i durdurmaz, operatör onaylar.

---

## 8. Güvenlik ve gizlilik

- JSON **T.C. kimlik, pasaport, aile, güvenlik cevapları** içerir.
- Mümkünse `chrome.storage.session` veya bellekte tutun; kalıcı `localStorage`’a ham JSON yazmayın.
- Content script yalnızca `ceac.state.gov` üzerinde çalışsın.
- Hata loglarında kişisel veri basmayın.

---

## 9. Test (geliştirme)

**Web tarafı (export pipeline):**

```bash
npm run test:form
```

**Uzantı tarafı (ileride):**

- Fixture: repodaki örnek `visastep-basvuru-*.json`
- Dry-run modu: DOM’a yazmadan hangi path’lerin hangi selector’a gideceğini konsola dök
- Küçük bir CEAC test hesabı / eğitim ortamı yoksa manuel smoke test

---

## 10. Schengen (sonraki aşama — bu uzantı kapsamı dışı)

Schengen formu tamamlandığında:

- `meta.formFlow: "schengen"`
- `applicant` bölümleri: `personal`, `passport`, `address`, `profession`, `travel`, `education` (US alanları yok)
- **Ayrı uzantı** veya uzantıda mod seçici (`DS-160` | `Schengen-portal-URL`)

Schengen eşleme tablosu, ilgili ülke başvuru sitesi netleşince `EXTENSION-SCHENGEN.md` olarak eklenecek.

---

## 11. İlgili repo dosyaları

| Dosya | Açıklama |
|-------|----------|
| `lib/application-form/export.ts` | JSON üretimi |
| `lib/application-form/sanitize-export.ts` | US temizlik kuralları |
| `lib/application-form/export-validation.ts` | `meta.validation` |
| `lib/application-form/security-background-questions.ts` | 27 güvenlik anahtarı |
| `lib/application-form/us-occupations.ts` | meslek kodları |
| `lib/application-form/date-mask.ts` | tarih maskesi |
| `scripts/check-form-pipeline.ts` | `npm run test:form` |
| `GEMINI-DS160.md` | Opsiyonel LLM notları (ana yol **değil**) |

---

## 12. Uygulama checklist (v1)

- [ ] Popup: JSON dosya + yapıştır
- [ ] `meta.formFlow === "us"` ve `exportSchema === 2` kontrolü
- [ ] `readyToSubmit` / `missingFields` UI
- [ ] `getPath` + tarih dönüşümü
- [ ] Personal + Passport mapping (smoke)
- [ ] Travel + Address
- [ ] Family + Work/Education + Security
- [ ] Dizi alanları (Add Another)
- [ ] Sayfa bazlı «bu bölümü doldur»
- [ ] Dry-run + doldurma raporu

---

*Son güncelleme: exportSchema 2, US 10 adım. Uzantı kodu henüz repoda yok.*
