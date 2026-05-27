# Assessment UI

## Rota yapısı

| URL | İçerik |
|-----|--------|
| `/degerlendirme` | Hub — Schengen kısa dönem \| Uzun dönem |
| `/degerlendirme/schengen` | Schengen profil testi (`RiskAnaliz`) |
| `/degerlendirme/uzun-donem` | Ülke seçimi (DE, NL, BE, FR, CH) |
| `/degerlendirme/uzun-donem/[ulke]` | Aile birleşimi \| Çalışma izni kartları |
| `/degerlendirme/uzun-donem/almanya/aile-birlesimi` | Almanya eş birleşimi (`GermanyFamilyAssessment`) |

Ülke ve test durumu: `lib/assessment/navigation.ts`
