# 4. Test Raporu

**Ortam:** Google Chrome (headless), Playwright otomasyonu, `vite preview` ile servis edilen üretim derlemesi.
**Tarih:** 6 Aralık 2026

## Responsive testler

| Genişlik | Cihaz karşılığı | Yatay taşma | Sonuç |
|---|---|---|---|
| 390 px | Telefon | Yok | ✅ |
| 768 px | Tablet | Yok | ✅ |
| 1440 px | Masaüstü | Yok | ✅ |

## Fonksiyonel testler

| # | Test | Beklenen | Sonuç |
|---|---|---|---|
| 1 | Slider otomatik geçiş | 5 saniye sonra 2. slayt görünür | ✅ |
| 2 | Slayta tıklama | İlgili hizmet detayı açılır (`urun-detay.html?id=abonelik`) | ✅ |
| 3 | Ana sayfa duyuru sayısı | 5 duyuru listelenir | ✅ |
| 4 | Duyuru modalı | Tıklanınca ayrıntı ve ekler açılır | ✅ |
| 5 | “Daha Fazla” sıralaması | 7 duyuru yeniden eskiye sıralı | ✅ |
| 6 | Alt menü | Fareyle üzerine gelince açılır | ✅ |
| 7 | İletişim formu boş gönderim | 4 alan için hata mesajı | ✅ |
| 8 | Yönetim paneli girişi | admin / spotpark2026 ile `admin/index.html` açılır | ✅ |
| 9 | Panelden PDF ekli duyuru ekleme | Duyuru ana sayfada görünür, ek indirilebilir | ✅ |
| 10 | Tüm sayfalar ve panel ekranları | Konsolda çalışma zamanı hatası yok | ✅ |
| 11 | Birim Yönetimi’nde çalışma saati değiştirme | Değişiklik birim detay sayfasında görünür | ✅ |
| 12 | Tek dosya sürümü (`file://`) | Ana sayfa, 11/11 görsel, 5 grafik, panel girişi çalışır | ✅ |

## Erişilebilirlik kontrolleri

| Kontrol | Sonuç |
|---|---|
| Klavye sırası (Tab) | İçeriğe geç → logo → Ana Sayfa → Hakkımızda → Misyon-Vizyon → Ürünlerimiz ✅ |
| Vurgu rengi kontrastı (#D42C10 / beyaz) | 5,04 : 1 (WCAG AA ≥ 4,5) ✅ |
| Metin kontrastı (#1B1B1B / beyaz) | 17,22 : 1 ✅ |
| Görsel alt metinleri, form etiketleri, ARIA | Eklendi ✅ |

## Derleme
- HTML/CSS sürümü: 40 maddelik Playwright testi geçti (11 ziyaretçi sayfası, 15 yönetim ekranı, 390/768/1440 px, file:// ile açılış).
- Şablondan gelen 94 TypeScript hatasının çoğu eksik `@/` yol tanımından kaynaklanıyordu; düzeltildi. Kalan 17 uyarı şablonun orijinal dosyalarındaki kullanılmayan değişkenlerdir ve derlemeyi etkilemez.

## Bilinen sınırlamalar
- İçerikler tarayıcıda (localStorage) saklanır; başka cihazda görünmez.
- Yönetici girişi yalnızca istemci taraflı demodur, gerçek güvenlik sağlamaz.
- E-posta gönderimi `mailto:` ile kullanıcının e-posta programı üzerinden yapılır.
