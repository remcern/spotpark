import { Link } from 'react-router-dom';
export default function NotFoundPublic() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-bold text-primary-700">404</p>
      <h1 className="mt-4 text-2xl font-bold">Aradığınız sayfa bulunamadı</h1>
      <p className="mt-2 text-neutral-600">Sayfa taşınmış veya kaldırılmış olabilir.</p>
      <Link to="/" className="mt-8 inline-block rounded-lg bg-primary-700 px-5 py-3 font-semibold text-white">Ana Sayfaya Dön</Link>
    </section>
  );
}
