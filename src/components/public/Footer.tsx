import { Link } from 'react-router-dom';
import { ParkingSquareIcon, MapPinIcon, PhoneIcon, MailIcon, InstagramIcon, LinkedinIcon, YoutubeIcon, TwitterIcon, LockIcon } from 'lucide-react';
import { useSiteContent } from '@/contexts/SiteContentContext';

export default function Footer() {
  const { content } = useSiteContent();
  const p = content.page;
  const socials = [
    { href: p.social.instagram, icon: InstagramIcon, label: 'Instagram' },
    { href: p.social.x, icon: TwitterIcon, label: 'X (Twitter)' },
    { href: p.social.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
    { href: p.social.youtube, icon: YoutubeIcon, label: 'YouTube' },
  ];
  return (
    <footer className="bg-neutral-900 text-neutral-300 mt-20" aria-labelledby="footer-baslik">
      <h2 id="footer-baslik" className="sr-only">Site alt bilgisi</h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center h-9 w-9 rounded-lg bg-primary-700 text-white"><ParkingSquareIcon className="h-6 w-6" /></span>
            <span className="text-xl font-bold text-white">SpotPark</span>
          </div>
          <p className="text-sm leading-relaxed">{p.shortIntro}</p>
          <div className="flex gap-3 mt-5">
            {socials.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="grid place-items-center h-10 w-10 rounded-full bg-neutral-800 hover:bg-primary-700 text-white transition-colors">
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Kurumsal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/hakkimizda">Hakkımızda</Link></li>
            <li><Link className="hover:text-white" to="/misyon-vizyon">Misyon-Vizyon</Link></li>
            <li><Link className="hover:text-white" to="/duyurular">Duyurular</Link></li>
            <li><Link className="hover:text-white" to="/rakamlarla">Rakamlarla SpotPark</Link></li>
            <li><Link className="hover:text-white" to="/iletisim">İletişim</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Hizmetlerimiz</h3>
          <ul className="space-y-2 text-sm">
            {content.services.map(s => <li key={s.slug}><Link className="hover:text-white" to={`/hizmetler/${s.slug}`}>{s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">İletişim</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPinIcon className="h-5 w-5 shrink-0 text-primary-400" /><span>{p.address}</span></li>
            <li className="flex gap-3"><PhoneIcon className="h-5 w-5 shrink-0 text-primary-400" /><a className="hover:text-white" href={`tel:${p.phone.replace(/\s/g, '')}`}>{p.phone}</a></li>
            <li className="flex gap-3"><MailIcon className="h-5 w-5 shrink-0 text-primary-400" /><a className="hover:text-white" href={`mailto:${p.email}`}>{p.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row gap-3 justify-between text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} {p.companyName}. Tüm hakları saklıdır.</p>
          <p>Web tasarım: {p.designer}</p>
          <Link to="/admin" className="inline-flex items-center gap-1 hover:text-white"><LockIcon className="h-3.5 w-3.5" />Yönetim Paneli</Link>
        </div>
      </div>
    </footer>
  );
}
