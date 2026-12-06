import { useMemo, useState } from 'react';
import { SearchIcon, PaperclipIcon } from 'lucide-react';
import PageHero from '@/components/public/PageHero';
import AnnouncementModal, { categoryCls } from '@/components/public/AnnouncementModal';
import { useSiteContent, formatDate } from '@/contexts/SiteContentContext';
import { Announcement } from '@/data/siteData';

const filters = ['Tümü', 'Duyuru', 'Kampanya', 'Fırsat'] as const;

export default function Announcements() {
  const { content } = useSiteContent();
  const [selected, setSelected] = useState<Announcement | null>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]>('Tümü');
  const [q, setQ] = useState('');

  // En yeniden en eskiye sıralama
  const list = useMemo(() => [...content.announcements]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter(a => filter === 'Tümü' || a.category === filter)
    .filter(a => (a.title + a.summary).toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr'))), [content.announcements, filter, q]);

  return (
    <>
      <PageHero title="Duyurular" subtitle="Tüm duyuru, fırsat ve kampanyalarımız; en yeniden en eskiye." crumbs={[{ label: 'Duyurular' }]} />
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row gap-4 justify-between mb-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Kategori filtresi">
            {filters.map(f => (
              <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f}
                className={`rounded-full px-4 py-2 text-sm font-medium ${filter === f ? 'bg-neutral-900 text-white' : 'bg-white ring-1 ring-neutral-300 hover:bg-neutral-100'}`}>{f}</button>
            ))}
          </div>
          <label className="relative">
            <span className="sr-only">Duyurularda ara</span>
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
            <input className="input pl-9" placeholder="Duyurularda ara..." value={q} onChange={e => setQ(e.target.value)} />
          </label>
        </div>
        <ol className="relative border-l-2 border-neutral-200 ml-2 space-y-6">
          {list.map(a => (
            <li key={a.id} className="ml-6">
              <span className="absolute -left-[9px] mt-5 h-4 w-4 rounded-full bg-primary-700 ring-4 ring-neutral-50" aria-hidden="true" />
              <button type="button" onClick={() => setSelected(a)} className="w-full text-left rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5 hover:shadow-md hover:ring-primary-300 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-700">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <time dateTime={a.date} className="font-medium text-neutral-700">{formatDate(a.date)}</time>
                  <span className={`badge ${categoryCls[a.category]}`}>{a.category}</span>
                  {a.attachments.length > 0 && <span className="inline-flex items-center gap-1 text-neutral-600"><PaperclipIcon className="h-4 w-4" />{a.attachments.length} ek</span>}
                </div>
                <h2 className="mt-2 text-lg font-semibold text-neutral-900">{a.title}</h2>
                <p className="text-neutral-600">{a.summary}</p>
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="ml-6 text-neutral-600">Sonuç bulunamadı.</li>}
        </ol>
      </section>
      <AnnouncementModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
