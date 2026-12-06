import { Link } from 'react-router-dom';
import { MapPinIcon, ClockIcon } from 'lucide-react';
import PageHero from '@/components/public/PageHero';
import { useSiteContent } from '@/contexts/SiteContentContext';

export default function Units() {
  const { content } = useSiteContent();
  return (
    <>
      <PageHero title="Birimlerimiz" subtitle="Kocaeli genelindeki 4 otopark birimimiz, adresleri ve çalışma saatleri." crumbs={[{ label: 'Birimlerimiz' }]} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-8 md:grid-cols-2">
        {content.units.map(u => (
          <Link key={u.slug} to={`/otoparklar/${u.slug}`} className="group card md:flex hover:shadow-xl transition-shadow">
            <img src={u.image} alt="" className="md:w-2/5 aspect-[4/3] md:aspect-auto object-cover" />
            <div className="p-6 md:w-3/5">
              <h2 className="text-xl font-semibold group-hover:text-primary-700">{u.name}</h2>
              <p className="mt-2 text-sm text-neutral-600 flex gap-1"><MapPinIcon className="h-4 w-4 shrink-0 mt-0.5" />{u.address}</p>
              <p className="mt-1 text-sm text-neutral-600 flex gap-1"><ClockIcon className="h-4 w-4 shrink-0 mt-0.5" />{u.hours}</p>
              <p className="mt-3 text-neutral-700">{u.description}</p>
              <p className="mt-3 font-bold text-primary-700">{u.hourlyPrice} ₺ / saat</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
