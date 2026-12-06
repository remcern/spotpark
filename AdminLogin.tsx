import { FormEvent, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ParkingSquareIcon, LockIcon } from 'lucide-react';

// Sunucu tarafı kimlik doğrulama yoktur; sunum amaçlı istemci taraflı demo girişidir.
export const ADMIN_USER = 'admin';
export const ADMIN_PASS = 'spotpark2026';
// sessionStorage bazı gömülü/önizleme ortamlarında kapalı olabilir; bu durumda bellekte tutulur.
let memFlag = false;
export const setAdmin = (v: boolean) => { memFlag = v; try { if (v) sessionStorage.setItem('spotpark-admin', '1'); else sessionStorage.removeItem('spotpark-admin'); } catch { /* yok say */ } };
export const isAdmin = () => { try { return memFlag || sessionStorage.getItem('spotpark-admin') === '1'; } catch { return memFlag; } };

export default function AdminLogin() {
  const nav = useNavigate();
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [err, setErr] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (u === ADMIN_USER && p === ADMIN_PASS) { setAdmin(true); nav('/admin'); }
    else setErr('Kullanıcı adı veya şifre hatalı.');
  };
  return (
    <div className="min-h-screen grid place-items-center bg-neutral-900 px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
        <div className="flex items-center gap-2 mb-6">
          <span className="grid place-items-center h-10 w-10 rounded-lg bg-primary-700 text-white"><ParkingSquareIcon className="h-6 w-6" /></span>
          <div><p className="font-bold text-lg leading-tight">SpotPark</p><p className="text-sm text-neutral-600">Yönetim Paneli</p></div>
        </div>
        <label htmlFor="user" className="block text-sm font-medium mb-1">Kullanıcı adı</label>
        <input id="user" className="input mb-4" value={u} onChange={e => setU(e.target.value)} autoComplete="username" />
        <label htmlFor="pass" className="block text-sm font-medium mb-1">Şifre</label>
        <input id="pass" type="password" className="input" value={p} onChange={e => setP(e.target.value)} autoComplete="current-password" />
        {err && <p role="alert" className="mt-3 text-sm text-red-700">{err}</p>}
        <button className="mt-6 w-full inline-flex justify-center items-center gap-2 rounded-lg bg-primary-700 py-3 font-semibold text-white hover:bg-primary-800"><LockIcon className="h-4 w-4" />Giriş Yap</button>
        <p className="mt-4 text-xs text-neutral-500 text-center">Demo hesabı: {ADMIN_USER} / {ADMIN_PASS}</p>
        <Link to="/" className="mt-3 block text-center text-sm text-primary-700 hover:underline">Siteye dön</Link>
      </form>
    </div>
  );
}
