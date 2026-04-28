// Form submit olayını dinle
document.getElementById('kayitForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  // Form verilerini topla
  const veri = {
    ad: document.getElementById('ad').value,
    email: document.getElementById('email').value,
    bolum: document.getElementById('bolum').value
  };

  try {
    // Backend'e gönder
    const yanit = await fetch('/kayit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(veri)
    });

    if (yanit.ok) {
      // Formu gizle, başarı mesajını göster
      document.getElementById('kayitForm').style.display = 'none';
      document.getElementById('basariMesaji').classList.remove('gizli');
    } else {
      alert('Bir hata oluştu. Tekrar deneyin.');
    }
  } catch (hata) {
    alert('Sunucuya bağlanılamadı.');
    console.error(hata);
  }
});
