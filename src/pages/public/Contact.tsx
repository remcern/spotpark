import { FormEvent, useState } from 'react';
import { MapPinIcon, PhoneIcon, MailIcon, SendIcon, CheckCircle2Icon } from 'lucide-react';
import { toast } from 'react-toastify';
import PageHero from '@/components/public/PageHero';
import { useSiteContent, uid } from '@/contexts/SiteContentContext';
import { ContactMessage } from '@/data/siteData';

const empty = { name: '', email: '', type: 'Şikayet' as ContactMessage['type'], subject: '', message: '' };

export default function Contact() {
  const { content, update } = useSiteContent();
  const p = content.page;
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = 'Lütfen adınızı ve soyadınızı yazın.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Geçerli bir e-posta adresi yazın (ör. ad@alan.com).';
    if (form.subject.trim().length < 3) e.subject = 'Başlık en az 3 karakter olmalıdır.';
    if (form.message.trim().length < 10) e.message = 'Mesajınız en az 10 karakter olmalıdır.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) { toast.error('Lütfen işaretli alanları düzeltin.'); return; }
    // 1) Mesaj yönetim panelindeki "Gelen Mesajlar" kutusuna kaydedilir
    update('messages', [{ id: uid(), ...form, date: new Date().toISOString(), read: false }, ...content.messages]);
    // 2) Müşteri ilişkileri temsilcisine e-posta: sunucu kodu yazılmadığı için
    //    kullanıcının e-posta istemcisi mailto: bağlantısıyla hazır doldurulmuş olarak açılır.
    const body = `Gönderen: ${form.name} <${form.email}>\nTür: ${form.type}\n\n${form.message}`;
    window.location.href = `mailto:${p.crmEmail}?subject=${encodeURIComponent(`[${form.type}] ${form.subject}`)}&body=${encodeURIComponent(body)}`;
    toast.success('Mesajınız müşteri ilişkileri temsilcimize iletildi.');
    setSent(true); setForm(empty);
  };

  const field = (k: keyof typeof form) => ({
    id: k, value: form[k], 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-hata` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value }),
  });
  const err = (k: string) => errors[k] && <p id={`${k}-hata`} className="mt-1 text-sm text-red-700">{errors[k]}</p>;

  return (
    <>
      <PageHero title="İletişim" subtitle="Şikayet, öneri ve sorularınız doğrudan müşteri ilişkileri ekibimize ulaşır." crumbs={[{ label: 'İletişim' }]} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-10 lg:grid-cols-[1fr_1.618fr]">
        <div className="space-y-6">
          <ul className="space-y-4">
            <li className="flex gap-4 rounded-xl bg-white p-5 ring-1 ring-black/5"><MapPinIcon className="h-6 w-6 text-primary-700 shrink-0" /><div><p className="font-semibold">Adres</p><p className="text-neutral-700">{p.address}</p></div></li>
            <li className="flex gap-4 rounded-xl bg-white p-5 ring-1 ring-black/5"><PhoneIcon className="h-6 w-6 text-primary-700 shrink-0" /><div><p className="font-semibold">Telefon</p><a className="text-neutral-700 hover:underline" href={`tel:${p.phone.replace(/\s/g, '')}`}>{p.phone}</a></div></li>
            <li className="flex gap-4 rounded-xl bg-white p-5 ring-1 ring-black/5"><MailIcon className="h-6 w-6 text-primary-700 shrink-0" /><div><p className="font-semibold">E-posta</p><a className="text-neutral-700 hover:underline" href={`mailto:${p.email}`}>{p.email}</a></div></li>
          </ul>
          <div className="rounded-2xl overflow-hidden ring-1 ring-black/5 shadow-sm">
            <iframe title="SpotPark genel müdürlük konumu (Google Haritalar)" className="w-full h-80" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(p.mapQuery)}&z=14&output=embed`} />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 md:p-10 shadow-md ring-1 ring-black/5">
          <h2 className="text-2xl font-bold">Şikayet ve Öneri Formu</h2>
          <p className="mt-1 text-neutral-600">Formu gönderdiğinizde mesajınız <strong>{p.crmEmail}</strong> adresindeki müşteri ilişkileri temsilcimize e-posta olarak iletilir.</p>
          {sent && <p role="status" className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-green-800"><CheckCircle2Icon className="h-5 w-5" />Teşekkürler! Mesajınız alındı, en geç 2 iş günü içinde dönüş yapılacaktır.</p>}
          <form onSubmit={submit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="name" className="block text-sm font-medium mb-1">Ad Soyad *</label><input className="input" autoComplete="name" {...field('name')} />{err('name')}</div>
            <div><label htmlFor="email" className="block text-sm font-medium mb-1">E-posta *</label><input type="email" className="input" autoComplete="email" {...field('email')} />{err('email')}</div>
            <div><label htmlFor="type" className="block text-sm font-medium mb-1">Mesaj Türü</label>
              <select className="select" {...field('type')}><option>Şikayet</option><option>Öneri</option><option>Bilgi Talebi</option></select></div>
            <div><label htmlFor="subject" className="block text-sm font-medium mb-1">Başlık *</label><input className="input" {...field('subject')} />{err('subject')}</div>
            <div className="sm:col-span-2"><label htmlFor="message" className="block text-sm font-medium mb-1">İçerik *</label><textarea rows={6} className="input" {...field('message')} />{err('message')}</div>
            <div className="sm:col-span-2">
              <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-primary-700 px-6 py-3.5 font-semibold text-white hover:bg-primary-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-700">
                <SendIcon className="h-5 w-5" />Gönder
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
