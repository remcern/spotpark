import { useEffect, useRef, useState } from 'react';
import { Bar, Line, Doughnut, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { ParkingSquareIcon, LayoutGridIcon, CarIcon, UsersIcon, ZapIcon, BriefcaseIcon } from 'lucide-react';
import PageHero from '@/components/public/PageHero';
import { useSiteContent } from '@/contexts/SiteContentContext';
import { useBuildings } from '@/contexts/BuildingsContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);
ChartJS.defaults.font.family = 'Cairo, sans-serif';

const icons = [ParkingSquareIcon, LayoutGridIcon, CarIcon, UsersIcon, ZapIcon, BriefcaseIcon];
const palette = ['#D42C10', '#1B1B1B', '#FF836F', '#646464', '#0F766E', '#C4C4C4'];

// Görünür olduğunda 0'dan hedefe sayan sayaç (mikro animasyon)
function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1200);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n.toLocaleString('tr-TR')}{suffix}</span>;
}

function ChartCard({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <figcaption className="mb-4"><h2 className="text-lg font-semibold">{title}</h2><p className="text-sm text-neutral-600">{desc}</p></figcaption>
      <div className="h-72">{children}</div>
    </figure>
  );
}

export default function Statistics() {
  const { content } = useSiteContent();
  const { buildings } = useBuildings();
  const s = content.stats;
  const common = { responsive: true, maintainAspectRatio: false };

  return (
    <>
      <PageHero title="Rakamlarla SpotPark" subtitle="Otopark ağımızın büyüklüğü, kullanım yoğunluğu ve müşteri memnuniyeti." crumbs={[{ label: 'Rakamlarla SpotPark' }]} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8 relative">
        <ul className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {s.counters.map((c, i) => { const I = icons[i % icons.length]; return (
            <li key={c.id} className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5 text-center">
              <I className="mx-auto h-8 w-8 text-primary-700" aria-hidden="true" />
              <p className="mt-2 text-3xl font-bold text-neutral-900"><Counter value={c.value} suffix={c.suffix} /></p>
              <p className="text-sm text-neutral-600">{c.label}</p>
            </li>
          ); })}
        </ul>
      </section>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid gap-6 lg:grid-cols-2">
        <ChartCard title="Yıllara Göre Araç Girişi" desc="Tüm otoparklar toplamı (bin araç)">
          <Line options={{ ...common, plugins: { legend: { display: false } } }} data={{
            labels: s.yearly.map(y => y.year),
            datasets: [{ label: 'Araç (bin)', data: s.yearly.map(y => y.vehicles), borderColor: '#D42C10', backgroundColor: 'rgba(212,44,16,0.12)', fill: true, tension: 0.35, pointRadius: 5 }],
          }} />
        </ChartCard>
        <ChartCard title="Otoparklara Göre Kapasite ve Doluluk" desc="Yönetim sisteminden anlık veri">
          <Bar options={{ ...common, scales: { x: { stacked: true }, y: { stacked: true } } }} data={{
            labels: buildings.map(b => b.name),
            datasets: [
              { label: 'Dolu', data: buildings.map(b => b.occupiedSpots), backgroundColor: '#D42C10' },
              { label: 'Boş', data: buildings.map(b => b.totalSpots - b.occupiedSpots), backgroundColor: '#C4C4C4' },
            ],
          }} />
        </ChartCard>
        <ChartCard title="Aylık Ortalama Doluluk Oranı" desc="Son 12 ay (%)">
          <Bar options={{ ...common, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 100 } } }} data={{
            labels: s.monthlyOccupancy.map(m => m.month),
            datasets: [{ label: 'Doluluk %', data: s.monthlyOccupancy.map(m => m.rate), backgroundColor: s.monthlyOccupancy.map(m => m.rate >= 75 ? '#D42C10' : '#FF836F'), borderRadius: 6 }],
          }} />
        </ChartCard>
        <div className="grid gap-6 sm:grid-cols-2">
          <ChartCard title="Hizmet Kullanım Dağılımı" desc="İşlem sayısına göre (%)">
            <Doughnut options={{ ...common, plugins: { legend: { position: 'bottom' } } }} data={{
              labels: s.serviceShare.map(x => x.name), datasets: [{ data: s.serviceShare.map(x => x.value), backgroundColor: palette }],
            }} />
          </ChartCard>
          <ChartCard title="Müşteri Memnuniyeti" desc="2026 anket sonuçları (%)">
            <Pie options={{ ...common, plugins: { legend: { position: 'bottom' } } }} data={{
              labels: s.satisfaction.map(x => x.label), datasets: [{ data: s.satisfaction.map(x => x.value), backgroundColor: ['#15803D', '#86EFAC', '#FACC15', '#D42C10'] }],
            }} />
          </ChartCard>
        </div>
      </section>
      <p className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-sm text-neutral-600">Not: Bu sayfadaki değerler proje kapsamında oluşturulmuş örnek verilerdir ve yönetim panelindeki “İstatistikler” ekranından güncellenebilir.</p>
    </>
  );
}
