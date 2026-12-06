import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalculatorIcon, SearchIcon, MapPinIcon } from 'lucide-react';
import PageHero from '@/components/public/PageHero';
import { useSiteContent } from '@/contexts/SiteContentContext';
import { useBuildings } from '@/contexts/BuildingsContext';
import { useCarManagement } from '@/contexts/CarManagementContext';

// Yenilikçi ek özellik: anlık doluluk, ücret hesaplayıcı ve plaka ile "aracım nerede?" sorgusu
export default function FindSpot() {
  const { content } = useSiteContent();
  const { buildings } = useBuildings();
  const { cars } = useCarManagement();
  const [unitSlug, setUnitSlug] = useState(content.units[0]?.slug ?? '');
  const [hours, setHours] = useState(2);
  const [plate, setPlate] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const unit = content.units.find(u => u.slug === unitSlug);
  const fee = useMemo(() => {
    if (!unit) return 0;
    const billable = Math.max(0, hours - 0.25); // ilk 15 dk ücretsiz
    return Math.min(250, Math.ceil(billable * unit.hourlyPrice));
  }, [unit, hours]);

  const search = () => {
    const norm = (s: string) => s.replace(/\s/g, '').toUpperCase();
    const car = cars.find(c => !c.checkOutTime && norm(c.licensePlate) === norm(plate));
    if (!car) { setResult('Bu plakaya ait, şu anda otoparklarımızda bulunan bir araç kaydı bulunamadı.'); return; }
    const b = buildings.find(x => x.id === car.buildingId);
    const since = new Date(car.checkInTime).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    setResult(`${car.licensePlate} plakalı aracınız ${b?.name ?? 'otoparkımızda'} içinde${car.spotId ? `, ${car.spotId.replace('spot_', '').toUpperCase()} numaralı alanda` : ''} park hâlinde. Giriş saati: ${since}.`);
  };

  return (
    <>
      <PageHero title="Boş Yer Bul" subtitle="Anlık doluluk durumunu görün, ücretinizi önceden hesaplayın, aracınızın yerini plakayla bulun." crumbs={[{ label: 'Boş Yer Bul' }]} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">Anlık Doluluk</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.units.map(u => {
            const b = buildings.find(x => x.id === u.buildingId);
            if (!b) return null;
            const free = b.totalSpots - b.occupiedSpots;
            const rate = b.totalSpots ? Math.round((b.occupiedSpots / b.totalSpots) * 100) : 0;
            const state = rate > 85 ? { t: 'Dolmak üzere', c: 'text-red-700 bg-red-50' } : rate > 60 ? { t: 'Yoğun', c: 'text-yellow-800 bg-yellow-50' } : { t: 'Müsait', c: 'text-green-800 bg-green-50' };
            return (
              <li key={u.slug} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                <div className="flex justify-between items-start"><h3 className="font-semibold">{u.name}</h3><span className={`badge ${state.c}`}>{state.t}</span></div>
                <p className="text-sm text-neutral-600 flex items-center gap-1 mt-1"><MapPinIcon className="h-4 w-4" />{u.district}</p>
                <p className="mt-4 text-4xl font-bold">{free}<span className="text-base font-medium text-neutral-600"> boş / {b.totalSpots}</span></p>
                <div className="mt-3 h-2.5 rounded-full bg-neutral-200"><div className={`h-2.5 rounded-full ${rate > 85 ? 'bg-red-600' : rate > 60 ? 'bg-yellow-500' : 'bg-green-600'}`} style={{ width: `${rate}%` }} /></div>
                <Link to={`/otoparklar/${u.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary-700 hover:underline">Otopark detayı</Link>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="text-xl font-bold flex items-center gap-2"><CalculatorIcon className="h-6 w-6 text-primary-700" />Ücret Hesaplayıcı</h2>
          <label htmlFor="u" className="block mt-5 text-sm font-medium mb-1">Otopark</label>
          <select id="u" className="select" value={unitSlug} onChange={e => setUnitSlug(e.target.value)}>
            {content.units.map(u => <option key={u.slug} value={u.slug}>{u.name} ({u.hourlyPrice} ₺/saat)</option>)}
          </select>
          <label htmlFor="h" className="block mt-5 text-sm font-medium mb-1">Park süresi: <strong>{hours} saat</strong></label>
          <input id="h" type="range" min={0.25} max={12} step={0.25} value={hours} onChange={e => setHours(Number(e.target.value))} className="w-full accent-primary-700" />
          <p className="mt-6 text-sm text-neutral-600">Tahmini ücret</p>
          <p className="text-4xl font-bold text-primary-700">{fee.toLocaleString('tr-TR')} ₺</p>
          <p className="text-xs text-neutral-600 mt-1">İlk 15 dakika ücretsizdir, günlük üst sınır 250 ₺'dir.</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="text-xl font-bold flex items-center gap-2"><SearchIcon className="h-6 w-6 text-primary-700" />Aracım Nerede?</h2>
          <p className="text-sm text-neutral-600 mt-1">Plakanızı yazın, aracınızın park ettiği otopark ve alanı gösterelim. (Örnek: 41 ABC 123)</p>
          <form className="mt-5 flex gap-3" onSubmit={e => { e.preventDefault(); search(); }}>
            <label htmlFor="plate" className="sr-only">Plaka</label>
            <input id="plate" className="input uppercase" placeholder="41 ABC 123" value={plate} onChange={e => setPlate(e.target.value)} />
            <button className="rounded-lg bg-neutral-900 px-5 font-semibold text-white hover:bg-neutral-800">Sorgula</button>
          </form>
          {result && <p role="status" className="mt-5 rounded-lg bg-neutral-100 p-4 text-neutral-800">{result}</p>}
        </div>
      </section>
    </>
  );
}
