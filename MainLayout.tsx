import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on route change (on mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  // Function to get page title based on current route
  const getPageTitle = () => {
    const titles: Record<string, string> = {
      '/admin': 'Gösterge Paneli', '/admin/slider': 'Slider Yönetimi', '/admin/duyurular': 'Duyuru Yönetimi',
      '/admin/hizmetler': 'Ürün (Hizmet) Yönetimi', '/admin/birimler': 'Birim Yönetimi', '/admin/sayfalar': 'Sayfa İçerikleri', '/admin/istatistikler': 'İstatistikler',
      '/admin/mesajlar': 'Gelen Mesajlar', '/admin/otoparklar': 'Otoparklar', '/admin/yerlesim': 'Kat ve Alan Yerleşimi',
      '/admin/arac-islemleri': 'Araç Giriş-Çıkış', '/admin/park-alanlari': 'Park Alanları', '/admin/raporlar': 'Raporlar',
      '/admin/api': 'API Dokümantasyonu', '/admin/ayarlar': 'Ayarlar',
    };
    return titles[location.pathname.replace(/\/$/, '')] ?? 'Yönetim Paneli';
  };

  return (
    <div className="flex h-screen bg-neutral-50">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      
      <div className="flex flex-col flex-1 md:ml-64 overflow-hidden">
        <Header
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          pageTitle={getPageTitle()}
        />
        
        <main className="flex-1 overflow-y-auto bg-neutral-50 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}