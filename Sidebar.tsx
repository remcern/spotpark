import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { NavLink } from 'react-router-dom';
import { 
  XIcon,
  LayoutDashboardIcon,
  BuildingIcon,
  LayoutIcon,
  CarIcon,
  ParkingSquareIcon,
  FileJsonIcon,
  LineChartIcon,
  SettingsIcon,
  ImageIcon,
  MegaphoneIcon,
  BriefcaseIcon,
  FileTextIcon,
  InboxIcon,
  BarChart3Icon,
  GlobeIcon,
  LogOutIcon,
  MapPinIcon
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { setAdmin } from '@/pages/admin/AdminLogin';

interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function Sidebar({ open, setOpen }: SidebarProps) {
  const navigate = useNavigate();
  const navigation = [
    { name: 'Gösterge Paneli', href: '/admin', icon: LayoutDashboardIcon, end: true },
    { group: 'Site İçerikleri' },
    { name: 'Slider', href: '/admin/slider', icon: ImageIcon },
    { name: 'Duyurular', href: '/admin/duyurular', icon: MegaphoneIcon },
    { name: 'Ürünler (Hizmetler)', href: '/admin/hizmetler', icon: BriefcaseIcon },
    { name: 'Birimler', href: '/admin/birimler', icon: MapPinIcon },
    { name: 'Sayfa İçerikleri', href: '/admin/sayfalar', icon: FileTextIcon },
    { name: 'İstatistikler', href: '/admin/istatistikler', icon: BarChart3Icon },
    { name: 'Gelen Mesajlar', href: '/admin/mesajlar', icon: InboxIcon },
    { group: 'Otopark İşletimi' },
    { name: 'Otoparklar', href: '/admin/otoparklar', icon: BuildingIcon },
    { name: 'Kat ve Alan Yerleşimi', href: '/admin/yerlesim', icon: LayoutIcon },
    { name: 'Araç Giriş-Çıkış', href: '/admin/arac-islemleri', icon: CarIcon },
    { name: 'Park Alanları', href: '/admin/park-alanlari', icon: ParkingSquareIcon },
    { name: 'Raporlar', href: '/admin/raporlar', icon: LineChartIcon },
    { name: 'API Dokümantasyonu', href: '/admin/api', icon: FileJsonIcon },
    { name: 'Ayarlar', href: '/admin/ayarlar', icon: SettingsIcon },
  ] as { name?: string; href?: string; icon?: typeof SettingsIcon; end?: boolean; group?: string }[];

  const renderNav = () => (
    <>
      {navigation.map((item) => item.group ? (
        <p key={item.group} className="px-4 pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500">{item.group}</p>
      ) : (
        <NavLink
          key={item.name}
          to={item.href!}
          end={item.end}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          {item.icon && <item.icon className="mr-3 h-5 w-5" aria-hidden="true" />}
          {item.name}
        </NavLink>
      ))}
      <div className="border-t border-neutral-200 mt-4 pt-4 space-y-1">
        <NavLink to="/" className="sidebar-link"><GlobeIcon className="mr-3 h-5 w-5" />Siteyi Görüntüle</NavLink>
        <button type="button" className="sidebar-link w-full" onClick={() => { setAdmin(false); navigate('/admin/giris'); }}>
          <LogOutIcon className="mr-3 h-5 w-5" />Çıkış Yap
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile sidebar */}
      <Transition.Root show={open} as={Fragment}>
        <Dialog as="div" className="relative z-40 md:hidden" onClose={setOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-neutral-900/50" />
          </Transition.Child>

          <div className="fixed inset-0 flex z-40">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative flex w-full max-w-xs flex-1 flex-col bg-white">
                <Transition.Child
                  as={Fragment}
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute top-0 right-0 -mr-12 pt-2">
                    <button
                      type="button"
                      className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                      onClick={() => setOpen(false)}
                    >
                      <span className="sr-only">Menüyü kapat</span>
                      <XIcon className="h-6 w-6 text-white" aria-hidden="true" />
                    </button>
                  </div>
                </Transition.Child>
                <div className="h-0 flex-1 overflow-y-auto pt-5 pb-4">
                  <div className="flex flex-shrink-0 items-center px-4">
                    <div className="flex items-center space-x-2">
                      <ParkingSquareIcon className="h-8 w-8 text-primary" />
                      <span className="text-xl font-bold text-neutral-900">Spot<span className="text-primary-700">Park</span> <span className="text-xs font-medium text-neutral-500">Yönetim</span></span>
                    </div>
                  </div>
                  <nav className="mt-5 space-y-1 px-2">
                    {renderNav()}
                  </nav>
                </div>
              </Dialog.Panel>
            </Transition.Child>
            <div className="w-14 flex-shrink-0" aria-hidden="true">
              {/* Force sidebar to shrink to fit close icon */}
            </div>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Desktop sidebar */}
      <div className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex min-h-0 flex-1 flex-col border-r border-neutral-200 bg-white">
          <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
            <div className="flex flex-shrink-0 items-center px-4">
              <div className="flex items-center space-x-2">
                <ParkingSquareIcon className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-neutral-900">Spot<span className="text-primary-700">Park</span> <span className="text-xs font-medium text-neutral-500">Yönetim</span></span>
              </div>
            </div>
            <nav className="mt-5 flex-1 space-y-1 px-2">
              {renderNav()}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}