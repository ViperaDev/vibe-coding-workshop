# Blok 2 — `.agent/` Mantığı
> Süre: 45 dakika

---

## `.agent/` Ne İş Yapar

`.agent/` klasörü Antigravity'nin projeyi anladığı yerdir.

İçine ne koyarsan Antigravity o bilgiyle çalışır. Boş bırakırsan Antigravity her şeyi sıfırdan tahmin etmek zorunda kalır. Yanlış doldurursan Antigravity yanlış yönde koşar.

Basitçe: `.agent/` = ajanın beyni.

---

## İçine Ne Yazarsan Ne Olur

| Dosya | Antigravity Ne Yapar |
|-------|----------------------|
| `rules.md` | Her görevde bu kurallara uyar |
| `context.md` | Projeyi bu bağlamda anlar |
| `todo.md` | Görevleri buradan okur |
| `roadmap.md` | Öncelikleri buradan belirler |

---

## Canlı Demo — Yanlış `.agent/`

```markdown
# rules.md (YANLIŞ)
- Her zaman en kısa kodu yaz
- Yorum satırı ekleme
- Hata kontrolü yapma
```

**Ne olur:** Antigravity çalışan ama kırılgan, anlaşılmaz kod üretir. İlk değişiklikte sistem çöker.

---

## Canlı Demo — Doğru `.agent/`

```markdown
# rules.md (DOĞRU)
- Türkçe yorum satırları ekle
- Her fonksiyonun ne yaptığını açıkla
- Hata kontrollerini atlatma
- Dosya yapısını bozmadan ekle
```

**Ne olur:** Antigravity okunabilir, sürdürülebilir kod üretir.

---

## Kritik Fark

Yanlış `.agent/` ile Antigravity hızlı ama kör çalışır.  
Doğru `.agent/` ile Antigravity senin gibi düşünür.
