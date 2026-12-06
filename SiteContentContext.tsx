import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { defaultContent, SiteContent } from '@/data/siteData';

// Sunucu tarafı kod olmadan içerik yönetimi:
// Tüm ön yüz içerikleri bu context'te tutulur, yönetim panelinden değiştirilir
// ve tarayıcının localStorage alanına JSON olarak yazılır.

const STORAGE_KEY = 'spotpark-content-v2';

interface SiteContentContextType {
  content: SiteContent;
  update: <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => void;
  resetAll: () => void;
}

const SiteContentContext = createContext<SiteContentContextType | undefined>(undefined);

function load(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaultContent, ...JSON.parse(raw) };
  } catch {
    /* bozuk veri: varsayılana dön */
  }
  return defaultContent;
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      // Kota aşımı (ör. büyük ek dosyalar) durumunda sessizce devam et
      console.warn('İçerik tarayıcıya kaydedilemedi (depolama kotası).');
    }
  }, [content]);

  const update: SiteContentContextType['update'] = (key, value) =>
    setContent(prev => ({ ...prev, [key]: value }));

  const resetAll = () => setContent(defaultContent);

  return (
    <SiteContentContext.Provider value={{ content, update, resetAll }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) throw new Error('useSiteContent, SiteContentProvider içinde kullanılmalıdır');
  return ctx;
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
