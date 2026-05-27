# Çalışma izni veri paketleri

Ana sayfa çalışma izni bloğu, **harç listesiyle aynı ülke sırasını** kullanır (`lib/fees/countries.ts` → `schengenCountryOrder` + ABD).

## Şu an (28 ülke)

| Durum | Ülkeler | Kaynak |
|--------|---------|--------|
| **Önizleme** | Almanya, Hollanda, Fransa, Belçika, Avusturya, İsviçre | `locales/*/json` → `workPermit.countries` |
| **Yakında (stub)** | Diğer 21 Schengen + ABD | `lib/work-permit/country-view.ts` otomatik |

Kayıt eşlemesi: `lib/work-permit/registry.ts` → `WORK_PERMIT_DETAILED_FEE_IDS`

## Yeni ülke verisi ekleme (örnek: İspanya)

### 1. Önizlemeyi aç

`lib/work-permit/registry.ts` içine ekle:

```ts
spain: "es", // yeni code — locales’te kullanılacak
```

### 2. Locales — Almanya satırını kopyala

`locales/tr.json` → `workPermit.countries` dizisine yeni nesne (Almanya `code: "de"` gibi):

```json
{
  "code": "es",
  "label": "İspanya",
  "statusBadge": "Metrik önizleme",
  "permitType": "...",
  "processingTime": "...",
  "employerRequirement": "...",
  "qualificationRequirement": "...",
  "languageRequirement": "...",
  "applicationChannel": "...",
  "suitabilityBody": "...",
  "suitabilityDisclaimer": "...",
  "suitabilityButton": "İspanya çalışma izni →",
  "flowSteps": ["...", "..."]
}
```

Aynı yapıyı `en.json` ve `ru.json` için de ekle.

### 3. (İleride) JSON paket + motor

Aile birleşimi ile paralel:

1. `lib/visa-data/work-permit/spain-work-permit.json`
2. `lib/visa-assessment/spain-work-engine.ts`
3. `UZUN_DONEM_COUNTRIES` veya yeni slug listesine ülke ekle
4. `/degerlendirme/uzun-donem/ispanya/calisma-izni` sayfası

### 4. Uygunluk testi

`CalismaIzniAssessmentPage` — ülke motoru hazır olunca `AssessmentComingSoon` kaldırılır.

## Kod dosyaları

- Liste: `lib/work-permit/registry.ts`
- Görünüm: `lib/work-permit/country-view.ts`
- UI: `app/components/home/WorkPermitSection.tsx`
