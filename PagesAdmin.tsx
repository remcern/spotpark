import { useState } from 'react';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import { useSiteContent } from '@/contexts/SiteContentContext';
import { PageContent } from '@/data/siteData';
import { AdminPageHeader, Field } from './adminUtils';

const tabs = ['Hakkımızda', 'Misyon-Vizyon', 'İletişim ve Footer'] as const;

export default function PagesAdmin() {
  const { content, update, resetAll } = useSiteContent();
  const [p, setP] = useState<PageContent>(content.page);
  const [tab, setTab] = useState<(typeof tabs)[number]>('Hakkımızda');
  const set = (k: keyof PageContent) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setP({ ...p, [k]: e.target.value });

  return (
    <div>
      <AdminPageHeader title="Sayfa İçerikleri" desc="Kurumsal sayfaların metinlerini ve iletişim bilgilerini düzenleyin."
        action={<Button onClick={() => { update('page', p); toast.success('Sayfa içerikleri kaydedildi.'); }}>Kaydet</Button>} />
      <div className="flex gap-2 mb-6 border-b border-neutral-200" role="tablist">
        {tabs.map(t => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`px-4 py-2 -mb-px border-b-2 font-medium ${tab === t ? 'border-primary-700 text-primary-700' : 'border-transparent text-neutral-600'}`}>{t}</button>)}
      </div>
      <div className="card card-body space-y-4 max-w-3xl">
        {tab === 'Hakkımızda' && <>
          <Field label="Başlık" htmlFor="pt"><input id="pt" className="input" value={p.aboutTitle} onChange={set('aboutTitle')} /></Field>
          <Field label="Metin" htmlFor="pa"><textarea id="pa" rows={8} className="input" value={p.about} onChange={set('about')} /></Field>
          <Field label="Öne çıkanlar (her satıra bir madde)" htmlFor="ph"><textarea id="ph" rows={4} className="input" value={p.aboutHighlights.join('\n')} onChange={e => setP({ ...p, aboutHighlights: e.target.value.split('\n').filter(Boolean) })} /></Field>
        </>}
        {tab === 'Misyon-Vizyon' && <>
          <Field label="Misyon" htmlFor="pm"><textarea id="pm" rows={4} className="input" value={p.mission} onChange={set('mission')} /></Field>
          <Field label="Vizyon" htmlFor="pv"><textarea id="pv" rows={4} className="input" value={p.vision} onChange={set('vision')} /></Field>
          <Field label="Değerler (virgülle ayırın)" htmlFor="pva"><input id="pva" className="input" value={p.values.join(', ')} onChange={e => setP({ ...p, values: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} /></Field>
        </>}
        {tab === 'İletişim ve Footer' && <>
          <Field label="Firma adı" htmlFor="pc"><input id="pc" className="input" value={p.companyName} onChange={set('companyName')} /></Field>
          <Field label="Kısa tanıtım (footer)" htmlFor="pi"><textarea id="pi" rows={2} className="input" value={p.shortIntro} onChange={set('shortIntro')} /></Field>
          <Field label="Açık adres" htmlFor="pad"><input id="pad" className="input" value={p.address} onChange={set('address')} /></Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Telefon" htmlFor="pp"><input id="pp" className="input" value={p.phone} onChange={set('phone')} /></Field>
            <Field label="Genel e-posta" htmlFor="pe"><input id="pe" className="input" value={p.email} onChange={set('email')} /></Field>
          </div>
          <Field label="Müşteri ilişkileri e-postası" htmlFor="pcrm" hint="Şikayet ve öneri formu bu adrese iletilir."><input id="pcrm" className="input" value={p.crmEmail} onChange={set('crmEmail')} /></Field>
          <Field label="Harita konumu (Google Haritalar arama metni)" htmlFor="pmq"><input id="pmq" className="input" value={p.mapQuery} onChange={set('mapQuery')} /></Field>
          <div className="grid sm:grid-cols-2 gap-4">
            {(['instagram', 'x', 'linkedin', 'youtube'] as const).map(k => (
              <Field key={k} label={k} htmlFor={`so-${k}`}><input id={`so-${k}`} className="input" value={p.social[k]} onChange={e => setP({ ...p, social: { ...p.social, [k]: e.target.value } })} /></Field>
            ))}
          </div>
          <Field label="Web sitesi tasarımcısı" htmlFor="pd"><input id="pd" className="input" value={p.designer} onChange={set('designer')} /></Field>
        </>}
      </div>
      <button className="mt-8 text-sm text-red-700 hover:underline" onClick={() => { if (window.confirm('Tüm site içerikleri varsayılan demo verilere döndürülsün mü?')) { resetAll(); window.location.reload(); } }}>Tüm içerikleri varsayılana sıfırla</button>
    </div>
  );
}
