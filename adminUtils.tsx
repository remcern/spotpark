import { ReactNode } from 'react';
import { Attachment } from '@/data/siteData';

export const MAX_INLINE = 1.5 * 1024 * 1024; // 1,5 MB üzeri dosyalar yalnızca ad olarak kaydedilir

export const fileType = (f: File): Attachment['type'] =>
  f.type === 'application/pdf' ? 'pdf'
    : /word|officedocument\.wordprocessingml|msword/.test(f.type) || /\.(docx?|rtf)$/i.test(f.name) ? 'word'
    : f.type.startsWith('image/') ? 'image' : 'other';

export const readAsDataUrl = (f: File) => new Promise<string>((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(r.result as string);
  r.onerror = rej;
  r.readAsDataURL(f);
});

export async function toAttachment(f: File): Promise<Attachment> {
  return { name: f.name, type: fileType(f), size: f.size, dataUrl: f.size <= MAX_INLINE ? await readAsDataUrl(f) : undefined };
}

export function Field({ label, htmlFor, children, hint }: { label: string; htmlFor: string; children: ReactNode; hint?: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-neutral-700 mb-1">{label}</label>
      {children}
      {hint && <p className="text-xs text-neutral-500 mt-1">{hint}</p>}
    </div>
  );
}

export function AdminPageHeader({ title, desc, action }: { title: string; desc: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div><h2 className="text-2xl font-semibold">{title}</h2><p className="text-neutral-600">{desc}</p></div>
      {action}
    </div>
  );
}
