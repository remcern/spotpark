# 1. Gereksinim Kontrol Listesi

Kaynak: *Yenilikçi Yaklaşımla Responsive Hazır Şablon Tabanlı Web Sitesi Tasarım Projesi* yönergesi (TBL303, 2026–2027 Güz).

## Şablon seçimi

| İster | Karşılanma | Durum |
|---|---|---|
| Responsive tasarım | CSS medya sorguları, Grid ve Flexbox; 390 / 768 / 1440 px test edildi | ✅ |
| Ön yüz (front-end) | 11 ziyaretçi sayfası (`src/pages/public/`) | ✅ |
| Arka yüz (back-end) | `admin/` klasöründe yönetim paneli, 15 ekran | ✅ |
| Chart / grafik | Chart.js (şablonda hazır) | ✅ |
| Eşsiz şablon, Excel kaydı | Spot – Parking Management System, https://github.com/rico2035/Spot | ✅ |

## Ana sayfa

| İster | Karşılanma | Durum |
|---|---|---|
| Üstte menü çubuğu | Sabit (sticky) üst menü | ✅ |
| En az 3 ürün/hizmet, otomatik slider | 4 slayt, 5 saniyede bir geçiş; duraklat/oynat, ok ve nokta kontrolleri | ✅ |
| Slider tıklanabilir → detay sayfası | `urun-detay.html?id=...` | ✅ |
| Detayda özellik, açıklama, ücret, görsel | Hizmet detay sayfası: özellik listesi, açıklama, ücret + not, 3 görsellik galeri | ✅ |
| En az 5 duyuru | Ana sayfada en yeni 5 duyuru | ✅ |
| Duyuru detayı modalda | `AnnouncementModal` bileşeni | ✅ |
| Duyuruya başlık, içerik, PDF, Word, resim ekleme | Yönetim paneli → Duyurular → Yeni Duyuru | ✅ |
| “Daha Fazla” → tüm duyurular, yeniden eskiye | `/duyurular` sayfası (+ kategori filtresi ve arama) | ✅ |

## Menü yapısı

| İster | Karşılanma | Durum |
|---|---|---|
| Menü tüm sayfalara erişim | 8 başlık + “Boş Yer Bul” düğmesi | ✅ |
| “Ürünlerimiz”, “Birimlerimiz” altında 2-3 alt menü | **Ürünlerimiz** (5 alt menü), **Birimlerimiz** (4 alt menü) | ✅ |
| Hakkımızda, Misyon-Vizyon, İletişim tek tık | Üst menüde doğrudan bağlantı | ✅ |

## Sayfa içerikleri

| İster | Karşılanma | Durum |
|---|---|---|
| Hakkımızda, Misyon-Vizyon, Ürünler, Birimler, İletişim içerikleri | Sektöre uygun Türkçe metinler; panelden düzenlenebilir | ✅ |
| Google Harita entegrasyonu | İletişim ve otopark detay sayfalarında gömülü harita | ✅ |
| Şikayet ve öneri formu (başlık, içerik) → müşteri temsilcisine e-posta mantığı | Form doğrulaması; mesaj panele kaydedilir ve `mailto:` ile temsilci adresine hazır e-posta açılır | ✅ |

## Header ve footer

| İster | Karşılanma | Durum |
|---|---|---|
| Header tüm sayfalarda aynı | Her HTML sayfasında aynı header | ✅ |
| Footer: adres, telefon, sosyal medya, tasarımcı, kısa tanıtım | Her HTML sayfasında aynı footer | ✅ |

## Yönetim paneli ve istatistik

| İster | Karşılanma | Durum |
|---|---|---|
| Sunucu kodu olmadan içerik yönetimi | js/data.js (Store) + localStorage | ✅ |
| Ön yüz sayfalarının içeriklerini girme ekranları | Slider, Duyurular, Ürünler (Hizmetler), Birimler, Sayfa İçerikleri, İstatistikler, Gelen Mesajlar | ✅ |
| “Rakamlarla KOÜ” benzeri grafik sayfası | “Rakamlarla SpotPark”: 6 sayaç + 5 grafik; veriler KOÜ’den alınmadı | ✅ |

## Yenilikçi yaklaşım

| İster | Karşılanma | Durum |
|---|---|---|
| Renk paleti ve font | #D42C10 / #1B1B1B, Cairo fontu | ✅ |
| Görsel materyaller | Proje için üretilmiş SVG illüstrasyonlar, Lucide ikonları | ✅ |
| UX odaklı tasarım | Breadcrumb, filtre, arama, bildirimler | ✅ |
| Mikro animasyonlar | Slayt geçişi, kart efektleri, sayaç animasyonu | ✅ |
| Erişilebilirlik | Kontrast 5,04:1, klavye gezinme, ARIA etiketleri, “İçeriğe geç” | ✅ |
| Ek özellikler (sunumda belirtilecek) | Boş Yer Bul: anlık doluluk, ücret hesaplayıcı, plaka ile araç bulma | ✅ |

## Teslim

| İster | Karşılanma | Durum |
|---|---|---|
| Canlı sunucuda çalışan site | https://remcern.github.io/spotpark/ | ✅ |
| Proje raporu (verilen formatta) | IEEE formatı, `241307053.pdf` | ✅ |
| Proje dosyalarının Drive/OneDrive/Dropbox linki raporda adın altında | Google Drive linki (kaynak kod linki GitHub) | Drive linki eklenecek |
| Rapor e-destek’e `ogrencino.pdf` olarak | `241307053.pdf` | Öğrenci yükleyecek |
| Canlı sunum | Ders saatinde | Öğrenci yapacak |
