/* SpotPark - varsayılan içerik ve tarayıcı içi veri deposu (localStorage)
 * Sunucu tarafı kod yoktur. Ziyaretçi sitesindeki tüm içerikler yönetim panelinden
 * değiştirilir ve tarayıcının localStorage alanında JSON olarak saklanır.
 * Bu proje GitHub'daki rico2035/Spot (MIT) şablonu temel alınarak HTML, CSS ve
 * JavaScript ile yeniden yazılmıştır.
 */
const DEFAULT_CONTENT = {
  slides: [
    { id: 's1', title: 'Saatlik Park, Dakikasına Kadar Adil Ücret', subtitle: 'Şehrin merkezinde 7/24 güvenli park. İlk 15 dakika ücretsiz.', image: 'img/hizmet-saatlik.svg', serviceSlug: 'saatlik-park', active: true },
    { id: 's2', title: 'Aylık Abonelikle Yerin Hep Hazır', subtitle: 'Size ayrılmış alan, kartlı geçiş ve %30\'a varan tasarruf.', image: 'img/hizmet-abonelik.svg', serviceSlug: 'abonelik', active: true },
    { id: 's3', title: 'Online Rezervasyon: Gitmeden Yerini Ayır', subtitle: 'Etkinlik ve iş günlerinde boş yer aramaya son.', image: 'img/hizmet-rezervasyon.svg', serviceSlug: 'rezervasyon', active: true },
    { id: 's4', title: 'Elektrikli Araçlar İçin Hızlı Şarj', subtitle: 'Park ederken şarj edin; 22 kW AC ve 60 kW DC istasyonlar.', image: 'img/hizmet-sarj.svg', serviceSlug: 'ev-sarj', active: true },
  ],
  services: [
    {
      slug: 'saatlik-park', name: 'Saatlik Park', short: 'Kısa süreli, esnek ve şeffaf ücretli park hizmeti.',
      description: 'Saatlik park hizmetimiz, şehir merkezinde kısa süreli işleri olan sürücüler için tasarlandı. Plaka tanıma sistemi sayesinde bilet almadan giriş yapar, çıkışta yalnızca kaldığınız süre kadar ödersiniz. Tüm alanlar 7/24 kamera ile izlenir ve aydınlatılır.',
      price: '40 ₺ / saat', priceNote: 'İlk 15 dakika ücretsiz, günlük üst sınır 250 ₺',
      features: ['Plaka tanıma ile biletsiz giriş-çıkış', 'Temassız kart, QR ve mobil ödeme', '7/24 kamera ve güvenlik görevlisi', 'Engelli ve aile park alanları'],
      images: ['img/hizmet-saatlik.svg', 'img/galeri-1.svg', 'img/galeri-2.svg'],
    },
    {
      slug: 'abonelik', name: 'Aylık Abonelik', short: 'Size ayrılmış alanla her gün sorunsuz park.',
      description: 'Her gün aynı bölgeye gelen çalışanlar ve bölge sakinleri için aylık abonelik paketleri sunuyoruz. Abonelere ayrılmış alanlar, kartlı veya plakalı geçiş ve otomatik ödeme talimatı ile park etmek rutin bir iş olmaktan çıkar.',
      price: '1.750 ₺ / ay', priceNote: '3 aylık peşin ödemede %10, kurumsal paketlerde %30\'a varan indirim',
      features: ['Abonelere ayrılmış rezerve alan', 'Kartlı / plakalı sınırsız giriş', 'Kurumsal filo paketleri', 'Mobil uygulamadan fatura takibi'],
      images: ['img/hizmet-abonelik.svg', 'img/galeri-3.svg', 'img/galeri-1.svg'],
    },
    {
      slug: 'rezervasyon', name: 'Online Rezervasyon', short: 'Gitmeden önce yerinizi web sitesinden ayırın.',
      description: 'Maç, konser, hastane randevusu veya iş toplantısı… Yoğun saatlerde boş yer aramak yerine park alanınızı önceden ayırtın. Rezervasyonunuz seçtiğiniz saatten itibaren 30 dakika boyunca tutulur.',
      price: '15 ₺ rezervasyon bedeli', priceNote: 'Rezervasyon bedeli park ücretinden düşülür',
      features: ['Otopark, kat ve alan seçimi', '30 dakika ücretsiz bekletme', 'Plakanıza tanımlı QR giriş kodu', 'Ücretsiz iptal (1 saat öncesine kadar)'],
      images: ['img/hizmet-rezervasyon.svg', 'img/galeri-2.svg', 'img/galeri-3.svg'],
    },
    {
      slug: 'vale', name: 'Vale Hizmeti', short: 'Aracınızı girişte teslim edin, gerisini bize bırakın.',
      description: 'AVM ve hastane otoparklarımızda sigortalı ve eğitimli vale ekibimiz aracınızı girişte teslim alır ve sizin için park eder. Dönüşte SMS ile aracınızı çağırabilirsiniz.',
      price: '120 ₺ / kullanım', priceNote: 'Park ücreti hariçtir, abonelere %50 indirim',
      features: ['Sigortalı ve eğitimli vale personeli', 'SMS ile araç çağırma', 'Hasar tespit fotoğrafı', 'Hafta içi 08.00-22.00'],
      images: ['img/hizmet-vale.svg', 'img/galeri-1.svg', 'img/galeri-3.svg'],
    },
    {
      slug: 'ev-sarj', name: 'Elektrikli Araç Şarjı', short: 'Park ederken aracınızı şarj edin.',
      description: 'Merkez ve AVM otoparklarımızda toplam 24 adet elektrikli araç şarj noktası bulunur. Şarj istasyonlarının doluluk durumunu web sitemizden anlık olarak takip edebilirsiniz.',
      price: '9,90 ₺ / kWh (AC)', priceNote: 'DC hızlı şarj 13,90 ₺ / kWh, park ücreti ayrıca alınır',
      features: ['22 kW AC ve 60 kW DC istasyonlar', 'Type 2 ve CCS soketler', 'Anlık şarj noktası doluluğu', 'Yeşil enerji sertifikalı elektrik'],
      images: ['img/hizmet-sarj.svg', 'img/galeri-2.svg', 'img/galeri-1.svg'],
    },
  ],
  announcements: [
    { id: 'a1', title: 'Merkez Otoparkı 4. Kat Kullanıma Açıldı', category: 'Duyuru', date: '2026-12-02', summary: 'Kapasitemiz 60 yeni park alanıyla artırıldı.', content: 'SpotPark Merkez Katlı Otoparkı\'nın yenilenen 4. katı 2 Aralık 2026 itibarıyla hizmete girmiştir. Yeni katta 60 standart, 4 engelli ve 6 elektrikli araç şarj alanı bulunmaktadır. Kat içi yönlendirme ekranları sayesinde boş alanlar giriş rampasından itibaren görülebilir.', image: 'img/otopark-merkez.svg', attachments: [{ name: 'kat-plani-4.pdf', type: 'pdf' }] },
    { id: 'a2', title: 'Yılbaşı Kampanyası: Abonelikte 3 Ay Al 2 Öde', category: 'Kampanya', date: '2026-11-28', summary: '31 Aralık\'a kadar yapılan yeni aboneliklerde geçerli.', content: '31 Aralık 2026 tarihine kadar başlatılan 3 aylık abonelik paketlerinde son ayın ücreti alınmaz. Kampanya bireysel abonelikler için geçerlidir ve diğer indirimlerle birleştirilemez.', image: 'img/hizmet-abonelik.svg', attachments: [{ name: 'kampanya-kosullari.docx', type: 'word' }] },
    { id: 'a3', title: 'Hastane Otoparkında Ücretsiz Vale Dönemi', category: 'Fırsat', date: '2026-11-20', summary: '65 yaş üstü ziyaretçilere vale hizmeti ücretsiz.', content: 'Hastane otoparkımızda 65 yaş ve üzeri ziyaretçilerimiz ile engelli sürücülerimize vale hizmeti Ocak 2027 sonuna kadar ücretsiz sunulmaktadır. Hizmetten yararlanmak için girişteki vale noktasına kimlik göstermeniz yeterlidir.', image: 'img/hizmet-vale.svg', attachments: [] },
    { id: 'a4', title: 'Elektrikli Araç Şarj Ünitesi Sayısı 24\'e Çıktı', category: 'Duyuru', date: '2026-11-12', summary: 'AVM otoparkına 8 yeni hızlı şarj noktası eklendi.', content: 'AVM otoparkımıza eklenen 8 adet 60 kW DC hızlı şarj ünitesi ile toplam şarj noktası sayımız 24\'e yükselmiştir. Şarj noktalarının anlık doluluk bilgisine "Boş Yer Bul" sayfasından ulaşabilirsiniz.', image: 'img/hizmet-sarj.svg', attachments: [{ name: 'sarj-istasyonu-gorseli.png', type: 'image' }] },
    { id: 'a5', title: 'Mobil Ödeme ile %10 İndirim', category: 'Kampanya', date: '2026-11-03', summary: 'QR kod ile yapılan ödemelerde ay sonuna kadar indirim.', content: 'Çıkış bariyerlerindeki QR kodu okutarak yaptığınız tüm saatlik park ödemelerinde %10 indirim uygulanır. İndirim ödeme ekranında otomatik olarak yansıtılır.', image: 'img/hizmet-saatlik.svg', attachments: [] },
    { id: 'a6', title: 'Sahil Otoparkında Bakım Çalışması', category: 'Duyuru', date: '2026-10-25', summary: 'B blok alanları 27-28 Ekim\'de kapalı olacaktır.', content: 'Zemin yenileme ve çizgi boyama çalışmaları nedeniyle Sahil Açık Otoparkı B blok alanları 27-28 Ekim 2026 tarihlerinde hizmet veremeyecektir. A ve C bloklar açık kalacaktır.', image: 'img/otopark-sahil.svg', attachments: [{ name: 'bakim-takvimi.pdf', type: 'pdf' }] },
    { id: 'a7', title: 'Öğrencilere Özel Abonelik Fırsatı', category: 'Fırsat', date: '2026-10-10', summary: 'Geçerli öğrenci belgesiyle aylık abonelikte %25 indirim.', content: 'Üniversite ve meslek yüksekokulu öğrencileri, geçerli öğrenci belgelerini yükleyerek aylık abonelik paketlerinde %25 indirimden yararlanabilir.', image: 'img/galeri-3.svg', attachments: [{ name: 'basvuru-formu.docx', type: 'word' }] },
  ],
  units: [
    { slug: 'merkez-katli-otopark', buildingId: '1', name: 'Merkez Katlı Otopark', district: 'İzmit', address: 'Kozluk Mah. Cumhuriyet Cad. No:12, İzmit / Kocaeli', hours: '7/24', hourlyPrice: 40, description: '5 katlı, kapalı ve iklimlendirmeli merkez otoparkımız şehir merkezine ve çarşıya yürüme mesafesindedir.', features: ['5 kat, 250 alan', '12 EV şarj noktası', 'Plaka tanıma', 'Engelli asansörü'], image: 'img/otopark-merkez.svg' },
    { slug: 'sahil-acik-otopark', buildingId: '2', name: 'Sahil Açık Otopark', district: 'İzmit', address: 'Yeni Mah. Sahil Yolu No:3, İzmit / Kocaeli', hours: '06.00 - 01.00', hourlyPrice: 30, description: 'Sahil yürüyüş yoluna ve etkinlik alanlarına komşu, geniş manevra alanlı açık otopark.', features: ['3 blok, 120 alan', 'Karavan ve minibüs alanı', 'Bisiklet parkı', 'Gece aydınlatması'], image: 'img/otopark-sahil.svg' },
    { slug: 'hastane-otoparki', buildingId: '3', name: 'Hastane Otoparkı', district: 'Başiskele', address: 'Seymen Mah. Sağlık Sok. No:1, Başiskele / Kocaeli', hours: '7/24', hourlyPrice: 25, description: 'Hasta ve ziyaretçilerin hastane girişine en kısa yoldan ulaşabilmesi için tasarlanmış 4 katlı otopark.', features: ['4 kat, 180 alan', 'Ücretsiz vale (65+)', 'Ambulans öncelikli şerit', 'Tekerlekli sandalye noktası'], image: 'img/otopark-hastane.svg' },
    { slug: 'avm-otoparki', buildingId: '4', name: 'AVM Otoparkı', district: 'Kartepe', address: 'Uzuntarla Mah. AVM Cad. No:5, Kartepe / Kocaeli', hours: '09.00 - 23.00', hourlyPrice: 20, description: 'AVM ziyaretçilerine ilk 3 saat indirimli park ve hızlı şarj imkânı sunan yeraltı otoparkı.', features: ['2 kat, 160 alan', '8 DC hızlı şarj', 'Vale hizmeti', 'Alışverişe göre indirim'], image: 'img/otopark-avm.svg' },
  ],
  stats: {
    counters: [
      { id: 'c1', label: 'Otopark', value: 4 },
      { id: 'c2', label: 'Toplam Park Alanı', value: 710 },
      { id: 'c3', label: 'Yıllık Araç Girişi', value: 486, suffix: ' bin' },
      { id: 'c4', label: 'Aktif Abone', value: 1240 },
      { id: 'c5', label: 'EV Şarj Noktası', value: 24 },
      { id: 'c6', label: 'Personel', value: 58 },
    ],
    yearly: [
      { year: '2021', vehicles: 212 }, { year: '2022', vehicles: 268 }, { year: '2023', vehicles: 331 },
      { year: '2024', vehicles: 389 }, { year: '2025', vehicles: 442 }, { year: '2026', vehicles: 486 },
    ],
    monthlyOccupancy: [
      { month: 'Oca', rate: 58 }, { month: 'Şub', rate: 61 }, { month: 'Mar', rate: 64 }, { month: 'Nis', rate: 66 },
      { month: 'May', rate: 70 }, { month: 'Haz', rate: 74 }, { month: 'Tem', rate: 79 }, { month: 'Ağu', rate: 81 },
      { month: 'Eyl', rate: 72 }, { month: 'Eki', rate: 69 }, { month: 'Kas', rate: 71 }, { month: 'Ara', rate: 76 },
    ],
    serviceShare: [
      { name: 'Saatlik Park', value: 52 }, { name: 'Abonelik', value: 27 }, { name: 'Rezervasyon', value: 11 },
      { name: 'Vale', value: 6 }, { name: 'EV Şarj', value: 4 },
    ],
    satisfaction: [
      { label: 'Çok memnun', value: 48 }, { label: 'Memnun', value: 34 }, { label: 'Kararsız', value: 11 }, { label: 'Memnun değil', value: 7 },
    ],
  },
  page: {
    aboutTitle: 'Şehirde park etmeyi kolaylaştırıyoruz',
    about: 'SpotPark, 2019 yılında Kocaeli\'de kurulan ve şehir içi park sorununa teknoloji ile çözüm üreten bir otopark işletmeciliği firmasıdır. Dört farklı noktadaki 710 park alanımızı tek bir yönetim sistemi üzerinden izliyor; boş alan bilgisini sürücülerle anlık olarak paylaşıyoruz. Plaka tanıma, online rezervasyon ve mobil ödeme altyapımız ile sürücülerin park yeri aramak için harcadığı zamanı azaltmayı, şehir trafiğini ve karbon salımını düşürmeyi hedefliyoruz.',
    aboutHighlights: ['2019\'dan beri Kocaeli\'de', '4 otopark, 710 park alanı', 'Yılda 486 bin araç girişi', '%82 müşteri memnuniyeti'],
    mission: 'Sürücülere güvenli, erişilebilir ve şeffaf ücretli park alanları sunmak; otopark doluluğunu anlık paylaşarak şehir içinde park yeri arama süresini ve buna bağlı trafik yükünü azaltmak.',
    vision: 'Türkiye\'nin orta ölçekli şehirlerinde akıllı otopark yönetimi denince ilk akla gelen, verisini şehirle paylaşan ve sıfır emisyon hedefine katkı veren otopark ağı olmak.',
    values: ['Güvenlik', 'Şeffaflık', 'Erişilebilirlik', 'Sürdürülebilirlik', 'Müşteri odaklılık'],
    companyName: 'SpotPark Otopark Yönetimi',
    shortIntro: 'SpotPark; Kocaeli\'deki 4 otoparkta saatlik park, abonelik, rezervasyon, vale ve elektrikli araç şarj hizmeti sunar.',
    address: 'Kozluk Mah. Cumhuriyet Cad. No:12, 41100 İzmit / Kocaeli',
    phone: '+90 262 000 00 00',
    email: 'info@spotpark.example',
    crmEmail: 'musteri.iliskileri@spotpark.example',
    mapQuery: 'İzmit, Kocaeli',
    social: { instagram: 'https://instagram.com/', x: 'https://x.com/', linkedin: 'https://linkedin.com/', youtube: 'https://youtube.com/' },
    designer: 'İrem Ceran - Kocaeli Üniversitesi Bilişim Sistemleri Mühendisliği',
  },
  messages: [
    { id: 'm1', name: 'Ayşe Y.', email: 'ayse@example.com', subject: 'Gece aydınlatması', message: 'Sahil otoparkının C blok tarafındaki aydınlatma yetersiz, iyileştirilmesini rica ederim.', type: 'Şikayet', date: '2026-12-01T19:20:00', read: false },
    { id: 'm2', name: 'Mehmet K.', email: 'mehmet@example.com', subject: 'Haftalık abonelik', message: 'Aylık yerine haftalık abonelik seçeneği de olursa çok iyi olur.', type: 'Öneri', date: '2026-11-27T10:05:00', read: true },
  ],
};

