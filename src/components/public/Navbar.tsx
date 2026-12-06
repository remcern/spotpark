import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ParkingSquareIcon, MenuIcon, XIcon, ChevronDownIcon, MapPinIcon } from 'lucide-react';
import { useSiteContent } from '@/contexts/SiteContentContext';

interface MenuItem {
  label: string;
  to: string;
  children?: { label: string; to: string }[];
}

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-700 ${
    isActive ? 'text-primary-700 bg-primary-50' : 'text-neutral-800 hover:text-primary-700 hover:bg-neutral-100'
  }`;

function Dropdown({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const active = location.pathname.startsWith(item.to);

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(o => !o)}
        className={`${linkCls({ isActive: active })} inline-flex items-center`}>
        {item.label}
        <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div className={`absolute left-0 top-full pt-2 w-64 transition-all duration-150 ${open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'}`}>
        <ul className="rounded-xl bg-white shadow-xl ring-1 ring-black/5 py-2" role="menu">
          <li role="none"><Link role="menuitem" to={item.to} className="block px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-primary-50 focus-visible:bg-primary-50 outline-none">Tümünü Gör</Link></li>
          {item.children?.map(c => (
            <li key={c.to} role="none">
              <Link role="menuitem" to={c.to} className="block px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-700 focus-visible:bg-primary-50 outline-none">{c.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { content } = useSiteContent();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => { setMobileOpen(false); setOpenSub(null); }, [location]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const menu: MenuItem[] = [
    { label: 'Ana Sayfa', to: '/' },
    { label: 'Hakkımızda', to: '/hakkimizda' },
    { label: 'Misyon-Vizyon', to: '/misyon-vizyon' },
    { label: 'Hizmetlerimiz', to: '/hizmetler', children: content.services.map(s => ({ label: s.name, to: `/hizmetler/${s.slug}` })) },
    { label: 'Otoparklarımız', to: '/otoparklar', children: content.units.map(u => ({ label: u.name, to: `/otoparklar/${u.slug}` })) },
    { label: 'Duyurular', to: '/duyurular' },
    { label: 'Rakamlarla SpotPark', to: '/rakamlarla' },
    { label: 'İletişim', to: '/iletisim' },
  ];

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <a href="#icerik" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:px-3 focus:py-2 focus:rounded">İçeriğe geç</a>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between" aria-label="Ana menü">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="SpotPark ana sayfa">
          <span className="grid place-items-center h-9 w-9 rounded-lg bg-primary-700 text-white"><ParkingSquareIcon className="h-6 w-6" /></span>
          <span className="text-xl font-bold text-neutral-900">Spot<span className="text-primary-700">Park</span></span>
        </Link>

        <div className="hidden xl:flex items-center gap-0.5">
          {menu.map(m => m.children ? <Dropdown key={m.to} item={m} /> : (
            <NavLink key={m.to} to={m.to} end={m.to === '/'} className={linkCls}>{m.label}</NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/bos-yer-bul" className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-primary-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-700">
            <MapPinIcon className="h-4 w-4" /> Boş Yer Bul
          </Link>
          <button type="button" className="xl:hidden p-2 rounded-md text-neutral-700 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-700"
            aria-expanded={mobileOpen} aria-controls="mobil-menu" onClick={() => setMobileOpen(o => !o)}>
            <span className="sr-only">Menüyü aç/kapat</span>
            {mobileOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div id="mobil-menu" className={`xl:hidden overflow-hidden transition-[max-height] duration-300 ${mobileOpen ? 'max-h-[80vh] overflow-y-auto' : 'max-h-0'}`}>
        <ul className="px-4 pb-4 space-y-1 border-t border-neutral-100">
          {menu.map(m => (
            <li key={m.to}>
              {m.children ? (
                <>
                  <button type="button" className="w-full flex justify-between items-center px-3 py-3 rounded-md text-base font-medium text-neutral-800 hover:bg-neutral-100"
                    aria-expanded={openSub === m.to} onClick={() => setOpenSub(openSub === m.to ? null : m.to)}>
                    {m.label}<ChevronDownIcon className={`h-5 w-5 transition-transform ${openSub === m.to ? 'rotate-180' : ''}`} />
                  </button>
                  {openSub === m.to && (
                    <ul className="ml-4 border-l-2 border-primary-100 pl-2">
                      <li><Link to={m.to} className="block px-3 py-2 text-sm font-semibold text-neutral-900">Tümünü Gör</Link></li>
                      {m.children.map(c => <li key={c.to}><Link to={c.to} className="block px-3 py-2 text-sm text-neutral-700 hover:text-primary-700">{c.label}</Link></li>)}
                    </ul>
                  )}
                </>
              ) : (
                <NavLink to={m.to} end={m.to === '/'} className={({ isActive }) => `block px-3 py-3 rounded-md text-base font-medium ${isActive ? 'text-primary-700 bg-primary-50' : 'text-neutral-800 hover:bg-neutral-100'}`}>{m.label}</NavLink>
              )}
            </li>
          ))}
          <li><Link to="/bos-yer-bul" className="mt-2 flex justify-center items-center gap-2 rounded-lg bg-primary-700 px-4 py-3 font-semibold text-white"><MapPinIcon className="h-5 w-5" />Boş Yer Bul</Link></li>
        </ul>
      </div>
    </header>
  );
}
