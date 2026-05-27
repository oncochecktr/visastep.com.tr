# Hollanda — eş / partner aile birleşimi (yol haritası)

Almanya (`de`) paketinin aynı mimarisi; içerik **yalnızca resmi IND / büyükelçilik kaynaklarından** doldurulacak (tahmin yok).

## Resmi kaynaklar (kilitle)

| Kaynak | URL | Ne için |
|--------|-----|---------|
| IND — yurtdışından MVV + oturum | https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad | Süreç, formlar 9511 / 9512 |
| IND — aile üyesiyle kalış | https://ind.nl/en/family | Koşullar, gelir, muafiyetler |
| Hollanda Dünyası (TR) | https://www.netherlandsworldwide.nl/country/turkiye/tr | Ülkeye özel checklist |
| Hollanda–Türkiye | https://www.netherlandsandyou.nl/web/turkiye | Ankara / İstanbul temsilcilik |
| AB portal (NL) | https://home-affairs.ec.europa.eu/.../family-member-netherlands_en | Genel çerçeve |

**Not:** Türk vatandaşları için AB-Türkiye Ortaklık rejimi ayrı bir dal olabilir — motor sorularında “sponsor/statü” ile ayrılacak (IND standart yolu vs. AB hukuku doğrulaması).

---

## Faz 1 — Veri paketi (JSON)

**Dosya:** `netherlands-spouse-reunification.json`  
**Kayıt:** `lib/visa-data/family-reunification/index.ts` → `nl`

### Yapı (Almanya ile aynı şema, NL alanları)

- `documents.base` — pasaport, form 9511, antecedents, vb. (kaynak listesi)
- `documents.marriage` — evlilik / kayıtlı ortaklık / birliktelik kanıtı (appendix’ler)
- `documents.conditional` — örn.:
  - `sponsor_is_dutch_citizen` (partner visa yolu)
  - `sponsor_has_residence_permit` (aile birleşimi yolu)
  - `sponsor_is_eu_eea` (AB hukuku / Verification EU Law — ayrı not)
  - `sponsor_is_refugee` (muafiyetler)
  - `previous_marriage_or_death`
- `documents.children` — `base` + `conditional` (velayet, MVV çocuk)
- `language_requirement` — **Inburgeringsexamen A1** (yurtdışı temel sınav), muafiyet notları
- `income_requirement` — sponsor gelir eşiği (IND güncel tutar + sürdürülebilirlik notu)
- `fee` — IND harçları (resmi tablo)
- `application_channel` — büyükelçilik/konsolosluk + IND’ye 3 hafta kuralı

**Şema genişletme (gerekirse `types.ts`):**

- `title_nl?: string`
- `translation_language?: "nl" | "en"`
- `income_requirement?: { monthly_minimum_eur; notes }`

---

## Faz 2 — Uygunluk motoru

**Dosyalar:**

- `lib/visa-assessment/netherlands-family-types.ts`
- `lib/visa-assessment/netherlands-family-engine.ts`
- `lib/visa-assessment/index.ts` export

### Wizard soruları (taslak)

| # | Soru | Cevaplar → kural |
|---|------|------------------|
| 1 | Hollanda’daki sponsor kim? | `dutch_citizen` · `eu_eea_citizen` · `residence_permit_holder` · `refugee_status` |
| 2 | İlişki türü? | `married` · `registered_partnership` · `unmarried_partner` |
| 3 | Yurtdışı temel inburgering sınavı (A1)? | `passed` · `exempt` · `not_yet` · `unknown` |
| 4 | Sponsor geliri IND eşiğini karşılıyor mu? | `yes` · `no` · `not_applicable` (AB yolu) |
| 5 | MVV gerekli mi / muaf mı? | `mvv_required` · `mvv_exempt` · `unsure` |
| 6 | Çocuk da geliyor mu? | `yes` / `no` |
| 7 | (çocuk varsa) Velayet | `yes` · `no` · `not_applicable` |

### Çıktı (Almanya ile aynı)

```ts
{
  eligibility: "eligible" | "conditional" | "blocked",
  application_channel: "embassy_mvv" | "ind_sponsor" | "eu_verification",
  warnings, blocking_issues, required_documents, source_urls, disclaimer_tr
}
```

### Blocking / warning örnekleri (kaynak doğrulandıktan sonra kodlanacak)

- Inburgering A1 yok → **warning** veya **blocked** (yoluna göre)
- Gelir altında → **blocked** (standart aile birleşimi yolu)
- Evlilik dışı ilişki → ek formlar **conditional** uyarı

---

## Faz 3 — UI

1. `NetherlandsFamilyAssessment.tsx` — chip wizard (GermanyFamilyAssessment kopyası + NL sorular)
2. `AileBirlesimiAssessmentPage.tsx` — `country.code === "nl"` → NL bileşeni
3. `lib/assessment/navigation.ts` — `hollanda.familyTestAvailable: true`
4. `locales/tr|en|ru.json` — `familyReunification.countries[nl]` gerçek özet
5. Ana sayfa uygunluk kutusu — “Almanya + Hollanda” metni

---

## Faz 4 — Test & yayın

- [ ] JSON her belge için `source` satırı / dipnot
- [ ] `npm run build`
- [ ] Manuel profiller: güçlü / koşullu / blocked
- [ ] Disclaimer: IND + büyükelçilik, garanti yok

---

## Almanya’dan farklar (motor tasarımında unutma)

| Konu | Almanya | Hollanda |
|------|---------|----------|
| Vize tipi | Ulusal vize (türkiye.diplo.de) | MVV + oturum izni (IND) |
| Dil | Goethe/ÖSD A1 | Inburgeringsexamen A1 (yurtdışı) |
| Başvuru | digital.diplo.de / iDATA | Büyükelçilik + IND postası |
| Gelir | Eş statüsüne göre farklı | Sponsor gelir eşiği (sıkı, IND) |
| Türk vatandaşı | Bilgi notu 01F | Ortaklık / AB yolu araştırması gerekli |

---

## Önerilen sıra (sprint)

1. **Kaynak kilidi** — IND 9511 checklist + netherlandsworldwide TR sayfası PDF/liste  
2. **JSON v1** — sadece evli partner, standart MVV yolu  
3. **Motor v1** — 5–7 soru + evrak filtresi  
4. **UI + navigation flag**  
5. **JSON v2** — çocuk, mülteci sponsor, AB/Türk yolu conditional  
