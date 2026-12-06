import { useState } from 'react';
import { MailOpenIcon, MailIcon, Trash2Icon } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { useSiteContent } from '@/contexts/SiteContentContext';
import { ContactMessage } from '@/data/siteData';
import { AdminPageHeader } from './adminUtils';

export default function MessagesAdmin() {
  const { content, update } = useSiteContent();
  const [open, setOpen] = useState<ContactMessage | null>(null);
  const msgs = content.messages;
  const show = (m: ContactMessage) => { setOpen(m); update('messages', msgs.map(x => x.id === m.id ? { ...x, read: true } : x)); };

  return (
    <div>
      <AdminPageHeader title="Gelen Mesajlar" desc={`İletişim formundan gelen şikayet ve öneriler (${msgs.filter(m => !m.read).length} okunmamış).`} />
      <div className="card overflow-x-auto">
        <table className="table">
          <thead><tr><th></th><th>Tarih</th><th>Gönderen</th><th>Tür</th><th>Başlık</th><th></th></tr></thead>
          <tbody>
            {msgs.map(m => (
              <tr key={m.id} className={`cursor-pointer hover:bg-neutral-50 ${m.read ? '' : 'font-semibold'}`} onClick={() => show(m)}>
                <td>{m.read ? <MailOpenIcon className="h-4 w-4 text-neutral-400" /> : <MailIcon className="h-4 w-4 text-primary-700" />}</td>
                <td className="whitespace-nowrap">{new Date(m.date).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' })}</td>
                <td>{m.name}</td>
                <td><span className={m.type === 'Şikayet' ? 'badge-red' : m.type === 'Öneri' ? 'badge-green' : 'badge-blue'}>{m.type}</span></td>
                <td>{m.subject}</td>
                <td><button aria-label="Sil" className="p-2 text-red-700 hover:bg-red-50 rounded" onClick={e => { e.stopPropagation(); update('messages', msgs.filter(x => x.id !== m.id)); }}><Trash2Icon className="h-4 w-4" /></button></td>
              </tr>
            ))}
            {msgs.length === 0 && <tr><td colSpan={6} className="text-center text-neutral-500">Mesaj yok.</td></tr>}
          </tbody>
        </table>
      </div>
      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.subject ?? ''} size="lg">
        {open && <div className="space-y-2 text-sm">
          <p><strong>Gönderen:</strong> {open.name} &lt;{open.email}&gt;</p>
          <p><strong>Tür:</strong> {open.type}</p>
          <p className="whitespace-pre-line rounded bg-neutral-50 p-3 text-base">{open.message}</p>
          <a className="inline-block mt-2 text-primary-700 font-semibold hover:underline" href={`mailto:${open.email}?subject=${encodeURIComponent('Re: ' + open.subject)}`}>Yanıtla</a>
        </div>}
      </Modal>
    </div>
  );
}
