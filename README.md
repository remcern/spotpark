# SpotPark – Otopark ve Park Alanı Yönetim Sistemi

TBL303 Web Tasarımı dersi projesi · İrem Ceran (241307053) · Kocaeli Üniversitesi

- **Canlı site:** https://remcern.github.io/spotpark/
- **Temel alınan şablon:** [rico2035/Spot](https://github.com/rico2035/Spot) (MIT lisansı)

Site, Spot şablonunun tasarımı (renk paleti, Cairo fontu, Lucide ikonları, kart/form stilleri, kenar menülü yönetim paneli, Chart.js grafikleri) temel alınarak **HTML5, CSS3 ve JavaScript** ile geliştirilmiştir. Derleme adımı ve sunucu tarafı kod yoktur.

## Ekran görüntüleri

### Ana sayfa (masaüstü ve mobil)
![Ana sayfa (masaüstü ve mobil)](ekran-goruntuleri/01-ana-sayfa.png)

### Alt menü ve mobil menü
![Alt menü ve mobil menü](ekran-goruntuleri/02-menu-ve-mobil-menu.png)

### Ürünlerimiz ve ürün detay
![Ürünlerimiz ve ürün detay](ekran-goruntuleri/03-urunler-ve-urun-detay.png)

### Birimlerimiz ve birim detay
![Birimlerimiz ve birim detay](ekran-goruntuleri/04-birimler-ve-birim-detay.png)

### Duyurular ve iletişim formu
![Duyurular ve iletişim formu](ekran-goruntuleri/05-duyurular-ve-iletisim-formu.png)

### Rakamlarla SpotPark (Chart.js)
![Rakamlarla SpotPark (Chart.js)](ekran-goruntuleri/06-rakamlarla-spotpark.png)

### Boş Yer Bul: doluluk, ücret hesaplayıcı, plaka sorgusu
![Boş Yer Bul: doluluk, ücret hesaplayıcı, plaka sorgusu](ekran-goruntuleri/07-bos-yer-bul.png)

### Yönetim paneli: duyuru ekleme
![Yönetim paneli: duyuru ekleme](ekran-goruntuleri/08-admin-duyuru-ekleme.png)

### Yönetim paneli ekranları
![Yönetim paneli ekranları](ekran-goruntuleri/09-admin-panel-ekranlari.png)

### Mobil görünüm
![Mobil görünüm](ekran-goruntuleri/10-mobil-gorunum.png)

## Çalıştırma
- Herhangi bir web sunucusuna `docs/` klasörünün içeriğini kopyalayın, **veya**
- `docs/index.html` dosyasını çift tıklayarak tarayıcıda açın.

## Klasör yapısı
```
docs/
├── index.html, hakkimizda.html, misyon-vizyon.html, urunlerimiz.html, urun-detay.html,
│   birimlerimiz.html, birim-detay.html, duyurular.html, rakamlarla.html, iletisim.html,
│   bos-yer-bul.html, 404.html          → 11 ziyaretçi sayfası + 404
├── admin/                               → giriş + 15 yönetim ekranı
├── css/style.css, css/admin.css         → tüm stiller
├── js/data.js                           → varsayılan içerik ve localStorage veri deposu
├── js/common.js                         → menü, footer, modal, bildirim
├── js/site.js, js/admin.js              → ziyaretçi sayfaları ve yönetim paneli
├── js/icons.js                          → Lucide ikonları (ISC)
├── js/vendor/chart.umd.min.js           → Chart.js (MIT)
└── img/                                 → SVG görseller
```

## Yönetim paneli
Footer'daki **Yönetim Paneli** bağlantısı · demo girişi `admin` / `spotpark2026`.
İçerikler tarayıcının localStorage alanında saklanır; panelde **Sayfa İçerikleri → Varsayılanlara Dön** ile sıfırlanır.

## Lisanslar
Spot şablonu MIT, Chart.js MIT, Lucide ikonları ISC lisanslıdır.
