# 5. Sunum Notları

Sunum slaytları: *SpotPark: Şablonun Eski ve Yeni Hâli* (18 slayt). Canlı site: https://remcern.github.io/spotpark/

## Akış (yaklaşık 8–10 dakika)

1. **Giriş (1 dk):** Konu otopark ve park alanı yönetim sistemi. Şablon GitHub’daki Spot (MIT lisanslı). Neden seçtim: responsive, hazır yönetim ekranları, Chart.js, konuya birebir uygun.
2. **Şablonun eksiği (30 sn):** Spot sadece yönetim paneliydi. Ziyaretçi sitesini ve içerik yönetimini ben ekledim: 0 → 11 sayfa, 8 → 15 panel ekranı, İngilizce → Türkçe.
3. **Öncesi / sonrası (3 dk):** açılış ekranı, menü, slider, duyurular, grafikler, iletişim, yönetim paneli, duyuru ekleme, yerelleştirme, mobil.
4. **Tasarım ilkeleri (1 dk):** kontrast 3,15 → 5,04; altın oran sütunlar; Hick (8 menü başlığı); Fitts (büyük “Boş Yer Bul” düğmesi).
5. **Yenilikler (1 dk):** Boş Yer Bul: anlık doluluk, ücret hesaplayıcı, plaka ile araç bulma.
6. **Zorluklar (1 dk):** ön yüz yoktu; sunucu kodu yok; şablon React ile yazılmıştı, ders HTML/CSS ağırlıklı olduğu için site şablonun tasarımı korunarak saf HTML, CSS ve JavaScript ile yeniden yazıldı (derleme gerekmiyor, index.html çift tıklanınca açılıyor).
7. **Canlı demo (2–3 dk):** aşağıdaki senaryo.

## Canlı demo senaryosu

1. Ana sayfayı aç; slider’ın kendiliğinden geçtiğini göster, bir slayta tıkla → hizmet detayı.
2. Menüden **Ürünlerimiz** ve **Birimlerimiz** alt menülerini aç.
3. Ana sayfada bir duyuruya tıkla → modal; **Daha Fazla** → tüm duyurular.
4. **Rakamlarla SpotPark** → sayaç animasyonu ve grafikler.
5. **İletişim** → formu boş gönder, hata mesajlarını göster.
6. Footer’daki **Yönetim Paneli** → giriş: `admin` / `spotpark2026`.
7. **Duyurular → Yeni Duyuru**: başlık yaz, PDF ekle, Yayınla.
8. Siteye dön → yeni duyuru ana sayfada görünür.
9. **Boş Yer Bul** → plaka kutusuna `41 ABC 123` yaz.
10. Tarayıcıyı daraltarak mobil görünümü göster.

## Olası sorular

- **Neden React değil de HTML/CSS?** Şablon React ile yazılmıştı. Önce onunla geliştirdim; ders HTML/CSS üzerine olduğu için tasarımı ve özellikleri koruyarak saf HTML, CSS ve JavaScript'e çevirdim. Renkler, font, ikonlar, panel düzeni ve Chart.js şablondan geliyor.

- **Veriler nereden geliyor?** Sunucu yok; içerikler tarayıcının localStorage alanında. Yönerge sunucu kodu istemiyor.
- **E-posta gerçekten gidiyor mu?** Sunucu olmadığı için form, müşteri temsilcisinin adresiyle hazır doldurulmuş e-postayı açıyor ve mesajı panele kaydediyor.
- **Ürünlerimiz ve Birimlerimiz neyi gösteriyor?** Ürünler firmanın park hizmetleri, birimler ise dört otoparkı. İçerikleri panelde Ürünler ve Birimler ekranlarından yönetiliyor.
- **İstatistikler gerçek mi?** Hayır, otoparka özel örnek veriler; KOÜ sayfası yalnızca örnek alındı.
