# Kurbağanın Eve Dönüşü 🐸

Minik bir kurbağanın göletin karşı tarafındaki yuvasına ulaşma macerasını konu alan, Three.js ile geliştirilmiş 3 boyutlu tarayıcı oyunu.

---

## 📖 Oyunun Hikâyesi
Minik kurbağamız, lezzetli sineklerin bulunduğu tehlikeli bir göletten geçerek evine ulaşmak istiyor. Suya düşmeden nilüfer yapraklarının üzerine zıplamalı, yol boyunca sinekleri toplamalı ve güvenli biçimde yuvasına varmalıdır!

---

## 🎮 Kontroller

- **Klavye:**
  - **W / Yukarı Yön Tuşu:** İleri Zıpla
  - **S / Aşağı Yön Tuşu:** Geri Zıpla
  - **A / Sol Yön Tuşu:** Sola Zıpla
  - **D / Sağ Yön Tuşu:** Sağa Zıpla
- **Mobil / Dokunmatik:** Ekranda yer alan ok (D-Pad) düğmelerini kullanarak oynayabilirsiniz.

---

## 🚀 Çalıştırma Talimatları

1. Proje klasörünü bir web sunucusu (Live Server, `npx serve`, python `http.server` vb.) ile açın.
2. `index.html` dosyasını tarayıcınızda (Chrome, Edge, Firefox vb.) çalıştırın.
3. Ekrana gelen giriş menüsünden **"OYUNA BAŞLA"** butonuna basarak oyunu oynayın!

---

## 🛠️ Kullanılan Teknolojiler

- **HTML5 & CSS3:** Responsive UI layout, glassmorphism UI ve animasyonlar.
- **JavaScript (ES6 Modules):** Nesne tabanlı oyun mimarisi.
- **Three.js (r128):** 3D Sahne, Perspektif Kamera, Işıklandırma, Gölgeler ve Geometriler.
- **Web Audio API:** Harici ses dosyasına ihtiyaç duymayan procedural ses sentezleyici (Zıplama, Suya düşme, Sinek toplama, Kazanma, Kaybetme sesleri).

---

## 👥 Ekip Üyeleri ve Görev Dağılımı

| Üye | Görev |
|---|---|
| **3D Sahne & Görsel Sorumlusu** | Gölet, Nilüfer Yaprakları, Gece/Gündüz Modu, Işıklar (`world.js`) |
| **Karakter & Animasyon Sorumlusu** | Low-poly Kurbağa Modeli, Zıplama Yayı, Suya Batma Animasyonu (`frog.js`) |
| **Oyun Mekaniği & Mantık Sorumlusu** | Kare Kare Hareket, Çarpışma Kontrolü, Sinekler, Can ve Skor Sistemi (`game.js`, `collectibles.js`) |
| **Arayüz, Ses & Test Sorumlusu** | HUD, Modallar, Dokunmatik Kontroller, Web Audio Sentezleyici (`ui.js`, `audio.js`, `input.js`) |

---

## ⭐ Eklenen Ek Özellikler (Bonuslar)

- 🔊 **Web Audio API Ses Efektleri:** Zıplama, suya batma, sinek yeme ve oyun sonu sesleri.
- 🌙 **Gece / Gündüz Renk Değişimi:** HUD üzerindeki güneş/ay butonu ile temayı anında değiştirebilme.
- 📱 **Mobil / Dokunmatik D-Pad:** Mobil cihazlar için ekranda beliren yön tuşları.
- 🏆 **En Yüksek Skor (High Score) Kaydı:** `localStorage` ile en yüksek skoru saklama.
- 📶 **Çoklu Bölüm / Seviye Sistemi:** Farklı zorluklarda haritalar ve bölüm geçiş sistemi.

---

## 🔮 Gelecekte Eklenebilecek Özellikler

- Hareket eden loglar / kütükler veya yüzen balıklar engelleri.
- Skor tablosu (Leaderboard) entegrasyonu.
- Ekstra kurbağa kostümleri (Skin).
