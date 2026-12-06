# SpotPark – Otopark ve Park Alanı Yönetim Sistemi Web Sitesi

TBL303 Web Tasarımı dersi projesi (Kocaeli Üniversitesi, 2026–2027 Güz).
Hazır şablon: [Spot – Parking Management System](https://github.com/rico2035/Spot) (MIT lisansı, © 2025 Ric S Kolluri).

## Yapı
- **Ön yüz (ziyaretçi sitesi):** Ana sayfa (otomatik slider, 5 güncel duyuru + modal, "Daha Fazla"), Hakkımızda, Misyon-Vizyon, Hizmetlerimiz (alt menü + detay sayfaları), Otoparklarımız (alt menü + detay), Duyurular (yeniden eskiye), Rakamlarla SpotPark (Chart.js), İletişim (Google Harita + şikayet/öneri formu), Boş Yer Bul (anlık doluluk, ücret hesaplayıcı, plaka ile araç bulma).
- **Arka yüz (yönetim paneli, `#/admin`):** Slider, Duyuru (PDF/Word/resim eki), Hizmet, Sayfa İçerikleri, İstatistikler, Gelen Mesajlar + Spot şablonunun otopark/kat/alan/araç/rapor modülleri.
- Sunucu tarafı kod yoktur: içerikler React Context ile yönetilir ve tarayıcının `localStorage` alanında saklanır.

Demo yönetici girişi: **admin / spotpark2026** (yalnızca istemci taraflı demo, gerçek güvenlik sağlamaz).

## Çalıştırma
```bash
npm install
npm run dev       # geliştirme sunucusu
npm run build     # dist/ klasörüne üretim çıktısı
```

## Canlı sunucuya yükleme
`dist/` klasörü statik bir sitedir; HashRouter ve `base: './'` kullanıldığı için herhangi bir alt klasörde de çalışır.
- **Netlify Drop:** https://app.netlify.com/drop adresine `dist` klasörünü sürükleyin.
- **GitHub Pages:** `dist` içeriğini bir depoya yükleyip Pages'i açın.
- Herhangi bir hosting: `dist` içeriğini FTP ile `public_html` içine kopyalayın.

## GitHub Pages
Derlenmiş site `docs/` klasöründedir. Repo ayarlarında **Settings → Pages → Branch: main, Folder: /docs** seçildiğinde site `https://<kullanıcı-adı>.github.io/spotpark/` adresinde yayınlanır.
