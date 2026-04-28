# Blok 5 — Kırılma Noktaları
> Süre: 30 dakika

---

## Antigravity Nerede Yetmez

### 1. Büyük Codebase
Proje büyüdükçe `.agent/` dosyaları yetersiz kalır. Antigravity bağlamı kaybeder, tutarsız kod üretir.

**Çözüm:** Projeyi modüllere böl. Her modül için ayrı `.agent/` kuralları yaz.

---

### 2. Gerçek Zamanlı Sistem
WebSocket, canlı bildirim, yoğun API entegrasyonu gerektiren sistemlerde Antigravity yavaşlar.

**Çözüm:** Bu kısımları manuel yaz, Antigravity'yi diğer görevlere yönlendir.

---

### 3. Güvenlik Kritik Kod
Auth sistemi, ödeme entegrasyonu, hassas veri işleme — bunları Antigravity'e bırakma.

**Çözüm:** Antigravity iskelet oluştursun, sen güvenlik katmanını yaz.

---

### 4. Yanlış `.agent/` Birikimi
Zamanla `.agent/` dosyaları çelişkili kurallar içermeye başlar. Antigravity kararsız davranır.

**Çözüm:** Her büyük özellik eklemesinde `.agent/` dosyalarını gözden geçir.

---

## Buradan Nereye Gidebilirsin

- **MCP entegrasyonu** → Antigravity'yi kendi araçlarınla bağla
- **Çoklu ajan** → Farklı görevler için farklı ajanlar çalıştır
- **Skill sistemi** → Antigravity'e özel yetenekler öğret

---

## Son Söz

Araç öğrendin. Ama araç değişecek.

Bugün öğrendiğin şey şu:
> Bir sisteme nasıl düşünülür, nasıl yönlendirilir, nerede durulur.

Bu beceri hiçbir araçla kaybolmaz.
