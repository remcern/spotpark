/* SpotPark - ziyaretçi sayfalarının içerikleri
 * Her sayfanın <body data-page="..."> değeri hangi fonksiyonun çalışacağını belirler.
 */

const occupancy = b => b && b.totalSpots ? Math.round((b.occupiedSpots / b.totalSpots) * 100) : 0;
const barCls = r => r > 85 ? 'bar-red' : r > 60 ? 'bar-yellow' : 'bar-green';
const buildingOf = u => Store.ops().buildings.find(b => b.id === u.buildingId);

const Pages = {
  /* ---------- Ana sayfa ---------- */
  home() {
    const c = Store.content();
    initSlider(c.slides.filter(s => s.active));

    const bs = Store.ops().buildings;
    const total = bs.reduce((t, b) => t + b.totalSpots, 0);
    const free = bs.reduce((t, b) => t + (b.totalSpots - b.occupiedSpots), 0);
    $('#doluluk-ozet').innerHTML = `${c.units.length} otoparkımızda <span class="c-green">${free}</span> / ${total} alan boş`;

    $('#ana-urunler').innerHTML = c.services.slice(0, 3).map(serviceCard).join('');

    const latest = [...c.announcements].sort(sortByDateDesc).slice(0, 5);
    const list = $('#ana-duyurular');
    list.innerHTML = latest.map(a => {
      const d = new Date(a.date);
      return `<li><button type="button" class="ann-row" data-id="${esc(a.id)}">
        <span class="date-box"><strong>${d.getDate()}</strong><small>${d.toLocaleDateString('tr-TR', { month: 'short' })}</small></span>
        <span class="ann-text"><span class="row-gap"><span class="badge ${CATEGORY_CLS[a.category]}">${esc(a.category)}</span><span class="muted small only-mobile">${formatDate(a.date)}</span></span>
        <span class="ann-title">${esc(a.title)}</span><span class="muted small truncate">${esc(a.summary)}</span></span></button></li>`;
    }).join('');
    list.addEventListener('click', e => {
      const b = e.target.closest('[data-id]');
      if (b) showAnnouncement(c.announcements.find(a => a.id === b.dataset.id));
    });

    $('#ana-birimler').innerHTML = c.units.map(u => {
      const r = occupancy(buildingOf(u));
      return `<a class="card card-link reveal" href="birim-detay.html?id=${encodeURIComponent(u.slug)}">
        <img class="ratio-4-3" src="${esc(src(u.image))}" alt="">
        <div class="card-pad"><h3>${esc(u.name)}</h3><p class="muted small">${icon('map-pin')} ${esc(u.district)}</p>
        <div class="occ"><div class="occ-label"><span>Doluluk</span><span>%${r}</span></div>
        <div class="bar"><div class="${barCls(r)}" style="width:${r}%"></div></div></div></div></a>`;
    }).join('');
  },

  /* ---------- Hakkımızda ---------- */
  about() {
    const p = Store.content().page;
    $('#hero-sub').textContent = p.aboutTitle;
    $('#about-title').textContent = p.aboutTitle;
    $('#about-text').textContent = p.about;
    $('#about-highlights').innerHTML = p.aboutHighlights.map(h => `<li>${icon('check-circle-2', 'c-green')}<span>${esc(h)}</span></li>`).join('');
  },

  /* ---------- Misyon-Vizyon ---------- */
  mission() {
    const p = Store.content().page;
    $('#mission').textContent = p.mission;
    $('#vision').textContent = p.vision;
    $('#values').innerHTML = p.values.map(v => `<li>${esc(v)}</li>`).join('');
  },

  /* ---------- Ürünlerimiz ---------- */
  services() {
    $('#urun-listesi').innerHTML = Store.content().services.map(serviceCard).join('');
  },

  serviceDetail() {
    const c = Store.content();
    const s = c.services.find(x => x.slug === qs('id'));
    if (!s) return notFound();
    document.title = s.name + ' | SpotPark';
    $('#hero-title').textContent = s.name;
    $('#hero-sub').textContent = s.short;
    $('#crumb-current').textContent = s.name;
    let active = 0;
    const main = $('#urun-gorsel');
    const draw = () => {
      main.src = src(s.images[active]); main.alt = `${s.name} görseli ${active + 1}`;
      $$('#urun-galeri button').forEach((b, i) => b.classList.toggle('active', i === active));
    };
    $('#urun-galeri').innerHTML = s.images.map((im, i) => `<button type="button" aria-label="${i + 1}. görseli göster"><img src="${esc(src(im))}" alt=""></button>`).join('');
    $$('#urun-galeri button').forEach((b, i) => b.addEventListener('click', () => { active = i; draw(); }));
    draw();
    $('#urun-aciklama').textContent = s.description;
    $('#urun-ucret').textContent = s.price;
    $('#urun-ucret-not').textContent = s.priceNote;
    $('#urun-ozellik').innerHTML = s.features.map(f => `<li>${icon('check', 'c-green')}${esc(f)}</li>`).join('');
    $('#diger-urunler').innerHTML = c.services.filter(x => x.slug !== s.slug).slice(0, 3)
      .map(o => `<li><a class="list-link" href="urun-detay.html?id=${encodeURIComponent(o.slug)}">${esc(o.name)}</a></li>`).join('');
  },

  /* ---------- Birimlerimiz ---------- */
  units() {
    $('#birim-listesi').innerHTML = Store.content().units.map(u => `
      <a class="card card-link card-row reveal" href="birim-detay.html?id=${encodeURIComponent(u.slug)}">
        <img src="${esc(src(u.image))}" alt="">
        <div class="card-pad"><h2 class="h-card">${esc(u.name)}</h2>
          <p class="muted small icon-line">${icon('map-pin')}${esc(u.address)}</p>
          <p class="muted small icon-line">${icon('clock')}${esc(u.hours)}</p>
          <p>${esc(u.description)}</p><p class="price">${u.hourlyPrice} ₺ / saat</p></div></a>`).join('');
  },

  unitDetail() {
    const u = Store.content().units.find(x => x.slug === qs('id'));
    if (!u) return notFound();
    const b = buildingOf(u);
    document.title = u.name + ' | SpotPark';
    $('#hero-title').textContent = u.name;
    $('#hero-sub').textContent = u.description;
    $('#crumb-current').textContent = u.name;
    $('#birim-gorsel').src = src(u.image);
    $('#birim-gorsel').alt = u.name + ' illüstrasyonu';
    $('#birim-olanak').innerHTML = u.features.map(f => `<li>${icon('check', 'c-green')}${esc(f)}</li>`).join('');
    $('#birim-harita').innerHTML = `<iframe title="${esc(u.name)} harita konumu" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(u.address)}&z=15&output=embed"></iframe>`;
    $('#birim-bos').innerHTML = b ? `<p class="small">Şu an boş alan</p><p class="big-num">${b.totalSpots - b.occupiedSpots}</p><p class="small">/ ${b.totalSpots} toplam</p>` : '';
    $('#birim-adres').textContent = u.address;
    $('#birim-saat').textContent = u.hours;
    $('#birim-ucret').textContent = u.hourlyPrice + ' ₺ / saat';
  },

  /* ---------- Duyurular (en yeniden en eskiye) ---------- */
  announcements() {
    const c = Store.content();
    let filter = 'Tümü', q = '';
    const list = $('#duyuru-listesi');
    const draw = () => {
      const items = [...c.announcements].sort(sortByDateDesc)
        .filter(a => filter === 'Tümü' || a.category === filter)
        .filter(a => (a.title + ' ' + a.summary).toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr')));
      list.innerHTML = items.length ? items.map(a => `
        <li><span class="dot" aria-hidden="true"></span>
          <button type="button" class="ann-card" data-id="${esc(a.id)}">
            <span class="row-gap small"><time datetime="${a.date}"><strong>${formatDate(a.date)}</strong></time>
              <span class="badge ${CATEGORY_CLS[a.category]}">${esc(a.category)}</span>
              ${a.attachments.length ? `<span class="muted">${icon('paperclip')} ${a.attachments.length} ek</span>` : ''}</span>
            <span class="ann-title lg">${esc(a.title)}</span><span class="muted">${esc(a.summary)}</span>
          </button></li>`).join('') : '<li class="muted">Sonuç bulunamadı.</li>';
    };
    $$('#duyuru-filtre button').forEach(b => b.addEventListener('click', () => {
      filter = b.dataset.f;
      $$('#duyuru-filtre button').forEach(x => x.setAttribute('aria-pressed', x === b));
      draw();
    }));
    $('#duyuru-ara').addEventListener('input', e => { q = e.target.value; draw(); });
    list.addEventListener('click', e => {
      const b = e.target.closest('[data-id]');
      if (b) showAnnouncement(c.announcements.find(a => a.id === b.dataset.id));
    });
    draw();
  },

  /* ---------- Rakamlarla SpotPark ---------- */
  stats() {
    const s = Store.content().stats;
    const icons = ['parking-square', 'layout-grid', 'car', 'users', 'zap', 'briefcase'];
    $('#sayaclar').innerHTML = s.counters.map((c, i) => `
      <li class="counter-card reveal">${icon(icons[i % icons.length], 'c-primary ico-lg')}
        <p class="counter" data-value="${Number(c.value) || 0}" data-suffix="${esc(c.suffix || '')}">0</p>
        <p class="muted small">${esc(c.label)}</p></li>`).join('');
    // Görünür olunca 0'dan hedefe sayan sayaçlar
    const run = el => {
      const target = +el.dataset.value, suffix = el.dataset.suffix, start = performance.now();
      const tick = t => {
        const p = Math.min(1, (t - start) / 1200);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('tr-TR') + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); } }));
      $$('.counter').forEach(el => obs.observe(el));
    } else $$('.counter').forEach(run);

    if (typeof Chart === 'undefined') { $$('.chart-box').forEach(b => { b.textContent = 'Grafik kütüphanesi yüklenemedi.'; }); return; }
    Chart.defaults.font.family = 'Cairo, sans-serif';
    const common = { responsive: true, maintainAspectRatio: false };
    const palette = ['#D42C10', '#1B1B1B', '#FF836F', '#646464', '#0F766E', '#C4C4C4'];
    const bs = Store.ops().buildings;
    new Chart($('#g-yillik'), { type: 'line', options: { ...common, plugins: { legend: { display: false } } },
      data: { labels: s.yearly.map(y => y.year), datasets: [{ label: 'Araç (bin)', data: s.yearly.map(y => y.vehicles), borderColor: '#D42C10', backgroundColor: 'rgba(212,44,16,0.12)', fill: true, tension: 0.35, pointRadius: 5 }] } });
    new Chart($('#g-kapasite'), { type: 'bar', options: { ...common, scales: { x: { stacked: true }, y: { stacked: true } } },
      data: { labels: bs.map(b => b.name), datasets: [
        { label: 'Dolu', data: bs.map(b => b.occupiedSpots), backgroundColor: '#D42C10' },
        { label: 'Boş', data: bs.map(b => b.totalSpots - b.occupiedSpots), backgroundColor: '#C4C4C4' }] } });
    new Chart($('#g-aylik'), { type: 'bar', options: { ...common, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 100 } } },
      data: { labels: s.monthlyOccupancy.map(m => m.month), datasets: [{ label: 'Doluluk %', data: s.monthlyOccupancy.map(m => m.rate), backgroundColor: s.monthlyOccupancy.map(m => m.rate >= 75 ? '#D42C10' : '#FF836F'), borderRadius: 6 }] } });
    new Chart($('#g-hizmet'), { type: 'doughnut', options: { ...common, plugins: { legend: { position: 'bottom' } } },
      data: { labels: s.serviceShare.map(x => x.name), datasets: [{ data: s.serviceShare.map(x => x.value), backgroundColor: palette }] } });
    new Chart($('#g-memnuniyet'), { type: 'pie', options: { ...common, plugins: { legend: { position: 'bottom' } } },
      data: { labels: s.satisfaction.map(x => x.label), datasets: [{ data: s.satisfaction.map(x => x.value), backgroundColor: ['#15803D', '#86EFAC', '#FACC15', '#D42C10'] }] } });
  },

  /* ---------- İletişim ---------- */
  contact() {
    const p = Store.content().page;
    $('#crm-mail').textContent = p.crmEmail;
    $('#iletisim-harita').innerHTML = `<iframe title="SpotPark genel müdürlük konumu (Google Haritalar)" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(p.mapQuery)}&z=14&output=embed"></iframe>`;
    const form = $('#iletisim-formu');
    const rules = {
      name: v => v.trim().length >= 2 || 'Lütfen adınızı ve soyadınızı yazın.',
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Geçerli bir e-posta adresi yazın (ör. ad@alan.com).',
      subject: v => v.trim().length >= 3 || 'Başlık en az 3 karakter olmalıdır.',
      message: v => v.trim().length >= 10 || 'Mesajınız en az 10 karakter olmalıdır.',
    };
    const check = name => {
      const el = form.elements[name], res = rules[name](el.value), err = $('#' + name + '-hata');
      const ok = res === true;
      el.setAttribute('aria-invalid', !ok);
      if (ok) { el.removeAttribute('aria-describedby'); err.textContent = ''; }
      else { el.setAttribute('aria-describedby', name + '-hata'); err.textContent = res; }
      return ok;
    };
    Object.keys(rules).forEach(n => form.elements[n].addEventListener('blur', () => { if (form.elements[n].value) check(n); }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const results = Object.keys(rules).map(check);
      if (results.includes(false)) {
        toast('Lütfen işaretli alanları düzeltin.', 'error');
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      const d = Object.fromEntries(new FormData(form));
      // 1) Mesaj yönetim panelindeki "Gelen Mesajlar" kutusuna kaydedilir
      const c = Store.content();
      Store.update('messages', [{ id: uid(), name: d.name, email: d.email, type: d.type, subject: d.subject, message: d.message, date: new Date().toISOString(), read: false }, ...c.messages]);
      // 2) Sunucu kodu olmadığı için müşteri ilişkileri adresine hazır doldurulmuş e-posta açılır
      const body = `Gönderen: ${d.name} <${d.email}>\nTür: ${d.type}\n\n${d.message}`;
      window.location.href = `mailto:${p.crmEmail}?subject=${encodeURIComponent('[' + d.type + '] ' + d.subject)}&body=${encodeURIComponent(body)}`;
      toast('Mesajınız müşteri ilişkileri temsilcimize iletildi.');
      $('#form-basari').hidden = false;
      form.reset();
    });
  },

  /* ---------- Boş Yer Bul (yenilikçi ek özellik) ---------- */
  findSpot() {
    const c = Store.content(), ops = Store.ops();
    $('#anlik-doluluk').innerHTML = c.units.map(u => {
      const b = buildingOf(u);
      if (!b) return '';
      const r = occupancy(b);
      const st = r > 85 ? ['Dolmak üzere', 'badge-red'] : r > 60 ? ['Yoğun', 'badge-yellow'] : ['Müsait', 'badge-green'];
      return `<li class="panel reveal"><div class="space-between"><h3>${esc(u.name)}</h3><span class="badge ${st[1]}">${st[0]}</span></div>
        <p class="muted small">${icon('map-pin')} ${esc(u.district)}</p>
        <p class="big-num">${b.totalSpots - b.occupiedSpots}<span class="muted small"> boş / ${b.totalSpots}</span></p>
        <div class="bar"><div class="${barCls(r)}" style="width:${r}%"></div></div>
        <a class="link small" href="birim-detay.html?id=${encodeURIComponent(u.slug)}">Otopark detayı</a></li>`;
    }).join('');

    // Ücret hesaplayıcı: ilk 15 dakika ücretsiz, günlük üst sınır 250 ₺
    const sel = $('#hesap-otopark'), range = $('#hesap-sure');
    sel.innerHTML = c.units.map(u => `<option value="${esc(u.slug)}">${esc(u.name)} (${u.hourlyPrice} ₺/saat)</option>`).join('');
    const calc = () => {
      const u = c.units.find(x => x.slug === sel.value), h = Number(range.value);
      $('#hesap-sure-yazi').textContent = h.toLocaleString('tr-TR') + ' saat';
      const fee = u ? Math.min(250, Math.ceil(Math.max(0, h - 0.25) * u.hourlyPrice)) : 0;
      $('#hesap-sonuc').textContent = fee.toLocaleString('tr-TR') + ' ₺';
    };
    sel.addEventListener('change', calc); range.addEventListener('input', calc); calc();

    // Aracım nerede? Plaka ile yönetim panelindeki araç kayıtlarında arama
    $('#plaka-formu').addEventListener('submit', e => {
      e.preventDefault();
      const norm = s => s.replace(/\s/g, '').toLocaleUpperCase('tr');
      const plate = $('#plaka').value;
      const out = $('#plaka-sonuc');
      out.hidden = false;
      const car = ops.cars.find(x => !x.checkOutTime && norm(x.licensePlate) === norm(plate));
      if (!plate.trim()) { out.textContent = 'Lütfen bir plaka yazın.'; return; }
      if (!car) { out.textContent = 'Bu plakaya ait, şu anda otoparklarımızda bulunan bir araç kaydı bulunamadı.'; return; }
      const b = ops.buildings.find(x => x.id === car.buildingId);
      const since = new Date(car.checkInTime).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
      const spot = ops.spots.find(s => s.id === car.spotId);
      const bay = spot && ops.bays.find(x => x.id === spot.bayId);
      const floor = bay && ops.floors.find(x => x.id === bay.floorId);
      const where = spot ? `, ${floor ? floor.floorNumber + '. kat ' : ''}${bay ? bay.description + ' ' : ''}${spot.spotNumber} numaralı alanda` : '';
      out.textContent = `${car.licensePlate} plakalı aracınız ${b ? b.name : 'otoparkımızda'} içinde${where} park hâlinde. Giriş saati: ${since}.`;
    });
  },
};