/* ---------- Otopark işletim verileri (otoparklar, katlar, bölümler, alanlar, araçlar) ---------- */
function buildDefaultOps() {
  const buildings = [
    { id: '1', name: 'Merkez Katlı Otopark', address: 'Kozluk Mah. Cumhuriyet Cad. No:12, İzmit / Kocaeli', description: '5 katlı kapalı otopark', floorCount: 5, totalSpots: 250, occupiedSpots: 168 },
    { id: '2', name: 'Sahil Açık Otopark', address: 'Yeni Mah. Sahil Yolu No:3, İzmit / Kocaeli', description: '3 bloklu açık otopark', floorCount: 3, totalSpots: 120, occupiedSpots: 76 },
    { id: '3', name: 'Hastane Otoparkı', address: 'Seymen Mah. Sağlık Sok. No:1, Başiskele / Kocaeli', description: '4 katlı hastane otoparkı', floorCount: 4, totalSpots: 180, occupiedSpots: 161 },
    { id: '4', name: 'AVM Otoparkı', address: 'Uzuntarla Mah. AVM Cad. No:5, Kartepe / Kocaeli', description: '2 katlı yeraltı otoparkı', floorCount: 2, totalSpots: 160, occupiedSpots: 58 },
  ];
  // Örnek kat, bölüm ve alanlar sabit bir tohumla üretilir (her açılışta aynı sonuç)
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const statuses = ['available', 'occupied', 'reserved', 'maintenance'];
  const statusWeights = [0.45, 0.4, 0.1, 0.05];
  const types = ['standard', 'compact', 'oversized'];
  const featureSets = [[], [], ['ev_charging'], ['handicap'], ['premium'], ['ev_charging', 'premium']];
  const floors = [], bays = [], spots = [];
  const plan = { '1': 3, '2': 2, '3': 2, '4': 2 };
  let fi = 0, bi = 0;
  buildings.forEach(b => {
    for (let f = 1; f <= plan[b.id]; f++) {
      const floor = { id: 'f' + (++fi), buildingId: b.id, floorNumber: f, description: f === 1 ? 'Giriş katı' : '' };
      floors.push(floor);
      for (let k = 1; k <= 2; k++) {
        const bay = { id: 'b' + (++bi), floorId: floor.id, bayNumber: k, description: k === 1 ? 'A Bölümü' : 'B Bölümü' };
        bays.push(bay);
        const count = 10 + Math.floor(rnd() * 7);
        for (let n = 1; n <= count; n++) {
          let r = rnd(), si = 0, acc = 0;
          for (; si < statusWeights.length; si++) { acc += statusWeights[si]; if (r < acc) break; }
          spots.push({ id: 'spot_' + bay.id + '_' + n, bayId: bay.id, spotNumber: n, type: types[Math.floor(rnd() * 3)], status: statuses[Math.min(si, 3)], features: featureSets[Math.floor(rnd() * featureSets.length)], lastUpdated: new Date().toISOString() });
        }
      }
    }
  });
  const now = Date.now(), h = 3600000;
  const cars = [
    { id: 'car1', licensePlate: '41 ABC 123', buildingId: '1', spotId: 'spot_b1_1', checkInTime: new Date(now - 3 * h).toISOString(), checkOutTime: null },
    { id: 'car2', licensePlate: '34 SPT 2026', buildingId: '1', spotId: 'spot_b2_2', checkInTime: new Date(now - 2 * h).toISOString(), checkOutTime: null },
    { id: 'car3', licensePlate: '41 KOU 41', buildingId: '1', spotId: null, checkInTime: new Date(now - 8 * h).toISOString(), checkOutTime: new Date(now - 2 * h).toISOString() },
  ];
  ['spot_b1_1', 'spot_b2_2'].forEach(id => { const s = spots.find(x => x.id === id); if (s) s.status = 'occupied'; });
  const records = [
    { id: 'r1', licensePlate: '41 ABC 123', buildingId: '1', spotId: 'spot_b1_1', checkInTime: cars[0].checkInTime, checkOutTime: null },
    { id: 'r2', licensePlate: '34 SPT 2026', buildingId: '1', spotId: 'spot_b2_2', checkInTime: cars[1].checkInTime, checkOutTime: null },
    { id: 'r3', licensePlate: '41 KOU 41', buildingId: '1', spotId: 'spot_b1_3', checkInTime: cars[2].checkInTime, checkOutTime: cars[2].checkOutTime, fee: 220 },
    { id: 'r4', licensePlate: '41 DEF 456', buildingId: '1', spotId: 'spot_b3_1', checkInTime: new Date(now - 48 * h).toISOString(), checkOutTime: new Date(now - 44 * h).toISOString(), fee: 150 },
    { id: 'r5', licensePlate: '16 GHI 789', buildingId: '2', spotId: 'spot_b7_1', checkInTime: new Date(now - 26 * h).toISOString(), checkOutTime: new Date(now - 20 * h).toISOString(), fee: 165 },
    { id: 'r6', licensePlate: '41 JKL 321', buildingId: '3', spotId: 'spot_b11_4', checkInTime: new Date(now - 5 * h).toISOString(), checkOutTime: new Date(now - 4 * h).toISOString(), fee: 25 },
  ];
  const settings = { notifications: true, emailNotifications: true, smsNotifications: false, alertThreshold: 90, dataRetention: 90, autoBackup: true, backupFrequency: 'daily', sessionTimeout: 30 };
  return { buildings, floors, bays, spots, cars, records, settings };
}

/* ---------- Depolama ---------- */
const STORE_KEY = 'spotpark-html-content-v1';
const OPS_KEY = 'spotpark-html-ops-v1';
const clone = o => JSON.parse(JSON.stringify(o));

const Store = {
  _read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return Object.assign(clone(fallback), JSON.parse(raw));
    } catch (e) { /* bozuk veri veya kapalı depolama: varsayılana dön */ }
    return clone(fallback);
  },
  _write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { console.warn('Tarayıcıya kaydedilemedi (depolama kotası dolmuş olabilir).', e); return false; }
  },
  content() { return this._cache || (this._cache = this._read(STORE_KEY, DEFAULT_CONTENT)); },
  update(part, value) { const c = this.content(); c[part] = value; return this._write(STORE_KEY, c); },
  ops() { return this._ops || (this._ops = this._read(OPS_KEY, this._defOps || (this._defOps = buildDefaultOps()))); },
  saveOps() { return this._write(OPS_KEY, this.ops()); },
  resetAll() { try { localStorage.removeItem(STORE_KEY); localStorage.removeItem(OPS_KEY); } catch (e) { } this._cache = null; this._ops = null; },
};
