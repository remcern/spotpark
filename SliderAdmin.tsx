import { useState } from 'react';
import { PlusIcon, Trash2Icon, ArrowUpIcon, ArrowDownIcon, PencilIcon } from 'lucide-react';
import { toast } from 'react-toastify';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useSiteContent, uid } from '@/contexts/SiteContentContext';
import { Slide, img } from '@/data/siteData';
import { AdminPageHeader, Field, readAsDataUrl } from './adminUtils';

export default function SliderAdmin() {
  const { content, update } = useSiteContent();
  const [edit, setEdit] = useState<Slide | null>(null);
  const slides = content.slides;

  const save = () => {
    if (!edit) return;
    if (!edit.title.trim()) { toast.error('Başlık zorunludur.'); return; }
    const exists = slides.some(s => s.id === edit.id);
    update('slides', exists ? slides.map(s => s.id === edit.id ? edit : s) : [...slides, edit]);
    toast.success('Slayt kaydedildi.'); setEdit(null);
  };
  const move = (i: number, d: number) => {
    const arr = [...slides]; const j = i + d; if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]]; update('slides', arr);
  };
  const remove = (id: string) => {
    if (slides.filter(s => s.active).length <= 3 && slides.find(s => s.id === id)?.active) { toast.warn('Ana sayfada en az 3 aktif slayt bulunmalıdır.'); return; }
    update('slides', slides.filter(s => s.id !== id)); toast.info('Slayt silindi.');
  };

  return (
    <div>
      <AdminPageHeader title="Slider Yönetimi" desc="Ana sayfadaki otomatik geçişli slaytları düzenleyin (en az 3 aktif slayt)."
        action={<Button icon={<PlusIcon className="h-4 w-4" />} onClick={() => setEdit({ id: uid(), title: '', subtitle: '', image: img('galeri-1'), serviceSlug: content.services[0].slug, active: true })}>Yeni Slayt</Button>} />
      <ul className="space-y-3">
        {slides.map((s, i) => (
          <li key={s.id} className="card flex flex-col sm:flex-row gap-4 p-4 items-start sm:items-center">
            <img src={s.image} alt="" className="w-full sm:w-40 aspect-video object-cover rounded" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold">{s.title}</p>
              <p className="text-sm text-neutral-600">{s.subtitle}</p>
              <p className="text-xs text-neutral-500 mt-1">Bağlantı: /hizmetler/{s.serviceSlug} · {s.active ? <span className="badge-green">Aktif</span> : <span className="badge-yellow">Pasif</span>}</p>
            </div>
            <div className="flex gap-1">
              <button className="p-2 rounded hover:bg-neutral-100" aria-label="Yukarı taşı" onClick={() => move(i, -1)}><ArrowUpIcon className="h-4 w-4" /></button>
              <button className="p-2 rounded hover:bg-neutral-100" aria-label="Aşağı taşı" onClick={() => move(i, 1)}><ArrowDownIcon className="h-4 w-4" /></button>
              <button className="p-2 rounded hover:bg-neutral-100" aria-label="Düzenle" onClick={() => setEdit(s)}><PencilIcon className="h-4 w-4" /></button>
              <button className="p-2 rounded hover:bg-red-50 text-red-700" aria-label="Sil" onClick={() => remove(s.id)}><Trash2Icon className="h-4 w-4" /></button>
            </div>
          </li>
        ))}
      </ul>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Slayt" size="lg"
        footer={<><Button variant="outline" onClick={() => setEdit(null)}>Vazgeç</Button><Button onClick={save}>Kaydet</Button></>}>
        {edit && (
          <div className="space-y-4">
            <Field label="Başlık" htmlFor="st"><input id="st" className="input" value={edit.title} onChange={e => setEdit({ ...edit, title: e.target.value })} /></Field>
            <Field label="Alt metin" htmlFor="ss"><input id="ss" className="input" value={edit.subtitle} onChange={e => setEdit({ ...edit, subtitle: e.target.value })} /></Field>
            <Field label="Tıklanınca açılacak hizmet" htmlFor="sl">
              <select id="sl" className="select" value={edit.serviceSlug} onChange={e => setEdit({ ...edit, serviceSlug: e.target.value })}>
                {content.services.map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </Field>
            <Field label="Görsel" htmlFor="si" hint="JPG, PNG, SVG veya WEBP">
              <input id="si" type="file" accept="image/*" className="block text-sm" onChange={async e => { const f = e.target.files?.[0]; if (f) setEdit({ ...edit, image: await readAsDataUrl(f) }); }} />
            </Field>
            <img src={edit.image} alt="" className="w-full aspect-video object-cover rounded" />
            <label className="flex items-center gap-2"><input type="checkbox" checked={edit.active} onChange={e => setEdit({ ...edit, active: e.target.checked })} />Aktif</label>
          </div>
        )}
      </Modal>
    </div>
  );
}
