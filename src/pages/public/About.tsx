import { CheckCircle2Icon } from 'lucide-react';
import PageHero from '@/components/public/PageHero';
import { useSiteContent } from '@/contexts/SiteContentContext';
import { img } from '@/data/siteData';

export default function About() {
  const { content } = useSiteContent();
  const p = content.page;
  return (
    <>
      <PageHero title="Hakkımızda" subtitle={p.aboutTitle} crumbs={[{ label: 'Hakkımızda' }]} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-12 lg:grid-cols-[1.618fr_1fr] items-start">
        <div>
          <h2 className="text-3xl font-bold text-neutral-900">{p.aboutTitle}</h2>
          <p className="mt-6 text-lg leading-8 text-neutral-700 whitespace-pre-line">{p.about}</p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-4">
            {p.aboutHighlights.map(h => (
              <li key={h} className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/5">
                <CheckCircle2Icon className="h-6 w-6 text-green-700 shrink-0" /><span className="font-medium">{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <img src={img('otopark-merkez')} alt="SpotPark Merkez Katlı Otopark illüstrasyonu" className="rounded-2xl shadow-lg w-full" />
      </section>
    </>
  );
}
