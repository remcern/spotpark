import { useState } from 'react';
import { PencilIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import { toast } from 'react-toastify';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useSiteContent } from '@/contexts/SiteContentContext';
import { useBuildings } from '@/contexts/BuildingsContext';
import { Unit, img } from '@/data/siteData';
import { AdminPageHeader, Field, readAsDataUrl } from './adminUtils';

const slugify = (s: string) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Birimlerimiz (otopark) sayfalarının içerik yönetimi
export default function UnitsAdmin() {
  const { content, update } = useSiteContent();
  const { buildings } = useBuildings();
  const [edit, setEdit] = useState<Unit | null>(null);
  const [isNew, setIsNew] = useState(false);

  const save = () => {
    if (!edit) return;
    if (!edit.name.trim() || !edit.address.trim()) { toast.error('Birim adı ve adres zorunludur.'); return; }
    const u = isNew ? { ...edit, slug: slugify(edit.name) } : edit;
    if (isNew && content.units.some(x => x.slug === u.slug)) { toast.error('Bu adla bir birim zaten var.'); return; }
    update('units', isNew ? [...content.units, u] : content.units.map(x => x.slug === u.slug ? u : x));
    toast.success('Birim kaydedildi.'); setEdit(null);
  };

  return (
    <div>
      <AdminPageHeader title="Birim Yönetimi" desc="Birimlerimiz menüsündeki otopark sayfalarının adres, saat, ücret, açıklama, olanak ve görsellerini yönetin."
        action={<Button icon={<PlusIcon className="h-4 w-4" />} onClick={() => { setIsNew(true); setEdit({ slug: '', buildingId: buildings[0]?.id ?? '', name: '', district: '', address: '', hours: '7/24', hourlyPrice: 30, description: '', features: [], image: img('galeri-1') }); }}>Yeni Birim</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {content.units.map(u => (
          <div key={u.slug} className="card">
            <img src={u.image} alt="" className="aspect-video w-full object-cover" />
            <div className="p-4">
              <p className="font-semibold">{u.name}</p>
              <p className="text-sm text-neutral-600">{u.district} · {u.hours} · {u.hourlyPrice} ₺/saat</p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline" icon={<PencilIcon className="h-4 w-4" />} onClick={() => { setIsNew(false); setEdit(u); }}>Düzenle</Button>
                <Button size="sm" variant="danger" icon={<Trash2Icon className="h-4 w-4" />} onClick={() => { update('units', content.units.filter(x => x.slug !== u.slug)); toast.info('Birim silindi.'); }}>Sil</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Birim" size="xl" footer={<><Button variant="outline" onClick={() => setEdit(null)}>Vazgeç</Button><Button onClick={save}>Kaydet</Button></>}>
        {edit && (
          <div className="space-y-4">
            <Field label="Birim adı *" htmlFor="un"><input id="un" className="input" value={edit.name} onChange={e => setEdit({ ...edit, name: e.target.value })} /></Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="İlçe" htmlFor="ud"><input id="ud" className="input" value={edit.district} onChange={e => setEdit({ ...edit, district: e.target.value })} /></Field>
              <Field label="Doluluk verisinin geldiği otopark kaydı" htmlFor="ub">
                <select id="ub" className="select" value={edit.buildingId} onChange={e => setEdit({ ...edit, buildingId: e.target.value })}>
                  {buildings.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Açık adres *" htmlFor="ua" hint="Harita bu adrese göre gösterilir."><input id="ua" className="input" value={edit.address} onChange={e => setEdit({ ...edit, address: e.target.value })} /></Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Çalışma saatleri" htmlFor="uh"><input id="uh" className="input" value={edit.hours} onChange={e => setEdit({ ...edit, hours: e.target.value })} /></Field>
              <Field label="Saatlik ücret (₺)" htmlFor="up"><input id="up" type="number" min={0} className="input" value={edit.hourlyPrice} onChange={e => setEdit({ ...edit, hourlyPrice: Number(e.target.value) || 0 })} /></Field>
            </div>
            <Field label="Açıklama" htmlFor="ude"><textarea id="ude" rows={3} className="input" value={edit.description} onChange={e => setEdit({ ...edit, description: e.target.value })} /></Field>
            <Field label="Olanaklar (her satıra bir madde)" htmlFor="uf"><textarea id="uf" rows={4} className="input" value={edit.features.join('\n')} onChange={e => setEdit({ ...edit, features: e.target.value.split('\n').filter(Boolean) })} /></Field>
            <Field label="Görsel" htmlFor="ui"><input id="ui" type="file" accept="image/*" className="block text-sm" onChange={async e => { const f = e.target.files?.[0]; if (f) setEdit({ ...edit, image: await readAsDataUrl(f) }); }} /></Field>
            <img src={edit.image} alt="" className="w-full aspect-video object-cover rounded" />
          </div>
        )}
      </Modal>
    </div>
  );
}