/* ---------- Ortak kart ve slider ---------- */
function serviceCard(s) {
  return `<a class="card card-link reveal" href="urun-detay.html?id=${encodeURIComponent(s.slug)}">
    <div class="ratio-16-9 zoom"><img src="${esc(src(s.images[0]))}" alt=""></div>
    <div class="card-pad"><h3 class="h-card">${esc(s.name)}</h3><p class="muted">${esc(s.short)}</p>
    <div class="space-between mt"><span class="price">${esc(s.price)}</span><span class="small strong">İncele ${icon('arrow-right')}</span></div></div></a>`;
}

function initSlider(slides) {
  const root = $('#slider');
  if (!slides.length) { root.hidden = true; return; }
  const INTERVAL = 5000; // 5 saniyede bir otomatik geçiş
  root.querySelector('.slides').innerHTML = slides.map((s, i) => `
    <div class="slide" role="group" aria-roledescription="slayt" aria-label="${i + 1} / ${slides.length}">
      <img src="${esc(src(s.image))}" alt="">
      <div class="slide-shade"></div>
      <a class="slide-hit" href="urun-detay.html?id=${encodeURIComponent(s.serviceSlug)}" tabindex="-1" aria-hidden="true"></a>
      <div class="container slide-content"><div class="slide-text">
        <p class="eyebrow light">Ürünlerimiz</p>
        <h2>${esc(s.title)}</h2><p class="lead">${esc(s.subtitle)}</p>
        <a class="btn btn-primary btn-lg" href="urun-detay.html?id=${encodeURIComponent(s.serviceSlug)}">Detayları İncele ${icon('arrow-right')}</a>
      </div></div>
    </div>`).join('');
  const dots = root.querySelector('.dots');
  dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="${i + 1}. slayta git"></button>`).join('');
  const els = $$('.slide', root), dotEls = $$('button', dots);
  let index = 0, userPaused = false, hoverPaused = false, timer = null;
  const pauseBtn = $('#slider-pause');
  const go = i => {
    index = (i + slides.length) % slides.length;
    els.forEach((el, j) => {
      el.classList.toggle('active', j === index);
      el.setAttribute('aria-hidden', j !== index);
      el.querySelectorAll('a.btn').forEach(a => { a.tabIndex = j === index ? 0 : -1; });
    });
    dotEls.forEach((d, j) => d.setAttribute('aria-current', j === index));
  };
  const restart = () => {
    clearInterval(timer);
    if (!userPaused && !hoverPaused && slides.length > 1) timer = setInterval(() => go(index + 1), INTERVAL);
  };
  $('#slider-prev').addEventListener('click', () => { go(index - 1); restart(); });
  $('#slider-next').addEventListener('click', () => { go(index + 1); restart(); });
  pauseBtn.addEventListener('click', () => {
    userPaused = !userPaused;
    pauseBtn.innerHTML = icon(userPaused ? 'play' : 'pause');
    pauseBtn.setAttribute('aria-label', userPaused ? 'Oynat' : 'Duraklat');
    restart();
  });
  dotEls.forEach((d, i) => d.addEventListener('click', () => { go(i); restart(); }));
  // Fare slaytın üzerindeyken otomatik geçiş durur
  root.addEventListener('mouseenter', () => { hoverPaused = true; restart(); });
  root.addEventListener('mouseleave', () => { hoverPaused = false; restart(); });
  // Klavye odağı slaytın içindeyken de durur
  root.addEventListener('focusin', () => { hoverPaused = true; restart(); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) { hoverPaused = false; restart(); } });
  go(0); restart();
}

function notFound() {
  $('main').innerHTML = `<section class="container narrow center pad-xl">
    <p class="big-404">404</p><h1>Aradığınız sayfa bulunamadı</h1>
    <p class="muted">Sayfa taşınmış veya kaldırılmış olabilir.</p>
    <a class="btn btn-primary mt" href="index.html">Ana Sayfaya Dön</a></section>`;
}

document.addEventListener('DOMContentLoaded', () => {
  initPublicChrome();
  const page = document.body.dataset.page;
  if (Pages[page]) Pages[page]();
  initReveal();
});
