# Aile birleşimi — canonical veri

Ülke bazlı resmi evrak listeleri. **Schengen uygunluk motoru (`/degerlendirme`) bu veriyi kullanmaz.**

## Dosyalar

| Ülke | Dosya | `process_type` | Durum |
|------|--------|----------------|--------|
| Almanya (eş) | `germany-spouse-reunification.json` | `consulate_driven` | Yayında |
| Hollanda (eş) | `netherlands-spouse-reunification.json` | `ind_driven` | JSON v1 + motor v1 |

## Şema (`types.ts`)

**Süreç meta (UI / motor):**

- `process_type` — `consulate_driven` \| `ind_driven`
- `route_groups` — `standard_partner` \| `eu_law` \| `refugee` \| `child`
- `authority` — `{ primary, secondary?, embassy_tr?, notes? }`
- `timeline` — `{ mvv_collection_months?, refugee_family_months?, ind_submission_after_embassy_weeks?, notes? }`

**Belge:** `id`, `title_tr`, `title_de?`, `title_nl?`, `required`, `original_required`, `required_copies`, `translation_required`, `translation_language?`, `apostille_required`, `notes?`.

**Paket:** `documents.base` \| `marriage` \| `conditional.*` \| `children` + `fee`, `language_requirement`, `income_requirement?`, `application_channel?`.

## Motorlar

| Ülke | Dosya | Fonksiyon |
|------|--------|-----------|
| DE | `lib/visa-assessment/germany-family-engine.ts` | `runGermanyFamilyAssessment` |
| NL | `lib/visa-assessment/netherlands-family-engine.ts` | `runNetherlandsFamilyAssessment` |

Hollanda planı: `netherlands/PLAN.md`.
