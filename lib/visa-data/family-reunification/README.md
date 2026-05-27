# Aile birleşimi — canonical veri

Ülke bazlı resmi evrak listeleri. **Schengen uygunluk motoru (`/degerlendirme`) bu veriyi kullanmaz** — aile birleşimi için ayrı ülke paketleri ve ileride ayrı uygunluk akışı planlanır.

## Dosyalar

| Ülke | Dosya | Kaynak |
|------|--------|--------|
| Almanya (eş) | `germany-spouse-reunification.json` | [Bilgi Notu 01F](https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2769600-2769600) |

## Şema

`types.ts` — belge alanları: `id`, `title_tr`, `title_de`, `required`, `original_required`, `required_copies`, `translation_required`, `translation_language`, `apostille_required`, `notes`.

Paket yapısı: `documents.base` | `marriage` | `conditional.*` | `children.base` + `children.conditional.*`.

## Uygunluk motoru (Almanya)

`lib/visa-assessment/germany-family-engine.ts` — `runGermanyFamilyAssessment(input)`  
Schengen `/degerlendirme` motorundan **ayrıdır**; yalnızca Almanya eş birleşimi JSON paketini filtreler.
