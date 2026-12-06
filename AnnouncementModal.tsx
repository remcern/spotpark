import { FileTextIcon, FileIcon, ImageIcon, DownloadIcon, CalendarIcon } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { Announcement, Attachment } from '@/data/siteData';
import { formatDate } from '@/contexts/SiteContentContext';

export const categoryCls: Record<Announcement['category'], string> = {
  Duyuru: 'bg-blue-100 text-blue-800',
  Kampanya: 'bg-primary-100 text-primary-800',
  Fırsat: 'bg-green-100 text-green-800',
};

export const attachmentIcon = (t: Attachment['type']) =>
  t === 'pdf' ? <FileTextIcon className="h-5 w-5 text-red-600" /> : t === 'word' ? <FileIcon className="h-5 w-5 text-blue-600" /> : <ImageIcon className="h-5 w-5 text-green-600" />;

export default function AnnouncementModal({ item, onClose }: { item: Announcement | null; onClose: () => void }) {
  return (
    <Modal open={!!item} onClose={onClose} title={item?.title ?? ''} size="xl">
      {item && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <span className={`badge ${categoryCls[item.category]}`}>{item.category}</span>
            <span className="inline-flex items-center gap-1 text-neutral-600"><CalendarIcon className="h-4 w-4" />{formatDate(item.date)}</span>
          </div>
          {item.image && <img src={item.image} alt="" className="w-full aspect-video object-cover rounded-lg" />}
          <p className="text-neutral-800 leading-relaxed whitespace-pre-line">{item.content}</p>
          {item.attachments.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-neutral-900 mb-2">Ekler</h4>
              <ul className="space-y-2">
                {item.attachments.map(a => (
                  <li key={a.name} className="flex items-center justify-between rounded-md border border-neutral-200 px-3 py-2">
                    <span className="flex items-center gap-2 text-sm">{attachmentIcon(a.type)}{a.name}</span>
                    {a.dataUrl ? (
                      <a href={a.dataUrl} download={a.name} className="inline-flex items-center gap-1 text-sm font-medium text-primary-700 hover:underline"><DownloadIcon className="h-4 w-4" />İndir</a>
                    ) : <span className="text-xs text-neutral-500">Örnek ek</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
