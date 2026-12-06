# SpotPark – Otopark ve Park Alanı Yönetim Sistemi

TBL303 Web Tasarımı dersi projesi · İrem Ceran (241307053) · Kocaeli Üniversitesi

- **Canlı site:** https://remcern.github.io/spotpark/
- **Temel alınan şablon:** [rico2035/Spot](https://github.com/rico2035/Spot) (MIT lisansı)

Site, Spot şablonunun tasarımı (renk paleti, Cairo fontu, Lucide ikonları, kart/form stilleri, kenar menülü yönetim paneli, Chart.js grafikleri) korunarak **saf HTML5, CSS3 ve JavaScript** ile yazılmıştır. Derleme adımı ve sunucu tarafı kod yoktur.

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
