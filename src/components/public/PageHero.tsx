import { Link } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';

interface Props { title: string; subtitle?: string; crumbs?: { label: string; to?: string }[] }

export default function PageHero({ title, subtitle, crumbs = [] }: Props) {
  return (
    <section className="relative overflow-hidden bg-neutral-900 text-white">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,#FD593E,transparent_45%),radial-gradient(circle_at_85%_80%,#D42C10,transparent_40%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <nav aria-label="Sayfa konumu" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-neutral-300">
            <li><Link to="/" className="hover:text-white">Ana Sayfa</Link></li>
            {crumbs.map(c => (
              <li key={c.label} className="flex items-center gap-1">
                <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
                {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-neutral-300">{subtitle}</p>}
      </div>
    </section>
  );
}
