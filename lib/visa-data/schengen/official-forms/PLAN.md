# Schengen kısa dönem — resmi başvuru formları (Türkiye)

## Kapsam

- **27 ülke** — `schengenCountryOrderTr` ile aynı liste (`lib/locales/schengen-checklist-tr.ts`)
- **VisaStep formu değil** — konsolosluk / VFS / ulusal portal (VIDEX, France-Visas, …)
- Her link için `proves_tr`: hangi resmi bilgiyi desteklediği

## Doğrulama seviyeleri

| Seviye | Anlamı |
|--------|--------|
| `verified` | Birincil resmi form veya zorunlu online portal linki kontrol edildi |
| `partial` | Başvuru merkezi (VFS/BLS/iDATA) doğrulandı; ülkeye özel form PDF/portal henüz eklenmedi |
| `pending` | Yalnızca iskelet; kaynak araştırması sırada |

## Kanal tipleri

| `channel` | UI |
|-----------|-----|
| `online_required` | Online zorunlu |
| `offline_ok` | PDF / kağıt mümkün |
| `hybrid` | Online önerilir; PDF/merkez de olabilir |

## Dosyalar

- `types.ts` — tipler
- `countries.ts` — ülke verisi (tek kaynak)
- `index.ts` — export + filtre
- UI: `/araclar/schengen-formlar`

## Güncelleme süreci

1. Resmi site / VFS checklist'ten form adımını oku
2. `countries.ts` içinde `online` / `offline` + `sources` güncelle
3. `verification` → `verified`, `lastVerified` → YYYY-MM
4. `summary_tr` kullanıcı dilinde sade cümle

## Ortak AB referansı

Harmonize Schengen başvuru formu (birçok ülke kabul eder veya referans):

- PDF: https://home-affairs.ec.europa.eu/document/download/5fe79baa-2d46-4b65-84ec-ea2e9b5ab1d6_en?filename=Visa+Application+Form.pdf
- Rehber: https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy/applying-schengen-visa_en

(`applyschengenvisa_en` artık 404 — kullanmayın.)

Ülkeye özel zorunlu portal varsa (DE, FR) o birincil; AB formu `offline` veya `notes` altında.
