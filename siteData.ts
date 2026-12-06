// SpotPark ön yüz içerikleri için tipler ve varsayılan (demo) veriler.
// İçerikler yönetim panelinden düzenlenir ve tarayıcıda localStorage'da saklanır.

export interface Attachment {
  name: string;
  type: 'pdf' | 'word' | 'image' | 'other';
  size?: number;
  dataUrl?: string; // küçük dosyalar için tarayıcıda saklanan içerik
}

export interface Slide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  serviceSlug: string; // tıklanınca gidilecek hizmet detay sayfası
  active: boolean;
}

export interface Service {
  slug: string;
  name: string;
  short: string;
  description: string;
  price: string;
  priceNote: string;
  features: string[];
  images: string[];
}

export interface Announcement {
  id: string;
  title: string;
  category: 'Duyuru' | 'Kampanya' | 'Fırsat';
  date: string; // ISO tarih
  summary: string;
  content: string;
  image?: string;
  attachments: Attachment[];
}

export interface Unit {
  slug: string;
  buildingId: string; // yönetim panelindeki otopark kaydı ile eşleşir
  name: string;
  district: string;
  address: string;
  hours: string;
  hourlyPrice: number;
  description: string;
  features: string[];
  image: string;
}

export interface StatCounter {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}

export interface Statistics {
  counters: StatCounter[];
  yearly: { year: string; vehicles: number }[]; // bin araç
  monthlyOccupancy: { month: string; rate: number }[]; // %
  serviceShare: { name: string; value: number }[]; // %
  satisfaction: { label: string; value: number }[]; // %
}

export interface PageContent {
  aboutTitle: string;
  about: string;
  aboutHighlights: string[];
  mission: string;
  vision: string;
  values: string[];
  companyName: string;
  shortIntro: string;
  address: string;
  phone: string;
  email: string;
  crmEmail: string; // şikayet/öneri formunun gideceği müşteri ilişkileri adresi
  mapQuery: string;
  social: { instagram: string; x: string; linkedin: string; youtube: string };
  designer: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  type: 'Şikayet' | 'Öneri' | 'Bilgi Talebi';
  date: string;
  read: boolean;
}

export interface SiteContent {
  slides: Slide[];
  services: Service[];
  announcements: Announcement[];
  units: Unit[];
  stats: Statistics;
  page: PageContent;
  messages: ContactMessage[];
}

