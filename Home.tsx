import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ShieldCheckIcon, SmartphoneIcon, ZapIcon, ClockIcon, MapPinIcon } from 'lucide-react';
import HeroSlider from '@/components/public/HeroSlider';
import AnnouncementModal, { categoryCls } from '@/components/public/AnnouncementModal';
import { useSiteContent, formatDate } from '@/contexts/SiteContentContext';
import { useBuildings } from '@/contexts/BuildingsContext';
import { Announcement } from '@/data/siteData';

export const sortByDateDesc = (a: Announcement, b: Announcement) => b.date.localeCompare(a.date);

export default function Home() {
  const { content } = useSiteContent();
  const { buildings } = useBuildings();
  const [selected, setSelected] = useState<Announcement | null>(null);
  const latest = [...content.announcements].sort(sortByDateDesc).slice(0, 5);
  const slides = content.slides.filter(s => s.active);

  const totalSpots = buildings.reduce((t, b) => t + b.totalSpots, 0);
  const free = buildings.reduce((t, b) => t + (b.totalSpots - b.occupiedSpots), 0);

  return (
    <>
      <HeroSlider slides={slides} />

      {/* Anlık doluluk şeridi */}
      <section className="relative z-30 -mt-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white shadow-xl ring-1 ring-black/5 p-6 grid gap-6 md:grid-cols-[1.618fr_1fr] items-center">
          <div>
            <p className="text-sm font-semibold text-primary-700">Şu anda</p>
            <p className="text-2xl md:text-3xl font-bold text-neutral-900">{content.units.length} otoparkımızda <span className="text-green-700">{free}</span> / {totalSpots} alan boş</p>
            <p className="text-neutral-600 mt-1">Doluluk bilgisi otopark yönetim sisteminden anlık olarak alınır.</p>
          </div>
          <Link to="/bos-yer-bul" className="inline-flex justify-center items-center gap-2 rounded-xl bg-neutral-900 px-6 py-4 text-lg font-semibold text-white hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-700">
            <MapPinIcon className="h-5 w-5 text-primary-400" /> Boş Yer Bul
          </Link>
        </div>
      </section>

      {/* Hizmetler */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20" aria-labelledby="hizmetler-baslik">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-700">Ne sunuyoruz?</p>
            <h2 id="hizmetler-baslik" className="text-3xl font-bold text-neutral-900">Ürünlerimiz (Park Hizmetleri)</h2>
          </div>
          <Link to="/hizmetler" className="inline-flex items-center gap-1 font-semibold text-primary-700 hover:underline">Tüm ürünlerimiz <ArrowRightIcon className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.services.slice(0, 3).map(s => (
            <Link key={s.slug} to={`/hizmetler/${s.slug}`} className="group card hover:shadow-xl transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-700">
              <div className="aspect-[16/9] overflow-hidden"><img src={s.images[0]} alt="" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-neutral-900 group-hover:text-primary-700">{s.name}</h3>
                <p className="mt-2 text-neutral-600">{s.short}</p>
                <p className="mt-4 font-bold text-primary-700">{s.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Duyurular */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20" aria-labelledby="duyuru-baslik">
        <div className="grid gap-10 lg:grid-cols-[1.618fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-700">Güncel</p>
            <h2 id="duyuru-baslik" className="text-3xl font-bold text-neutral-900 mb-6">Duyurular, Fırsatlar ve Kampanyalar</h2>
            <ul className="space-y-3">
              {latest.map(a => (
                <li key={a.id}>
                  <button type="button" onClick={() => setSelected(a)}
                    className="w-full text-left flex gap-4 items-center rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5 hover:ring-primary-300 hover:shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-700">
                    <div className="hidden sm:flex flex-col items-center justify-center h-16 w-16 rounded-lg bg-primary-50 text-primary-800 shrink-0">
                      <span className="text-2xl font-bold leading-none">{new Date(a.date).getDate()}</span>
                      <span className="text-xs uppercase">{new Date(a.date).toLocaleDateString('tr-TR', { month: 'short' })}</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`badge ${categoryCls[a.category]}`}>{a.category}</span>
                        <span className="sm:hidden text-xs text-neutral-600">{formatDate(a.date)}</span>
                      </div>
                      <h3 className="font-semibold text-neutral-900 truncate">{a.title}</h3>
                      <p className="text-sm text-neutral-600 truncate">{a.summary}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
            <Link to="/duyurular" className="mt-6 inline-flex items-center gap-2 rounded-lg border-2 border-primary-700 px-5 py-2.5 font-semibold text-primary-700 hover:bg-primary-700 hover:text-white transition-colors">
              Daha Fazla <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <aside className="rounded-2xl bg-neutral-900 text-white p-8 self-start">
            <h3 className="text-2xl font-bold">Neden SpotPark?</h3>
            <ul className="mt-6 space-y-5">
              {[
                { i: ShieldCheckIcon, t: '7/24 Güvenlik', d: 'Kamera, aydınlatma ve güvenlik görevlisi.' },
                { i: SmartphoneIcon, t: 'Biletsiz Giriş', d: 'Plaka tanıma ve QR ile temassız ödeme.' },
                { i: ZapIcon, t: 'EV Şarj', d: '24 elektrikli araç şarj noktası.' },
                { i: ClockIcon, t: 'Adil Ücret', d: 'İlk 15 dakika ücretsiz, dakika bazlı ücret.' },
              ].map(x => (
                <li key={x.t} className="flex gap-4">
                  <span className="grid place-items-center h-11 w-11 shrink-0 rounded-lg bg-primary-700"><x.i className="h-6 w-6" /></span>
                  <div><p className="font-semibold">{x.t}</p><p className="text-sm text-neutral-300">{x.d}</p></div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Otoparklar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20" aria-labelledby="otopark-baslik">
        <h2 id="otopark-baslik" className="text-3xl font-bold text-neutral-900 mb-8">Birimlerimiz (Otoparklarımız)</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.units.map(u => {
            const b = buildings.find(x => x.id === u.buildingId);
            const rate = b && b.totalSpots ? Math.round((b.occupiedSpots / b.totalSpots) * 100) : 0;
            return (
              <Link key={u.slug} to={`/otoparklar/${u.slug}`} className="group card hover:shadow-xl transition-shadow">
                <img src={u.image} alt="" className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-semibold text-neutral-900 group-hover:text-primary-700">{u.name}</h3>
                  <p className="text-sm text-neutral-600 flex items-center gap-1"><MapPinIcon className="h-4 w-4" />{u.district}</p>
                  {b && (
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-neutral-700"><span>Doluluk</span><span>%{rate}</span></div>
                      <div className="mt-1 h-2 rounded-full bg-neutral-200"><div className={`h-2 rounded-full ${rate > 85 ? 'bg-red-600' : rate > 60 ? 'bg-yellow-500' : 'bg-green-600'}`} style={{ width: `${rate}%` }} /></div>
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <AnnouncementModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
