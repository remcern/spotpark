import { useState } from 'react';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import { useSiteContent } from '@/contexts/SiteContentContext';
import { Statistics } from '@/data/siteData';
import { AdminPageHeader } from './adminUtils';

export default function StatsAdmin() {
  const { content, update } = useSiteContent();
  const [s, setS] = useState<Statistics>(content.stats);
  const num = (v: string) => Number(v) || 0;

  return (
    <div>
      <AdminPageHeader title="İstatistikler" desc="“Rakamlarla SpotPark” sayfasındaki sayaç ve grafik verilerini güncelleyin."
        action={<Button onClick={() => { update('stats', s); toast.success('İstatistikler güncellendi.'); }}>Kaydet</Button>} />
      <div className="grid gap-6 xl:grid-cols-2">
        <section className="card card-body">
          <h3 className="font-semibold mb-4">Sayaçlar</h3>
          {s.counters.map((c, i) => (
            <div key={c.id} className="grid grid-cols-[1fr_120px_80px] gap-2 mb-2">
              <input aria-label="Etiket" className="input" value={c.label} onChange={e => setS({ ...s, counters: s.counters.map((x, j) => j === i ? { ...x, label: e.target.value } : x) })} />
              <input aria-label="Değer" type="number" className="input" value={c.value} onChange={e => setS({ ...s, counters: s.counters.map((x, j) => j === i ? { ...x, value: num(e.target.value) } : x) })} />
              <input aria-label="Ek" className="input" value={c.suffix ?? ''} onChange={e => setS({ ...s, counters: s.counters.map((x, j) => j === i ? { ...x, suffix: e.target.value } : x) })} />
            </div>
          ))}
        </section>
        <section className="card card-body">
          <h3 className="font-semibold mb-4">Yıllara Göre Araç Girişi (bin)</h3>
          <div className="grid grid-cols-3 gap-2">
            {s.yearly.map((y, i) => (
              <label key={y.year} className="text-sm">{y.year}
                <input type="number" className="input" value={y.vehicles} onChange={e => setS({ ...s, yearly: s.yearly.map((x, j) => j === i ? { ...x, vehicles: num(e.target.value) } : x) })} />
              </label>
            ))}
          </div>
        </section>
        <section className="card card-body">
          <h3 className="font-semibold mb-4">Aylık Doluluk (%)</h3>
          <div className="grid grid-cols-4 gap-2">
            {s.monthlyOccupancy.map((m, i) => (
              <label key={m.month} className="text-sm">{m.month}
                <input type="number" min={0} max={100} className="input" value={m.rate} onChange={e => setS({ ...s, monthlyOccupancy: s.monthlyOccupancy.map((x, j) => j === i ? { ...x, rate: num(e.target.value) } : x) })} />
              </label>
            ))}
          </div>
        </section>
        <section className="card card-body">
          <h3 className="font-semibold mb-4">Hizmet Dağılımı ve Memnuniyet (%)</h3>
          <div className="grid grid-cols-2 gap-2">
            {s.serviceShare.map((m, i) => (
              <label key={m.name} className="text-sm">{m.name}
                <input type="number" className="input" value={m.value} onChange={e => setS({ ...s, serviceShare: s.serviceShare.map((x, j) => j === i ? { ...x, value: num(e.target.value) } : x) })} />
              </label>
            ))}
            {s.satisfaction.map((m, i) => (
              <label key={m.label} className="text-sm">{m.label}
                <input type="number" className="input" value={m.value} onChange={e => setS({ ...s, satisfaction: s.satisfaction.map((x, j) => j === i ? { ...x, value: num(e.target.value) } : x) })} />
              </label>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
