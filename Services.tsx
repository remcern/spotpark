import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import PageHero from '@/components/public/PageHero';
import { useSiteContent } from '@/contexts/SiteContentContext';

export default function Services() {
  const { content } = useSiteContent();
  return (
    <>
      <PageHero title="Ürünlerimiz" subtitle="Park hizmetlerimiz: kısa süreli parktan elektrikli araç şarjına kadar tüm ihtiyaçlarınız tek çatı altında." crumbs={[{ label: 'Ürünlerimiz' }]} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {content.services.map(s => (
          <Link key={s.slug} to={`/hizmetler/${s.slug}`} className="group card hover:shadow-xl transition-shadow">
            <div className="aspect-[16/9] overflow-hidden"><img src={s.images[0]} alt="" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
            <div className="p-6">
              <h2 className="text-xl font-semibold group-hover:text-primary-700">{s.name}</h2>
              <p className="mt-2 text-neutral-600">{s.short}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold text-primary-700">{s.price}</span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-800">İncele <ArrowRightIcon className="h-4 w-4" /></span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
