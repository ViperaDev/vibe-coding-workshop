// Gerekli modüller
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const KAYIT_DOSYASI = 'kayitlar.json';

// Kayıt dosyası yoksa oluştur
if (!fs.existsSync(KAYIT_DOSYASI)) {
  fs.writeFileSync(KAYIT_DOSYASI, JSON.stringify([], null, 2));
}

// Sunucu oluştur
const sunucu = http.createServer((istek, yanit) => {

  // POST /kayit — yeni kayıt ekle
  if (istek.method === 'POST' && istek.url === '/kayit') {
    let veri = '';

    istek.on('data', parca => { veri += parca; });

    istek.on('end', () => {
      try {
        const yeniKayit = JSON.parse(veri);

        // Mevcut kayıtları oku
        const kayitlar = JSON.parse(fs.readFileSync(KAYIT_DOSYASI));

        // Yeni kaydı ekle
        kayitlar.push({ ...yeniKayit, tarih: new Date().toISOString() });

        // Dosyaya geri yaz
        fs.writeFileSync(KAYIT_DOSYASI, JSON.stringify(kayitlar, null, 2));

        yanit.writeHead(200, { 'Content-Type': 'application/json' });
        yanit.end(JSON.stringify({ basarili: true }));
      } catch (hata) {
        yanit.writeHead(400);
        yanit.end('Geçersiz veri');
      }
    });

  // GET / — index.html sun
  } else if (istek.method === 'GET') {
    const dosyaYolu = {
      '/': 'index.html',
      '/style.css': 'style.css',
      '/app.js': 'app.js'
    }[istek.url];

    if (dosyaYolu) {
      const tamYol = path.join(__dirname, dosyaYolu);
      const icerik = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript'
      }[path.extname(dosyaYolu)];

      fs.readFile(tamYol, (hata, icerikVeri) => {
        if (hata) {
          yanit.writeHead(404);
          yanit.end('Bulunamadı');
        } else {
          yanit.writeHead(200, { 'Content-Type': icerik });
          yanit.end(icerikVeri);
        }
      });
    }
  }
});

// Sunucuyu başlat
sunucu.listen(PORT, () => {
  console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});
