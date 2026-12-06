import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon, ArrowRightIcon } from 'lucide-react';
import { Slide } from '@/data/siteData';

const INTERVAL = 5000; // ms: slider otomatik geçiş süresi

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    const t = setInterval(() => setIndex(i => (i + 1) % count), INTERVAL);
    return () => clearInterval(t);
  }, [paused, count]);

  if (!count) return null;

  return (
    <section className="relative bg-neutral-900" aria-roledescription="carousel" aria-label="Öne çıkan hizmetler"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="relative h-[480px] md:h-[560px] overflow-hidden">
        {slides.map((s, i) => (
          <div key={s.id} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            aria-hidden={i !== index} role="group" aria-roledescription="slayt" aria-label={`${i + 1} / ${count}`}>
            <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/60 to-transparent" />
            <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center">
              <div className="max-w-xl text-white">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary-300 mb-3">Hizmetlerimiz</p>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">{s.title}</h2>
                <p className="mt-4 text-lg text-neutral-200">{s.subtitle}</p>
                <Link to={`/hizmetler/${s.serviceSlug}`} tabIndex={i === index ? 0 : -1}
                  className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary-700 px-6 py-3.5 text-base font-semibold text-white shadow-lg hover:bg-primary-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  Detayları İncele <ArrowRightIcon className="h-5 w-5" />
                </Link>
              </div>
            </div>
            {/* Görselin tamamı tıklanabilir */}
            <Link to={`/hizmetler/${s.serviceSlug}`} className="absolute inset-y-0 right-0 w-1/2 hidden md:block" tabIndex={-1} aria-hidden="true" />
          </div>
        ))}
      </div>

      <div className="absolute z-20 bottom-16 inset-x-0 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-3">
        <button type="button" onClick={() => go(index - 1)} className="grid place-items-center h-11 w-11 rounded-full bg-white/15 text-white hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Önceki slayt"><ChevronLeftIcon className="h-6 w-6" /></button>
        <button type="button" onClick={() => go(index + 1)} className="grid place-items-center h-11 w-11 rounded-full bg-white/15 text-white hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Sonraki slayt"><ChevronRightIcon className="h-6 w-6" /></button>
        <button type="button" onClick={() => setPaused(p => !p)} className="grid place-items-center h-11 w-11 rounded-full bg-white/15 text-white hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label={paused ? 'Oynat' : 'Duraklat'}>
          {paused ? <PlayIcon className="h-5 w-5" /> : <PauseIcon className="h-5 w-5" />}
        </button>
        <div className="flex gap-2 ml-2">
          {slides.map((s, i) => (
            <button key={s.id} type="button" onClick={() => go(i)} aria-label={`${i + 1}. slayta git`} aria-current={i === index}
              className={`h-2.5 rounded-full transition-all ${i === index ? 'w-10 bg-primary-500' : 'w-2.5 bg-white/50 hover:bg-white'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
