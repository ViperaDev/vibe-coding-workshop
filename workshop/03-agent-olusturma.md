# Blok 3 — AI ile `.agent/` Oluşturma
> Süre: 60 dakika

---

## Genel Akış

1. Başka bir AI'da (Claude, ChatGPT) `.agent/` içeriğini hazırla
2. Çıktıyı Antigravity'ye ver
3. Antigravity klasörü ve dosyaları oluşturur
4. Test et — doğru çalışıyor mu?

---

## Adım 1 — Prompt Hazırlama

Başka AI'a şunu sor:

```
Bir web geliştirme projesi için Antigravity .agent/ klasörü oluşturacağım.
Proje: Etkinlik kayıt sayfası (HTML, CSS, JS + backend)
Hedef kitle: Öğrenciler

Şu dosyaları oluştur:
- rules.md (kodlama kuralları)
- context.md (proje bağlamı)

Türkçe yaz. Kısa ve net olsun.
```

---

## Adım 2 — Neden Bu Prompt

Prompt'ta şunlar var:
- **Proje tanımı** → AI neyi bilmesi gerektiğini biliyor
- **Teknoloji stack'i** → Kurallar ona göre şekillenir
- **Dil tercihi** → Türkçe kural dosyası = Türkçe yorum satırları
- **Uzunluk kısıtı** → Uzun `.agent/` dosyaları Antigravity'yi yavaşlatır

---

## Adım 3 — Antigravity'ye Verme

Çıktıyı Antigravity'e ver:

```
Bu içerikleri .agent/ klasörüne oluştur:
[AI çıktısını buraya yapıştır]
```

---

## Adım 4 — Test

Antigravity'ye basit bir görev ver:

```
index.html dosyası oluştur
```

`.agent/` doğru kurulduysa Antigravity:
- Türkçe yorum satırları ekler
- Proje bağlamına uygun kod yazar
- Belirlediğin kurallara uyar

Uymuyorsa `.agent/` dosyalarını güncelle, tekrar test et.

---

## Katılımcı Görevi

Kendi `.agent/` klasörünüzü oluşturun:
1. AI'a yukarıdaki prompt'u gönderin
2. Çıktıyı Antigravity'ye verin
3. Bir komşunuzla karşılaştırın — farklar nerede?
