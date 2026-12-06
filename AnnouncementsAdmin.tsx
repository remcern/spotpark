import { useState } from 'react';
import { PlusIcon, PencilIcon, Trash2Icon, XIcon, PaperclipIcon } from 'lucide-react';
import { toast } from 'react-toastify';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useSiteContent, uid, formatDate } from '@/contexts/SiteContentContext';
import { Announcement } from '@/data/siteData';
import { attachmentIcon, categoryCls } from '@/components/public/AnnouncementModal';
import { AdminPageHeader, Field, readAsDataUrl, toAttachment } from './adminUtils';

const blank = (): Announcement => ({ id: uid(), title: '', category: 'Duyuru', date: new Date().toISOString().slice(0, 10), summary: '', content: '', attachments: [] });

export default function AnnouncementsAdmin() {
  const { content, update } = useSiteContent();
  const [edit, setEdit] = useState<Announcement | null>(null);
  const list = [...content.announcements].sort((a, b) => b.date.localeCompare(a.date));

  const save = () => {
    if (!edit) return;
    if (!edit.title.trim() || !edit.content.trim()) { toast.error('Başlık ve içerik zorunludur.'); return; }
    const exists = content.announcements.some(a => a.id === edit.id);
    update('announcements', exists ? content.announcements.map(a => a.id === edit.id ? edit : a) : [edit, ...content.announcements]);
    toast.success('Duyuru yayınlandı.'); setEdit(null);
  };

  return (
    <div>
      <AdminPageHeader title="Duyuru Yönetimi" desc="Duyuru, fırsat ve kampanyaları ekleyin; PDF, Word ve resim dosyaları iliştirin."
        action={<Button icon={<PlusIcon className="h-4 w-4" />} onClick={() => setEdit(blank())}>Yeni Duyuru</Button>} />
      <div className="card overflow-x-auto">
        <table className="table">
          <thead><tr><th>Tarih</th><th>Başlık</th><th>Kategori</th><th>Ek</th><th className="text-right">İşlem</th></tr></thead>
          <tbody>
            {list.map(a => (
              <tr key={a.id}>
                <td className="whitespace-nowrap">{formatDate(a.date)}</td>
                <td className="font-medium">{a.title}</td>
                <td><span className={`badge ${categoryCls[a.category]}`}>{a.category}</span></td>
                <td>{a.attachments.length > 0 && <span className="inline-flex items-center gap-1"><PaperclipIcon className="h-4 w-4" />{a.attachments.length}</span>}</td>
                <td className="text-right whitespace-nowrap">
                  <button className="p-2 rounded hover:bg-neutral-100" aria-label="Düzenle" onClick={() => setEdit(a)}><PencilIcon className="h-4 w-4" /></button>
                  <button className="p-2 rounded hover:bg-red-50 text-red-700" aria-label="Sil" onClick={() => { update('announcements', content.announcements.filter(x => x.id !== a.id)); toast.info('Duyuru silindi.'); }}><Trash2Icon className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit && content.announcements.some(a => a.id === edit.id) ? 'Duyuruyu Düzenle' : 'Yeni Duyuru'} size="xl"
        footer={<><Button variant="outline" onClick={() => setEdit(null)}>Vazgeç</Button><Button onClick={save}>Yayınla</Button></>}>
        {edit && (
          <div className="space-y-4">
            <Field label="Başlık *" htmlFor="at"><input id="at" className="input" value={edit.title} onChange={e => setEdit({ ...edit, title: e.target.value })} /></Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Kategori" htmlFor="ac">
                <select id="ac" className="select" value={edit.category} onChange={e => setEdit({ ...edit, category: e.target.value as Announcement['category'] })}>
                  <option>Duyuru</option><option>Kampanya</option><option>Fırsat</option>
                </select>
              </Field>
              <Field label="Yayın tarihi" htmlFor="ad"><input id="ad" type="date" className="input" value={edit.date} onChange={e => setEdit({ ...edit, date: e.target.value })} /></Field>
            </div>
            <Field label="Kısa özet" htmlFor="as"><input id="as" className="input" value={edit.summary} onChange={e => setEdit({ ...edit, summary: e.target.value })} /></Field>
            <Field label="İçerik *" htmlFor="ai"><textarea id="ai" rows={5} className="input" value={edit.content} onChange={e => setEdit({ ...edit, content: e.target.value })} /></Field>
            <Field label="Kapak resmi" htmlFor="ar">
              <input id="ar" type="file" accept="image/*" className="block text-sm" onChange={async e => { const f = e.target.files?.[0]; if (f) setEdit({ ...edit, image: await readAsDataUrl(f) }); }} />
            </Field>
            <Field label="Ek dosyalar (PDF, Word, resim)" htmlFor="af" hint="1,5 MB'a kadar dosyalar tarayıcıda saklanır ve sitede indirilebilir; daha büyük dosyalar yalnızca adıyla listelenir.">
              <input id="af" type="file" multiple accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/*" className="block text-sm"
                onChange={async e => { const files = Array.from(e.target.files ?? []); const atts = await Promise.all(files.map(toAttachment)); setEdit({ ...edit, attachments: [...edit.attachments, ...atts] }); e.target.value = ''; }} />
            </Field>
            {edit.attachments.length > 0 && (
              <ul className="space-y-2">
                {edit.attachments.map((a, i) => (
                  <li key={a.name + i} className="flex items-center justify-between rounded border border-neutral-200 px-3 py-2 text-sm">
                    <span className="flex items-center gap-2">{attachmentIcon(a.type)}{a.name}{a.size ? ` (${Math.round(a.size / 1024)} KB)` : ''}</span>
                    <button aria-label="Eki kaldır" onClick={() => setEdit({ ...edit, attachments: edit.attachments.filter((_, j) => j !== i) })}><XIcon className="h-4 w-4" /></button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
