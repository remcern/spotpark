import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckIcon, TagIcon } from 'lucide-react';
import PageHero from '@/components/public/PageHero';
import { useSiteContent } from '@/contexts/SiteContentContext';
import NotFoundPublic from './NotFoundPublic';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { content } = useSiteContent();
  const s = content.services.find(x => x.slug === slug);
  const [active, setActive] = useState(0);
  if (!s) return <NotFoundPublic />;
  const others = content.services.filter(x => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHero title={s.name} subtitle={s.short} crumbs={[{ label: 'Hizmetlerimiz', to: '/hizmetler' }, { label: s.name }]} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-12 lg:grid-cols-[1.618fr_1fr]">
        <div>
          <img src={s.images[active]} alt={`${s.name} görseli ${active + 1}`} className="w-full aspect-video object-cover rounded-2xl shadow" />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {s.images.map((im, i) => (
              <button key={i} type="button" onClick={() => setActive(i)} aria-label={`${i + 1}. görseli göster`}
                className={`rounded-lg overflow-hidden ring-2 ${i === active ? 'ring-primary-700' : 'ring-transparent hover:ring-neutral-300'}`}>
                <img src={im} alt="" className="aspect-video w-full object-cover" />
              </button>
            ))}
          </div>
          <h2 className="mt-10 text-2xl font-bold">Hizmet Açıklaması</h2>
          <p className="mt-4 text-lg leading-8 text-neutral-700">{s.description}</p>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 self-start">
          <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5">
            <p className="text-sm text-neutral-600 flex items-center gap-1"><TagIcon className="h-4 w-4" />Ücret</p>
            <p className="text-3xl font-bold text-primary-700 mt-1">{s.price}</p>
            <p className="text-sm text-neutral-600 mt-1">{s.priceNote}</p>
            <h3 className="mt-6 font-semibold">Özellikler</h3>
            <ul className="mt-3 space-y-2">
              {s.features.map(f => <li key={f} className="flex gap-2 text-neutral-800"><CheckIcon className="h-5 w-5 text-green-700 shrink-0" />{f}</li>)}
            </ul>
            <Link to="/bos-yer-bul" className="mt-6 block text-center rounded-lg bg-primary-700 px-5 py-3.5 font-semibold text-white hover:bg-primary-800">Hemen Boş Yer Bul</Link>
            <Link to="/iletisim" className="mt-3 block text-center rounded-lg border border-neutral-300 px-5 py-3 font-medium hover:bg-neutral-50">Bilgi Al</Link>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Diğer Hizmetler</h3>
            <ul className="space-y-2">
              {others.map(o => <li key={o.slug}><Link to={`/hizmetler/${o.slug}`} className="block rounded-lg bg-white px-4 py-3 ring-1 ring-black/5 hover:ring-primary-300">{o.name}</Link></li>)}
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}
