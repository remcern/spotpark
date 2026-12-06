/* SpotPark - ortak yardımcılar: menü, footer, açılır pencere (modal), bildirim (toast) */

// Sayfanın kök klasöre göre konumu: ziyaretçi sayfaları "", yönetim sayfaları "../"
const BASE = document.documentElement.dataset.base || '';

// Görsel yolu: data: veya http ile başlamıyorsa sayfanın konumuna göre düzeltilir
const src = p => (!p || /^(data:|https?:|blob:)/.test(p)) ? (p || '') : BASE + p;

// HTML'e yazılan her metin kaçışlanır (XSS önlemi)
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const formatDate = iso => new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
const formatDateTime = iso => new Date(iso).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const qs = name => new URLSearchParams(location.search).get(name);
const sortByDateDesc = (a, b) => b.date.localeCompare(a.date);

const CATEGORY_CLS = { Duyuru: 'badge-blue', Kampanya: 'badge-orange', 'Fırsat': 'badge-green' };
const attachmentIcon = t => t === 'pdf' ? icon('file-text', 'c-red') : t === 'word' ? icon('file', 'c-blue') : icon('image', 'c-green');

/* ---------- Bildirim (toast) ---------- */
function toast(message, type = 'success') {
  let box = $('#toast-box');
  if (!box) { box = document.createElement('div'); box.id = 'toast-box'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
  const t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.textContent = message;
  box.appendChild(t);
  setTimeout(() => t.classList.add('hide'), 3200);
  setTimeout(() => t.remove(), 3600);
}

/* ---------- Açılır pencere (modal) ---------- */
let lastFocus = null;
function openModal({ title, body, footer = '', size = '' }) {
  closeModal();
  lastFocus = document.activeElement;
  const wrap = document.createElement('div');
  wrap.className = 'modal-wrap';
  wrap.id = 'modal';
  wrap.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="modal ${size}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-head"><h2 id="modal-title">${esc(title)}</h2>
        <button type="button" class="icon-btn" data-close aria-label="Kapat">${icon('x')}</button></div>
      <div class="modal-body">${body}</div>
      ${footer ? `<div class="modal-foot">${footer}</div>` : ''}
    </div>`;
  document.body.appendChild(wrap);
  document.body.classList.add('no-scroll');
  wrap.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  requestAnimationFrame(() => wrap.classList.add('open'));
  const first = wrap.querySelector('input, select, textarea, button:not([data-close])') || wrap.querySelector('button');
  if (first) first.focus();
  return wrap;
}
function closeModal() {
  const m = $('#modal');
  if (!m) return;
  m.remove();
  document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- Duyuru ayrıntı penceresi ---------- */
function showAnnouncement(a) {
  const atts = a.attachments.length ? `
    <h3 class="h-sm">Ekler</h3>
    <ul class="att-list">${a.attachments.map(x => `
      <li><span class="att-name">${attachmentIcon(x.type)}${esc(x.name)}</span>
      ${x.dataUrl ? `<a class="link" href="${x.dataUrl}" download="${esc(x.name)}">${icon('download')}İndir</a>` : '<span class="muted small">Örnek ek</span>'}</li>`).join('')}
    </ul>` : '';
  openModal({
    title: a.title, size: 'modal-lg',
    body: `<div class="row-gap"><span class="badge ${CATEGORY_CLS[a.category]}">${esc(a.category)}</span>
      <span class="muted">${icon('calendar')} ${formatDate(a.date)}</span></div>
      ${a.image ? `<img class="modal-img" src="${esc(src(a.image))}" alt="">` : ''}
      <p class="pre">${esc(a.content)}</p>${atts}`,
  });
}

/* ---------- Ziyaretçi menüsü ve footer ---------- */
function initPublicChrome() {
  const c = Store.content();
  // Alt menüler yönetim panelindeki ürün ve birim kayıtlarından doldurulur
  const fill = (id, items) => $$(`[data-submenu="${id}"]`).forEach(ul => {
    ul.querySelectorAll('li.dyn').forEach(li => li.remove());
    ul.insertAdjacentHTML('beforeend', items.map(i => `<li class="dyn"><a href="${i.href}">${esc(i.label)}</a></li>`).join(''));
  });
  fill('urunler', c.services.map(s => ({ label: s.name, href: 'urun-detay.html?id=' + encodeURIComponent(s.slug) })));
  fill('birimler', c.units.map(u => ({ label: u.name, href: 'birim-detay.html?id=' + encodeURIComponent(u.slug) })));

  // Masaüstü açılır menüler: fare ile, tıklama ile ve klavye ile açılır
  $$('.dropdown').forEach(dd => {
    const btn = dd.querySelector('button');
    const set = v => { dd.classList.toggle('open', v); btn.setAttribute('aria-expanded', v); };
    dd.addEventListener('mouseenter', () => set(true));
    dd.addEventListener('mouseleave', () => set(false));
    btn.addEventListener('click', () => set(!dd.classList.contains('open')));
    dd.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); btn.focus(); } });
    dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget)) set(false); });
  });

  // Mobil menü (hamburger) ve akordeon alt menüler
  const toggle = $('#menu-toggle'), mobile = $('#mobil-menu');
  if (toggle) toggle.addEventListener('click', () => {
    const open = !mobile.classList.contains('open');
    mobile.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.innerHTML = icon(open ? 'x' : 'menu') + '<span class="sr-only">Menüyü aç/kapat</span>';
  });
  $$('.m-sub-toggle').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open);
    b.nextElementSibling.hidden = !open;
  }));

  // Kaydırınca üst menüye gölge
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Footer: yönetim panelindeki "Sayfa İçerikleri" ekranından gelir
  const p = c.page;
  const setText = (sel, v) => $$(sel).forEach(el => { el.textContent = v; });
  setText('[data-p="shortIntro"]', p.shortIntro);
  setText('[data-p="address"]', p.address);
  setText('[data-p="companyName"]', p.companyName);
  setText('[data-p="designer"]', p.designer);
  $$('[data-p="phone"]').forEach(a => { a.textContent = p.phone; a.href = 'tel:' + p.phone.replace(/\s/g, ''); });
  $$('[data-p="email"]').forEach(a => { a.textContent = p.email; a.href = 'mailto:' + p.email; });
  ['instagram', 'x', 'linkedin', 'youtube'].forEach(k => $$(`[data-social="${k}"]`).forEach(a => { a.href = p.social[k]; }));
  setText('[data-year]', new Date().getFullYear());
  const fs = $('#footer-urunler');
  if (fs) fs.innerHTML = c.services.map(s => `<li><a href="urun-detay.html?id=${encodeURIComponent(s.slug)}">${esc(s.name)}</a></li>`).join('');
}

/* ---------- Görünür olunca beliren öğeler (mikro animasyon) ---------- */
function initReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const obs = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
  }), { threshold: 0.12 });
  els.forEach(e => obs.observe(e));
}
