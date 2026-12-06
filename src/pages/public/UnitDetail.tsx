import { useParams, Link } from 'react-router-dom';
import { MapPinIcon, ClockIcon, CheckIcon, CarIcon } from 'lucide-react';
import PageHero from '@/components/public/PageHero';
import { useSiteContent } from '@/contexts/SiteContentContext';
import { useBuildings } from '@/contexts/BuildingsContext';
import NotFoundPublic from './NotFoundPublic';

export default function UnitDetail() {
  const { slug } = useParams();
  const { content } = useSiteContent();
  const { buildings } = useBuildings();
  const u = content.units.find(x => x.slug === slug);
  if (!u) return <NotFoundPublic />;
  const b = buildings.find(x => x.id === u.buildingId);
  const free = b ? b.totalSpots - b.occupiedSpots : null;

  return (
    <>
      <PageHero title={u.name} subtitle={u.description} crumbs={[{ label: 'Otoparklarımız', to: '/otoparklar' }, { label: u.name }]} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-10 lg:grid-cols-[1.618fr_1fr]">
        <div>
          <img src={u.image} alt={`${u.name} illüstrasyonu`} className="w-full aspect-video object-cover rounded-2xl shadow" />
          <h2 className="mt-8 text-2xl font-bold">Olanaklar</h2>
          <ul className="mt-4 grid sm:grid-cols-2 gap-3">
            {u.features.map(f => <li key={f} className="flex gap-2 rounded-lg bg-white p-3 ring-1 ring-black/5"><CheckIcon className="h-5 w-5 text-green-700" />{f}</li>)}
          </ul>
          <div className="mt-8 rounded-2xl overflow-hidden ring-1 ring-black/5">
            <iframe title={`${u.name} harita konumu`} className="w-full h-72" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(u.address)}&z=15&output=embed`} />
          </div>
        </div>
        <aside className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5 self-start space-y-4">
          {free !== null && (
            <div className="rounded-xl bg-green-50 p-4 text-center">
              <p className="text-sm text-green-800">Şu an boş alan</p>
              <p className="text-4xl font-bold text-green-800">{free}</p>
              <p className="text-sm text-green-800">/ {b!.totalSpots} toplam</p>
            </div>
          )}
          <p className="flex gap-2"><MapPinIcon className="h-5 w-5 text-primary-700 shrink-0" />{u.address}</p>
          <p className="flex gap-2"><ClockIcon className="h-5 w-5 text-primary-700 shrink-0" />{u.hours}</p>
          <p className="flex gap-2"><CarIcon className="h-5 w-5 text-primary-700 shrink-0" />{u.hourlyPrice} ₺ / saat</p>
          <Link to="/bos-yer-bul" className="block text-center rounded-lg bg-primary-700 px-5 py-3.5 font-semibold text-white hover:bg-primary-800">Ücret Hesapla / Yer Bul</Link>
        </aside>
      </section>
    </>
  );
}
