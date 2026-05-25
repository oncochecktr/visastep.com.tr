# Dilekçe Merkezi

Vize başvurularına yönelik ücretsiz dilekçe şablonları. Konsolosluk standartlarına uygun metin iskeleti; kullanıcı alanları doldurur, önizler ve PDF olarak kaydeder.

## Yapı

- `types.ts` — kategori, şablon, alan tipleri
- `categories.ts` — turistik, ticari, aile ziyareti, kültürel, öğrenci
- `templates/` — şablon metinleri ve örnek veriler
- `render.ts` — `{{alan}}` yer tutucularını doldurma
- `print.ts` — yazdır / PDF kaydet (tarayıcı)

## Rotalar

| URL | Açıklama |
|-----|----------|
| `/dilekce-merkezi` | Merkez — kategoriler |
| `/dilekce-merkezi/kategori/[slug]` | Kategorideki şablonlar |
| `/dilekce-merkezi/olustur` | **Dilekçe üreteci** (canlı önizleme, TR/EN, PDF) |
| `/dilekce-merkezi/olustur?amac=turistik` | Üreteç — amaç ön seçili |
