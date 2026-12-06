import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layouts
import MainLayout from '@/layouts/MainLayout';
import PublicLayout from '@/layouts/PublicLayout';

// Ön yüz (ziyaretçi) sayfaları
import Home from '@/pages/public/Home';
import About from '@/pages/public/About';
import MissionVision from '@/pages/public/MissionVision';
import Services from '@/pages/public/Services';
import ServiceDetail from '@/pages/public/ServiceDetail';
import Units from '@/pages/public/Units';
import UnitDetail from '@/pages/public/UnitDetail';
import Announcements from '@/pages/public/Announcements';
import Statistics from '@/pages/public/Statistics';
import Contact from '@/pages/public/Contact';
import FindSpot from '@/pages/public/FindSpot';
import NotFoundPublic from '@/pages/public/NotFoundPublic';

// Yönetim paneli (Spot şablonunun mevcut sayfaları + yeni içerik yönetimi sayfaları)
import Dashboard from '@/pages/Dashboard';
import Buildings from '@/pages/Buildings';
import LayoutManagement from '@/pages/LayoutManagement';
import CarManagement from '@/pages/CarManagement';
import SpotManagement from '@/pages/SpotManagement';
import ApiDocumentation from '@/pages/ApiDocumentation';
import Reports from '@/pages/Reports';
import Settings from '@/pages/Settings';
import NotFound from '@/pages/NotFound';
import AdminLogin from '@/pages/admin/AdminLogin';
import RequireAdmin from '@/pages/admin/RequireAdmin';
import SliderAdmin from '@/pages/admin/SliderAdmin';
import AnnouncementsAdmin from '@/pages/admin/AnnouncementsAdmin';
import ServicesAdmin from '@/pages/admin/ServicesAdmin';
import PagesAdmin from '@/pages/admin/PagesAdmin';
import MessagesAdmin from '@/pages/admin/MessagesAdmin';
import StatsAdmin from '@/pages/admin/StatsAdmin';
import UnitsAdmin from '@/pages/admin/UnitsAdmin';

// Context Providers
import { BuildingsProvider } from '@/contexts/BuildingsContext';
import { LayoutProvider } from '@/contexts/LayoutContext';
import { CarManagementProvider } from '@/contexts/CarManagementContext';
import { SpotManagementProvider } from '@/contexts/SpotManagementContext';
import { SiteContentProvider } from '@/contexts/SiteContentContext';

function App() {
  return (
    <SiteContentProvider>
      <BuildingsProvider>
        <LayoutProvider>
          <CarManagementProvider>
            <SpotManagementProvider>
              <Routes>
                <Route element={<PublicLayout />}>
                  <Route index element={<Home />} />
                  <Route path="hakkimizda" element={<About />} />
                  <Route path="misyon-vizyon" element={<MissionVision />} />
                  <Route path="hizmetler" element={<Services />} />
                  <Route path="hizmetler/:slug" element={<ServiceDetail />} />
                  <Route path="otoparklar" element={<Units />} />
                  <Route path="otoparklar/:slug" element={<UnitDetail />} />
                  <Route path="duyurular" element={<Announcements />} />
                  <Route path="rakamlarla" element={<Statistics />} />
                  <Route path="iletisim" element={<Contact />} />
                  <Route path="bos-yer-bul" element={<FindSpot />} />
                  <Route path="*" element={<NotFoundPublic />} />
                </Route>

                <Route path="admin/giris" element={<AdminLogin />} />
                <Route path="admin" element={<RequireAdmin />}>
                  <Route element={<MainLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="slider" element={<SliderAdmin />} />
                    <Route path="duyurular" element={<AnnouncementsAdmin />} />
                    <Route path="hizmetler" element={<ServicesAdmin />} />
                    <Route path="birimler" element={<UnitsAdmin />} />
                    <Route path="sayfalar" element={<PagesAdmin />} />
                    <Route path="mesajlar" element={<MessagesAdmin />} />
                    <Route path="istatistikler" element={<StatsAdmin />} />
                    <Route path="otoparklar" element={<Buildings />} />
                    <Route path="yerlesim" element={<LayoutManagement />} />
                    <Route path="arac-islemleri" element={<CarManagement />} />
                    <Route path="park-alanlari" element={<SpotManagement />} />
                    <Route path="api" element={<ApiDocumentation />} />
                    <Route path="raporlar" element={<Reports />} />
                    <Route path="ayarlar" element={<Settings />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>
                </Route>
              </Routes>
            </SpotManagementProvider>
          </CarManagementProvider>
        </LayoutProvider>
      </BuildingsProvider>
      <ToastContainer position="top-right" autoClose={4000} newestOnTop />
    </SiteContentProvider>
  );
}

export default App;