// Görseller derleme sırasında data URI olarak pakete gömülür; site tek dosya hâlinde bile çalışır.
const images = import.meta.glob('../assets/img/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export const img = (n: string) => images[`../assets/img/${n}.svg`] ?? '';

export const defaultContent: SiteContent = {
  slides: [
    { id: 's1', title: 'Saatlik Park, Dakikasına Kadar Adil Ücret', subtitle: 'Şehrin merkezinde 7/24 güvenli park. İlk 15 dakika ücretsiz.', image: img('hizmet-saatlik'), serviceSlug: 'saatlik-park', active: true },
    { id: 's2', title: 'Aylık Abonelikle Yerin Hep Hazır', subtitle: 'Size ayrılmış alan, kartlı geçiş ve %30\'a varan tasarruf.', image: img('hizmet-abonelik'), serviceSlug: 'abonelik', active: true },
    { id: 's3', title: 'Online Rezervasyon: Gitmeden Yerini Ayır', subtitle: 'Etkinlik ve iş günlerinde boş yer aramaya son.', image: img('hizmet-rezervasyon'), serviceSlug: 'rezervasyon', active: true },
    { id: 's4', title: 'Elektrikli Araçlar İçin Hızlı Şarj', subtitle: 'Park ederken şarj edin; 22 kW AC ve 60 kW DC istasyonlar.', image: img('hizmet-sarj'), serviceSlug: 'ev-sarj', active: true },
  ],
  services: [
    {
      slug: 'saatlik-park', name: 'Saatlik Park', short: 'Kısa süreli, esnek ve şeffaf ücretli park hizmeti.',
      description: 'Saatlik park hizmetimiz, şehir merkezinde kısa süreli işleri olan sürücüler için tasarlandı. Plaka tanıma sistemi sayesinde bilet almadan giriş yapar, çıkışta yalnızca kaldığınız süre kadar ödersiniz. Tüm alanlar 7/24 kamera ile izlenir ve aydınlatılır.',
      price: '40 ₺ / saat', priceNote: 'İlk 15 dakika ücretsiz, günlük üst sınır 250 ₺',
      features: ['Plaka tanıma ile biletsiz giriş-çıkış', 'Temassız kart, QR ve mobil ödeme', '7/24 kamera ve güvenlik görevlisi', 'Engelli ve aile park alanları'],
      images: [img('hizmet-saatlik'), img('galeri-1'), img('galeri-2')],
    },
    {
      slug: 'abonelik', name: 'Aylık Abonelik', short: 'Size ayrılmış alanla her gün sorunsuz park.',
      description: 'Her gün aynı bölgeye gelen çalışanlar ve bölge sakinleri için aylık abonelik paketleri sunuyoruz. Abonelere ayrılmış alanlar, kartlı veya plakalı geçiş ve otomatik ödeme talimatı ile park etmek rutin bir iş olmaktan çıkar.',
      price: '1.750 ₺ / ay', priceNote: '3 aylık peşin ödemede %10, kurumsal paketlerde %30\'a varan indirim',
      features: ['Abonelere ayrılmış rezerve alan', 'Kartlı / plakalı sınırsız giriş', 'Kurumsal filo paketleri', 'Mobil uygulamadan fatura takibi'],
      images: [img('hizmet-abonelik'), img('galeri-3'), img('galeri-1')],
    },
    {
      slug: 'rezervasyon', name: 'Online Rezervasyon', short: 'Gitmeden önce yerinizi web sitesinden ayırın.',
      description: 'Maç, konser, hastane randevusu veya iş toplantısı… Yoğun saatlerde boş yer aramak yerine park alanınızı önceden ayırtın. Rezervasyonunuz seçtiğiniz saatten itibaren 30 dakika boyunca tutulur.',
      price: '15 ₺ rezervasyon bedeli', priceNote: 'Rezervasyon bedeli park ücretinden düşülür',
      features: ['Otopark, kat ve alan seçimi', '30 dakika ücretsiz bekletme', 'Plakanıza tanımlı QR giriş kodu', 'Ücretsiz iptal (1 saat öncesine kadar)'],
      images: [img('hizmet-rezervasyon'), img('galeri-2'), img('galeri-3')],
    },
    {
      slug: 'vale', name: 'Vale Hizmeti', short: 'Aracınızı girişte teslim edin, gerisini bize bırakın.',
      description: 'AVM ve hastane otoparklarımızda sigortalı ve eğitimli vale ekibimiz aracınızı girişte teslim alır ve sizin için park eder. Dönüşte SMS ile aracınızı çağırabilirsiniz.',
      price: '120 ₺ / kullanım', priceNote: 'Park ücreti hariçtir, abonelere %50 indirim',
      features: ['Sigortalı ve eğitimli vale personeli', 'SMS ile araç çağırma', 'Hasar tespit fotoğrafı', 'Hafta içi 08.00-22.00'],
      images: [img('hizmet-vale'), img('galeri-1'), img('galeri-3')],
    },
    {
      slug: 'ev-sarj', name: 'Elektrikli Araç Şarjı', short: 'Park ederken aracınızı şarj edin.',
      description: 'Merkez ve AVM otoparklarımızda toplam 24 adet elektrikli araç şarj noktası bulunur. Şarj istasyonlarının doluluk durumunu web sitemizden anlık olarak takip edebilirsiniz.',
      price: '9,90 ₺ / kWh (AC)', priceNote: 'DC hızlı şarj 13,90 ₺ / kWh, park ücreti ayrıca alınır',
      features: ['22 kW AC ve 60 kW DC istasyonlar', 'Type 2 ve CCS soketler', 'Anlık şarj noktası doluluğu', 'Yeşil enerji sertifikalı elektrik'],
      images: [img('hizmet-sarj'), img('galeri-2'), img('galeri-1')],
    },
  ],
  announcements: [
    { id: 'a1', title: 'Merkez Otoparkı 4. Kat Kullanıma Açıldı', category: 'Duyuru', date: '2026-12-02', summary: 'Kapasitemiz 60 yeni park alanıyla artırıldı.', content: 'SpotPark Merkez Katlı Otoparkı\'nın yenilenen 4. katı 2 Aralık 2026 itibarıyla hizmete girmiştir. Yeni katta 60 standart, 4 engelli ve 6 elektrikli araç şarj alanı bulunmaktadır. Kat içi yönlendirme ekranları sayesinde boş alanlar giriş rampasından itibaren görülebilir.', image: img('otopark-merkez'), attachments: [{ name: 'kat-plani-4.pdf', type: 'pdf' }] },
    { id: 'a2', title: 'Yılbaşı Kampanyası: Abonelikte 3 Ay Al 2 Öde', category: 'Kampanya', date: '2026-11-28', summary: '31 Aralık\'a kadar yapılan yeni aboneliklerde geçerli.', content: '31 Aralık 2026 tarihine kadar başlatılan 3 aylık abonelik paketlerinde son ayın ücreti alınmaz. Kampanya bireysel abonelikler için geçerlidir ve diğer indirimlerle birleştirilemez.', image: img('hizmet-abonelik'), attachments: [{ name: 'kampanya-kosullari.docx', type: 'word' }] },
    { id: 'a3', title: 'Hastane Otoparkında Ücretsiz Vale Dönemi', category: 'Fırsat', date: '2026-11-20', summary: '65 yaş üstü ziyaretçilere vale hizmeti ücretsiz.', content: 'Hastane otoparkımızda 65 yaş ve üzeri ziyaretçilerimiz ile engelli sürücülerimize vale hizmeti Ocak 2027 sonuna kadar ücretsiz sunulmaktadır. Hizmetten yararlanmak için girişteki vale noktasına kimlik göstermeniz yeterlidir.', image: img('hizmet-vale'), attachments: [] },
    { id: 'a4', title: 'Elektrikli Araç Şarj Ünitesi Sayısı 24\'e Çıktı', category: 'Duyuru', date: '2026-11-12', summary: 'AVM otoparkına 8 yeni hızlı şarj noktası eklendi.', content: 'AVM otoparkımıza eklenen 8 adet 60 kW DC hızlı şarj ünitesi ile toplam şarj noktası sayımız 24\'e yükselmiştir. Şarj noktalarının anlık doluluk bilgisine "Boş Yer Bul" sayfasından ulaşabilirsiniz.', image: img('hizmet-sarj'), attachments: [{ name: 'sarj-istasyonu-gorseli.png', type: 'image' }] },
    { id: 'a5', title: 'Mobil Ödeme ile %10 İndirim', category: 'Kampanya', date: '2026-11-03', summary: 'QR kod ile yapılan ödemelerde ay sonuna kadar indirim.', content: 'Çıkış bariyerlerindeki QR kodu okutarak yaptığınız tüm saatlik park ödemelerinde %10 indirim uygulanır. İndirim ödeme ekranında otomatik olarak yansıtılır.', image: img('hizmet-saatlik'), attachments: [] },
    { id: 'a6', title: 'Sahil Otoparkında Bakım Çalışması', category: 'Duyuru', date: '2026-10-25', summary: 'B blok alanları 27-28 Ekim\'de kapalı olacaktır.', content: 'Zemin yenileme ve çizgi boyama çalışmaları nedeniyle Sahil Açık Otoparkı B blok alanları 27-28 Ekim 2026 tarihlerinde hizmet veremeyecektir. A ve C bloklar açık kalacaktır.', image: img('otopark-sahil'), attachments: [{ name: 'bakim-takvimi.pdf', type: 'pdf' }] },
    { id: 'a7', title: 'Öğrencilere Özel Abonelik Fırsatı', category: 'Fırsat', date: '2026-10-10', summary: 'Geçerli öğrenci belgesiyle aylık abonelikte %25 indirim.', content: 'Üniversite ve meslek yüksekokulu öğrencileri, geçerli öğrenci belgelerini yükleyerek aylık abonelik paketlerinde %25 indirimden yararlanabilir.', image: img('galeri-3'), attachments: [{ name: 'basvuru-formu.docx', type: 'word' }] },
  ],
  units: [
    { slug: 'merkez-katli-otopark', buildingId: '1', name: 'Merkez Katlı Otopark', district: 'İzmit', address: 'Kozluk Mah. Cumhuriyet Cad. No:12, İzmit / Kocaeli', hours: '7/24', hourlyPrice: 40, description: '5 katlı, kapalı ve iklimlendirmeli merkez otoparkımız şehir merkezine ve çarşıya yürüme mesafesindedir.', features: ['5 kat, 250 alan', '12 EV şarj noktası', 'Plaka tanıma', 'Engelli asansörü'], image: img('otopark-merkez') },
    { slug: 'sahil-acik-otopark', buildingId: '2', name: 'Sahil Açık Otopark', district: 'İzmit', address: 'Yeni Mah. Sahil Yolu No:3, İzmit / Kocaeli', hours: '06.00 - 01.00', hourlyPrice: 30, description: 'Sahil yürüyüş yoluna ve etkinlik alanlarına komşu, geniş manevra alanlı açık otopark.', features: ['3 blok, 120 alan', 'Karavan ve minibüs alanı', 'Bisiklet parkı', 'Gece aydınlatması'], image: img('otopark-sahil') },
    { slug: 'hastane-otoparki', buildingId: '3', name: 'Hastane Otoparkı', district: 'Başiskele', address: 'Seymen Mah. Sağlık Sok. No:1, Başiskele / Kocaeli', hours: '7/24', hourlyPrice: 25, description: 'Hasta ve ziyaretçilerin hastane girişine en kısa yoldan ulaşabilmesi için tasarlanmış 4 katlı otopark.', features: ['4 kat, 180 alan', 'Ücretsiz vale (65+)', 'Ambulans öncelikli şerit', 'Tekerlekli sandalye noktası'], image: img('otopark-hastane') },
    { slug: 'avm-otoparki', buildingId: '4', name: 'AVM Otoparkı', district: 'Kartepe', address: 'Uzuntarla Mah. AVM Cad. No:5, Kartepe / Kocaeli', hours: '09.00 - 23.00', hourlyPrice: 20, description: 'AVM ziyaretçilerine ilk 3 saat indirimli park ve hızlı şarj imkânı sunan yeraltı otoparkı.', features: ['2 kat, 160 alan', '8 DC hızlı şarj', 'Vale hizmeti', 'Alışverişe göre indirim'], image: img('otopark-avm') },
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
