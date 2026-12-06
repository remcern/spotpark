import { useState } from 'react';
import { PencilIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import { toast } from 'react-toastify';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useSiteContent } from '@/contexts/SiteContentContext';
import { Service, img } from '@/data/siteData';
import { AdminPageHeader, Field, readAsDataUrl } from './adminUtils';

const slugify = (s: string) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function ServicesAdmin() {
  const { content, update } = useSiteContent();
  const [edit, setEdit] = useState<Service | null>(null);
  const [isNew, setIsNew] = useState(false);

  const save = () => {
    if (!edit) return;
    if (!edit.name.trim() || !edit.price.trim()) { toast.error('Hizmet adı ve ücret zorunludur.'); return; }
    const svc = isNew ? { ...edit, slug: slugify(edit.name) } : edit;
    if (isNew && content.services.some(s => s.slug === svc.slug)) { toast.error('Bu adla bir hizmet zaten var.'); return; }
    update('services', isNew ? [...content.services, svc] : content.services.map(s => s.slug === svc.slug ? svc : s));
    toast.success('Hizmet kaydedildi.'); setEdit(null);
  };

  return (
    <div>
      <AdminPageHeader title="Ürün (Hizmet) Yönetimi" desc="Ürünlerimiz menüsündeki hizmet detay sayfalarındaki açıklama, ücret, özellik ve görselleri yönetin."
        action={<Button icon={<PlusIcon className="h-4 w-4" />} onClick={() => { setIsNew(true); setEdit({ slug: '', name: '', short: '', description: '', price: '', priceNote: '', features: [], images: [img('galeri-1')] }); }}>Yeni Hizmet</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {content.services.map(s => (
          <div key={s.slug} className="card">
            <img src={s.images[0]} alt="" className="aspect-video w-full object-cover" />
            <div className="p-4">
              <p className="font-semibold">{s.name}</p><p className="text-sm text-primary-700 font-semibold">{s.price}</p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline" icon={<PencilIcon className="h-4 w-4" />} onClick={() => { setIsNew(false); setEdit(s); }}>Düzenle</Button>
                <Button size="sm" variant="danger" icon={<Trash2Icon className="h-4 w-4" />} onClick={() => { update('services', content.services.filter(x => x.slug !== s.slug)); toast.info('Hizmet silindi.'); }}>Sil</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Hizmet" size="xl" footer={<><Button variant="outline" onClick={() => setEdit(null)}>Vazgeç</Button><Button onClick={save}>Kaydet</Button></>}>
        {edit && (
          <div className="space-y-4">
            <Field label="Hizmet adı *" htmlFor="sn"><input id="sn" className="input" value={edit.name} onChange={e => setEdit({ ...edit, name: e.target.value })} /></Field>
            <Field label="Kısa açıklama" htmlFor="ssh"><input id="ssh" className="input" value={edit.short} onChange={e => setEdit({ ...edit, short: e.target.value })} /></Field>
            <Field label="Detaylı açıklama" htmlFor="sd"><textarea id="sd" rows={4} className="input" value={edit.description} onChange={e => setEdit({ ...edit, description: e.target.value })} /></Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Ücret *" htmlFor="sp"><input id="sp" className="input" value={edit.price} onChange={e => setEdit({ ...edit, price: e.target.value })} /></Field>
              <Field label="Ücret notu" htmlFor="spn"><input id="spn" className="input" value={edit.priceNote} onChange={e => setEdit({ ...edit, priceNote: e.target.value })} /></Field>
            </div>
            <Field label="Özellikler (her satıra bir özellik)" htmlFor="sf"><textarea id="sf" rows={4} className="input" value={edit.features.join('\n')} onChange={e => setEdit({ ...edit, features: e.target.value.split('\n').filter(Boolean) })} /></Field>
            <Field label="Görseller" htmlFor="sim" hint="Birden fazla görsel seçebilirsiniz; ilk görsel kapak olarak kullanılır.">
              <input id="sim" type="file" multiple accept="image/*" className="block text-sm" onChange={async e => { const fs = Array.from(e.target.files ?? []); const urls = await Promise.all(fs.map(readAsDataUrl)); setEdit({ ...edit, images: [...edit.images, ...urls] }); }} />
            </Field>
            <div className="flex flex-wrap gap-2">
              {edit.images.map((im, i) => (
                <button key={i} type="button" title="Kaldırmak için tıklayın" onClick={() => setEdit({ ...edit, images: edit.images.filter((_, j) => j !== i) })}>
                  <img src={im} alt="" className="h-16 w-28 object-cover rounded ring-1 ring-neutral-200 hover:opacity-60" />
                </button>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
