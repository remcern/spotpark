import { TargetIcon, EyeIcon, HeartIcon } from 'lucide-react';
import PageHero from '@/components/public/PageHero';
import { useSiteContent } from '@/contexts/SiteContentContext';

export default function MissionVision() {
  const { content } = useSiteContent();
  const p = content.page;
  return (
    <>
      <PageHero title="Misyon & Vizyon" subtitle="Neden varız, nereye gidiyoruz?" crumbs={[{ label: 'Misyon-Vizyon' }]} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-8 md:grid-cols-2">
        {[{ t: 'Misyonumuz', d: p.mission, i: TargetIcon }, { t: 'Vizyonumuz', d: p.vision, i: EyeIcon }].map(x => (
          <article key={x.t} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5 border-t-4 border-primary-700">
            <x.i className="h-10 w-10 text-primary-700" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold">{x.t}</h2>
            <p className="mt-4 text-lg leading-8 text-neutral-700">{x.d}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><HeartIcon className="h-6 w-6 text-primary-700" />Değerlerimiz</h2>
        <ul className="flex flex-wrap gap-3">
          {p.values.map(v => <li key={v} className="rounded-full bg-neutral-900 px-5 py-2.5 text-white font-medium">{v}</li>)}
        </ul>
      </section>
    </>
  );
}
