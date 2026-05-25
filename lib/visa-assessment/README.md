# VisaStep — Profil analizi motoru

Tamamen **client-side**, sıfır API. Sonnet / dış kod buraya taşınır.

## Klasör haritası

```
lib/visa-assessment/
├── types.ts              # AssessmentInput, AssessmentResult, ScoreBand, …
├── questions/            # ABD / Schengen soru setleri (JSON veya TS)
├── scoring/              # Ağırlıklı puanlama, faktör hesapları
├── narrative/            # Koşullu metin, ret analizi, senaryo üretici
├── storage.ts            # localStorage — kayıtlı analizler (formlarim gibi)
├── format-whatsapp.ts    # WhatsApp paylaşım metni
├── run-assessment.ts     # Ana giriş: input → result
└── index.ts              # Public export

app/components/assessment/
├── AssessmentWizard.tsx  # Adım adım soru UI
├── AssessmentResult.tsx  # Skor bandı + metinler + CTA
└── AssessmentPromo.tsx   # Ana sayfa #on-degerlendirme kartı (opsiyonel)

app/degerlendirme/
└── page.tsx              # Route: /degerlendirme

locales/assessment/
├── tr.json
├── en.json
└── ru.json
```

## Public API (hedef)

```ts
import { runAssessment } from "@/lib/visa-assessment";

const result = runAssessment(input, { locale: "tr", flow: "us" });
// result.band, result.factors, result.narrative, result.scenarios, result.whatsappMessage
```

## Entegrasyon noktaları (prod vitrin)

| Yer | Dosya | Ne yapılacak |
|-----|--------|----------------|
| Hero birincil CTA | `app/components/home/HeroSection.tsx` | `/degerlendirme` link |
| Eski ön değerlendirme | `PreEvaluationCta` → `AssessmentPromo` | WhatsApp kaldır, analize yönlendir |
| Header | `app/components/site/SiteHeader.tsx` | «Profil analizi» menü linki |
| WhatsApp | Sonuç ekranı only | `format-whatsapp.ts` + `whatsappHref` |

## Yasal dil

Kullanıcıya **garanti / % olasılık** gösterme. Band: dosya gücü, risk profili, hazırlık seviyesi.

## Form ile ilişki (v2)

`lib/application-form/` ayrı kalır. İleride `AssessmentInput` ← `ApplicationExport` mapper eklenebilir.
