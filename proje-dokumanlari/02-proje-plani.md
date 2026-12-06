# 2. Proje Planı

## Amaç
Kocaeli’de dört otopark işleten kurgusal **SpotPark** firması için, hazır bir responsive şablon üzerine ziyaretçi sitesi ve sunucu kodu gerektirmeyen bir içerik yönetim paneli tasarlamak.

## İş adımları

| # | Aşama | Çıktı |
|---|---|---|
| 1 | Konu seçimi ve ön araştırma | Rakip siteler ve kullanıcı beklentileri ([03](03-sektor-arastirmasi.md)) |
| 2 | Şablon seçimi ve Excel kaydı | Spot – Parking Management System (MIT) |
| 3 | Şablonun incelenmesi | Eksik: ziyaretçi ön yüzü yok; derleme 94 TypeScript hatası veriyor |
| 4 | Bilgi mimarisi | Sayfa haritası ve menü yapısı (aşağıda) |
| 5 | Veri katmanı | `js/data.js` (localStorage) |
| 6 | Ön yüz geliştirme | 11 sayfa, ortak header/footer |
| 7 | Yönetim paneli | 7 yeni içerik ekranı + şablon ekranlarının Türkçeleştirilmesi |
| 8 | Görseller | Otopark temalı SVG illüstrasyonlar |
| 9 | Test | Responsive, fonksiyonel, erişilebilirlik ([04](04-test-raporu.md)) |
| 10 | Yayın | GitHub Pages (`docs/` klasörü) |
| 11 | Rapor ve sunum | IEEE raporu, öncesi/sonrası sunumu |

## Sayfa haritası

```
Ana Sayfa
├── Hakkımızda
├── Misyon-Vizyon
├── Ürünlerimiz (park hizmetleri)
│   ├── Saatlik Park
│   ├── Aylık Abonelik
│   ├── Online Rezervasyon
│   ├── Vale Hizmeti
│   └── Elektrikli Araç Şarjı
├── Birimlerimiz (otoparklar)
│   ├── Merkez Katlı Otopark
│   ├── Sahil Açık Otopark
│   ├── Hastane Otoparkı
│   └── AVM Otoparkı
├── Duyurular
├── Rakamlarla SpotPark
├── İletişim
└── Boş Yer Bul

admin/ (Yönetim Paneli)
├── Site İçerikleri: Slider · Duyurular · Ürünler · Birimler · Sayfa İçerikleri · İstatistikler · Gelen Mesajlar
└── Otopark İşletimi: Otoparklar · Kat ve Alan Yerleşimi · Araç Giriş-Çıkış · Park Alanları · Raporlar · API · Ayarlar
```

## Teknik kararlar

| Karar | Gerekçe |
|---|---|
| Önce React + TypeScript (şablondan), son sürümde saf HTML5 + CSS3 + JavaScript | Şablonun renk ve bileşen sistemini koruyup derlemesiz, her sunucuda açılan bir site elde etmek |
| Ayrı HTML sayfaları ve göreli yollar | Her sunucuda ve alt klasörde (GitHub Pages) çalışmak; dosya çift tıklanınca da açılmak |
| localStorage ile içerik yönetimi | Yönerge sunucu tarafı kod istemiyor |
| 1,5 MB ek dosya sınırı | Tarayıcı depolama kotasını aşmamak |
| Chart.js'in siteye dosya olarak eklenmesi | Grafiklerin internet bağlantısı zayıfken de çizilmesi |
| #FD593E yerine metinde #D42C10 | WCAG AA kontrast (3,15:1 → 5,04:1) |
