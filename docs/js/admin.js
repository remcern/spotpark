/* SpotPark yönetim paneli
 * Sunucu tarafı kod yoktur: tüm değişiklikler tarayıcının localStorage alanına yazılır ve
 * ziyaretçi sitesine sayfa yenilendiğinde yansır. Giriş, sunum amaçlı istemci taraflı bir demodur.
 */
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'spotpark2026';
let memFlag = false; // sessionStorage kapalıysa bellekte tutulur
const setAdmin = v => { memFlag = v; try { v ? sessionStorage.setItem('spotpark-admin', '1') : sessionStorage.removeItem('spotpark-admin'); } catch (e) { } };
const isAdmin = () => { try { return memFlag || sessionStorage.getItem('spotpark-admin') === '1'; } catch (e) { return memFlag; } };

const STATUS = { available: ['Boş', 'badge-green'], occupied: ['Dolu', 'badge-red'], reserved: ['Rezerve', 'badge-yellow'], maintenance: ['Bakımda', 'badge-blue'] };
const TYPES = { standard: 'Standart', compact: 'Kompakt', oversized: 'Büyük araç' };
const FEATURES = { ev_charging: 'EV şarj', handicap: 'Engelli', premium: 'Premium' };
const MAX_INLINE = 1.5 * 1024 * 1024; // 1,5 MB üzeri ekler yalnızca adıyla kaydedilir

const readAsDataUrl = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(f); });
const fileType = f => f.type === 'application/pdf' ? 'pdf'
  : (/word|officedocument\.wordprocessingml|msword/.test(f.type) || /\.(docx?|rtf)$/i.test(f.name)) ? 'word'
  : f.type.startsWith('image/') ? 'image' : 'other';
const toAttachment = async f => ({ name: f.name, type: fileType(f), size: f.size, dataUrl: f.size <= MAX_INLINE ? await readAsDataUrl(f) : undefined });
const slugify = s => s.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const field = (label, id, inner, hint = '') => `<div><label class="lbl" for="${id}">${label}</label>${inner}${hint ? `<p class="muted small">${hint}</p>` : ''}</div>`;
const val = id => $('#' + id).value;
const header = (title, desc, action = '') => `<div class="admin-head"><div><h1>${title}</h1><p class="muted">${desc}</p></div>${action}</div>`;
const saved = ok => ok === false ? toast('Tarayıcı depolama alanı dolu: büyük dosyaları kaldırın.', 'error') : null;

/* ---------- Seçili otopark (işletim ekranları için) ---------- */
const ops = () => Store.ops();
function selectedBuilding() {
  const o = ops();
  let id = null;
  try { id = sessionStorage.getItem('spotpark-building'); } catch (e) { }
  return o.buildings.find(b => b.id === id) || o.buildings[0] || null;
}
function buildingSpots(bid) {
  const o = ops();
  const fl = o.floors.filter(f => f.buildingId === bid).map(f => f.id);
  const bays = o.bays.filter(b => fl.includes(b.floorId)).map(b => b.id);
  return o.spots.filter(s => bays.includes(s.bayId));
}
function spotLabel(spotId) {
  const o = ops(), s = o.spots.find(x => x.id === spotId);
  if (!s) return '-';
  const bay = o.bays.find(b => b.id === s.bayId), fl = bay && o.floors.find(f => f.id === bay.floorId);
  return `${fl ? fl.floorNumber + '. kat' : ''} ${bay ? bay.description || bay.bayNumber + '. bölüm' : ''} · Alan ${s.spotNumber}`;
}
const feeFor = (b, ms) => { // ilk 15 dk ücretsiz, günlük üst sınır 250 ₺
  const unit = Store.content().units.find(u => u.buildingId === b.id);
  const rate = unit ? unit.hourlyPrice : 40, h = ms / 3600000;
  return Math.min(250 * Math.max(1, Math.ceil(h / 24)), Math.ceil(Math.max(0, h - 0.25) * rate));
};

/* ================================================================== EKRANLAR */
const Screens = {
  /* ---------- 1. Gösterge Paneli ---------- */
  dashboard(main) {
    const b = selectedBuilding(), o = ops();
    if (!b) { main.innerHTML = header('Gösterge Paneli', 'Önce bir otopark ekleyin.'); return; }
    const sp = buildingSpots(b.id);
    const cnt = k => sp.filter(s => s.status === k).length;
    const today = new Date().toDateString();
    const todays = o.records.filter(r => r.buildingId === b.id && new Date(r.checkInTime).toDateString() === today).length;
    const rate = b.totalSpots ? Math.round(b.occupiedSpots / b.totalSpots * 100) : 0;
    const recent = o.records.filter(r => r.buildingId === b.id).sort((x, y) => (y.checkOutTime || y.checkInTime).localeCompare(x.checkOutTime || x.checkInTime)).slice(0, 8);
    main.innerHTML = header('Gösterge Paneli', b.name + ' için anlık durum') + `
      <div class="stat-grid">
        ${stat('Toplam Park Alanı', b.totalSpots, 'parking-square')}
        ${stat('Boş Alan', b.totalSpots - b.occupiedSpots, 'check-circle-2', 'c-green')}
        ${stat('Dolu Alan', b.occupiedSpots, 'car', 'c-red', `Güncel doluluk oranı %${rate}`)}
        ${stat('Bugün Giriş Yapan Araç', todays, 'log-in')}
      </div>
      <div class="admin-grid-2 mt-lg">
        <section class="card card-pad"><h2 class="h-sm-admin">Hızlı İşlemler</h2>
          <div class="quick">
            <a class="quick-btn" href="arac-islemleri.html">${icon('log-in')}Araç Girişi</a>
            <a class="quick-btn" href="arac-islemleri.html#cikis">${icon('log-out')}Araç Çıkışı</a>
            <a class="quick-btn" href="arac-islemleri.html#ara">${icon('search')}Araç Ara</a>
            <a class="quick-btn" href="duyurular.html">${icon('megaphone')}Duyuru Ekle</a>
          </div>
          <h2 class="h-sm-admin mt-lg">Alan Durumları (kat yerleşimi)</h2>
          <ul class="legend">${Object.entries(STATUS).map(([k, v]) => `<li><span class="badge ${v[1]}">${v[0]}</span> ${cnt(k)}</li>`).join('')}</ul>
        </section>
        <section class="card card-pad"><h2 class="h-sm-admin">Son Hareketler</h2>
          <ul class="activity">${recent.map(r => `<li>${icon(r.checkOutTime ? 'log-out' : 'log-in', r.checkOutTime ? 'c-red' : 'c-green')}
            <div><strong>${esc(r.licensePlate)}</strong> ${r.checkOutTime ? 'çıkış yaptı' : 'giriş yaptı'}<br><span class="muted small">${formatDateTime(r.checkOutTime || r.checkInTime)}${r.fee ? ' · ' + r.fee + ' ₺' : ''}</span></div></li>`).join('') || '<li class="muted">Hareket yok.</li>'}</ul>
        </section>
      </div>`;
  },

  /* ---------- 2. Slider ---------- */
  slider(main) {
    const c = Store.content();
    const draw = () => {
      main.innerHTML = header('Slider Yönetimi', 'Ana sayfadaki otomatik geçişli slaytları düzenleyin (en az 3 aktif slayt).', `<button class="btn btn-primary" id="yeni">${icon('plus')} Yeni Slayt</button>`) +
        `<ul class="stack">${c.slides.map((s, i) => `<li class="card list-row">
          <img src="${esc(src(s.image))}" alt="">
          <div class="grow"><p class="strong">${esc(s.title)}</p><p class="muted small">${esc(s.subtitle)}</p>
          <p class="small muted">Bağlantı: ${esc((c.services.find(x => x.slug === s.serviceSlug) || {}).name || s.serviceSlug)} · <span class="badge ${s.active ? 'badge-green' : 'badge-yellow'}">${s.active ? 'Aktif' : 'Pasif'}</span></p></div>
          <div class="row-actions">
            <button class="icon-btn" data-a="up" data-i="${i}" aria-label="Yukarı taşı">${icon('arrow-up')}</button>
            <button class="icon-btn" data-a="down" data-i="${i}" aria-label="Aşağı taşı">${icon('arrow-down')}</button>
            <button class="icon-btn" data-a="edit" data-i="${i}" aria-label="Düzenle">${icon('pencil')}</button>
            <button class="icon-btn danger" data-a="del" data-i="${i}" aria-label="Sil">${icon('trash-2')}</button></div></li>`).join('')}</ul>`;
      $('#yeni').onclick = () => edit({ id: uid(), title: '', subtitle: '', image: 'img/galeri-1.svg', serviceSlug: c.services[0] ? c.services[0].slug : '', active: true });
    };
    const persist = () => { saved(Store.update('slides', c.slides)); draw(); };
    const edit = s => {
      let image = s.image;
      const m = openModal({ title: 'Slayt', size: 'modal-lg', body: `
        ${field('Başlık *', 'st', `<input class="input" id="st" value="${esc(s.title)}">`)}
        ${field('Alt metin', 'ss', `<input class="input" id="ss" value="${esc(s.subtitle)}">`)}
        ${field('Tıklanınca açılacak hizmet', 'sl', `<select class="select" id="sl">${c.services.map(x => `<option value="${esc(x.slug)}"${x.slug === s.serviceSlug ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>`)}
        ${field('Görsel', 'si', '<input type="file" id="si" accept="image/*">', 'JPG, PNG, SVG veya WEBP')}
        <img id="sprev" class="modal-img" src="${esc(src(image))}" alt="">
        <label class="check"><input type="checkbox" id="sa"${s.active ? ' checked' : ''}> Aktif</label>`,
        footer: `<button class="btn btn-light" data-close>Vazgeç</button><button class="btn btn-primary" id="kaydet">Kaydet</button>` });
      $('#si', m).onchange = async e => { const f = e.target.files[0]; if (f) { image = await readAsDataUrl(f); $('#sprev').src = image; } };
      $('#kaydet', m).onclick = () => {
        if (!val('st').trim()) { toast('Başlık zorunludur.', 'error'); return; }
        const n = { ...s, title: val('st').trim(), subtitle: val('ss').trim(), serviceSlug: val('sl'), image, active: $('#sa').checked };
        const i = c.slides.findIndex(x => x.id === s.id);
        if (i >= 0) c.slides[i] = n; else c.slides.push(n);
        if (c.slides.filter(x => x.active).length < 3) toast('Uyarı: ana sayfada en az 3 aktif slayt olmalıdır.', 'info');
        closeModal(); persist(); toast('Slayt kaydedildi.');
      };
    };
    main.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const i = +b.dataset.i, a = b.dataset.a;
      if (a === 'edit') return edit(c.slides[i]);
      if (a === 'up' && i > 0) [c.slides[i - 1], c.slides[i]] = [c.slides[i], c.slides[i - 1]];
      if (a === 'down' && i < c.slides.length - 1) [c.slides[i + 1], c.slides[i]] = [c.slides[i], c.slides[i + 1]];
      if (a === 'del') {
        if (c.slides[i].active && c.slides.filter(x => x.active).length <= 3) { toast('Ana sayfada en az 3 aktif slayt bulunmalıdır.', 'error'); return; }
        c.slides.splice(i, 1); toast('Slayt silindi.', 'info');
      }
      persist();
    });
    draw();
  },

  /* ---------- 3. Duyurular ---------- */
  announcements(main) {
    const c = Store.content();
    const draw = () => {
      const list = [...c.announcements].sort(sortByDateDesc);
      main.innerHTML = header('Duyuru Yönetimi', 'Duyuru, fırsat ve kampanyaları ekleyin; PDF, Word ve resim dosyaları iliştirin.', `<button class="btn btn-primary" id="yeni">${icon('plus')} Yeni Duyuru</button>`) +
        `<div class="card table-wrap"><table class="table"><thead><tr><th>Tarih</th><th>Başlık</th><th>Kategori</th><th>Ek</th><th class="right">İşlem</th></tr></thead><tbody>
        ${list.map(a => `<tr><td class="nowrap">${formatDate(a.date)}</td><td class="strong">${esc(a.title)}</td>
          <td><span class="badge ${CATEGORY_CLS[a.category]}">${esc(a.category)}</span></td>
          <td>${a.attachments.length ? icon('paperclip') + ' ' + a.attachments.length : ''}</td>
          <td class="right nowrap"><button class="icon-btn" data-a="edit" data-id="${a.id}" aria-label="Düzenle">${icon('pencil')}</button>
          <button class="icon-btn danger" data-a="del" data-id="${a.id}" aria-label="Sil">${icon('trash-2')}</button></td></tr>`).join('')}
        </tbody></table></div>`;
      $('#yeni').onclick = () => edit({ id: uid(), title: '', category: 'Duyuru', date: new Date().toISOString().slice(0, 10), summary: '', content: '', attachments: [] }, true);
    };
    const edit = (a, isNew) => {
      let image = a.image, atts = [...a.attachments];
      const m = openModal({ title: isNew ? 'Yeni Duyuru' : 'Duyuruyu Düzenle', size: 'modal-xl', body: `
        ${field('Başlık *', 'at', `<input class="input" id="at" value="${esc(a.title)}">`)}
        <div class="form-grid">
          ${field('Kategori', 'ac', `<select class="select" id="ac">${['Duyuru', 'Kampanya', 'Fırsat'].map(k => `<option${k === a.category ? ' selected' : ''}>${k}</option>`).join('')}</select>`)}
          ${field('Yayın tarihi', 'ad', `<input class="input" type="date" id="ad" value="${esc(a.date)}">`)}
        </div>
        ${field('Kısa özet', 'as', `<input class="input" id="as" value="${esc(a.summary)}">`)}
        ${field('İçerik *', 'ai', `<textarea class="input" id="ai" rows="5">${esc(a.content)}</textarea>`)}
        ${field('Kapak resmi', 'ar', '<input type="file" id="ar" accept="image/*">')}
        ${field('Ek dosyalar (PDF, Word, resim)', 'af', '<input type="file" id="af" multiple accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/*">', "1,5 MB'a kadar dosyalar tarayıcıda saklanır ve sitede indirilebilir; daha büyük dosyalar yalnızca adıyla listelenir.")}
        <ul class="att-list" id="atts"></ul>`,
        footer: `<button class="btn btn-light" data-close>Vazgeç</button><button class="btn btn-primary" id="kaydet">Yayınla</button>` });
      const drawAtts = () => { $('#atts').innerHTML = atts.map((x, i) => `<li><span class="att-name">${attachmentIcon(x.type)}${esc(x.name)}${x.size ? ` (${Math.round(x.size / 1024)} KB)` : ''}</span><button class="icon-btn" data-rm="${i}" aria-label="Eki kaldır">${icon('x')}</button></li>`).join(''); };
      drawAtts();
      $('#atts', m).onclick = e => { const b = e.target.closest('[data-rm]'); if (b) { atts.splice(+b.dataset.rm, 1); drawAtts(); } };
      $('#ar', m).onchange = async e => { const f = e.target.files[0]; if (f) image = await readAsDataUrl(f); };
      $('#af', m).onchange = async e => { const files = Array.from(e.target.files); atts = atts.concat(await Promise.all(files.map(toAttachment))); e.target.value = ''; drawAtts(); };
      $('#kaydet', m).onclick = () => {
        if (!val('at').trim() || !val('ai').trim()) { toast('Başlık ve içerik zorunludur.', 'error'); return; }
        const n = { ...a, title: val('at').trim(), category: val('ac'), date: val('ad') || new Date().toISOString().slice(0, 10), summary: val('as').trim(), content: val('ai').trim(), image, attachments: atts };
        const i = c.announcements.findIndex(x => x.id === a.id);
        if (i >= 0) c.announcements[i] = n; else c.announcements.unshift(n);
        saved(Store.update('announcements', c.announcements));
        closeModal(); draw(); toast('Duyuru yayınlandı.');
      };
    };
    main.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const a = c.announcements.find(x => x.id === b.dataset.id);
      if (b.dataset.a === 'edit') edit(a);
      else { c.announcements = c.announcements.filter(x => x.id !== a.id); Store.update('announcements', c.announcements); draw(); toast('Duyuru silindi.', 'info'); }
    });
    draw();
  },

  /* ---------- 4. Ürünler (Hizmetler) ---------- */
  services(main) {
    const c = Store.content();
    const draw = () => {
      main.innerHTML = header('Ürün (Hizmet) Yönetimi', 'Ürünlerimiz menüsündeki hizmet detay sayfalarındaki açıklama, ücret, özellik ve görselleri yönetin.', `<button class="btn btn-primary" id="yeni">${icon('plus')} Yeni Hizmet</button>`) +
        `<div class="admin-cards">${c.services.map((s, i) => `<article class="card"><img class="ratio-16-9-img" src="${esc(src(s.images[0]))}" alt="">
          <div class="card-pad"><h2 class="h-sm-admin">${esc(s.name)}</h2><p class="muted small">${esc(s.short)}</p><p class="price">${esc(s.price)}</p>
          <div class="row-gap mt"><button class="btn btn-light btn-sm" data-a="edit" data-i="${i}">${icon('pencil')} Düzenle</button>
          <button class="btn btn-danger btn-sm" data-a="del" data-i="${i}">${icon('trash-2')} Sil</button></div></div></article>`).join('')}</div>`;
      $('#yeni').onclick = () => edit({ slug: '', name: '', short: '', description: '', price: '', priceNote: '', features: [], images: ['img/galeri-1.svg'] }, -1);
    };
    const edit = (s, idx) => {
      let images = [...s.images];
      const m = openModal({ title: 'Hizmet', size: 'modal-xl', body: `
        ${field('Hizmet adı *', 'sn', `<input class="input" id="sn" value="${esc(s.name)}">`)}
        ${field('Kısa açıklama', 'ssh', `<input class="input" id="ssh" value="${esc(s.short)}">`)}
        ${field('Detaylı açıklama', 'sd', `<textarea class="input" id="sd" rows="4">${esc(s.description)}</textarea>`)}
        <div class="form-grid">${field('Ücret *', 'sp', `<input class="input" id="sp" value="${esc(s.price)}">`)}${field('Ücret notu', 'spn', `<input class="input" id="spn" value="${esc(s.priceNote)}">`)}</div>
        ${field('Özellikler (her satıra bir özellik)', 'sf', `<textarea class="input" id="sf" rows="4">${esc(s.features.join('\n'))}</textarea>`)}
        ${field('Görseller', 'sim', '<input type="file" id="sim" accept="image/*" multiple>', 'İlk görsel kapak olarak kullanılır. Kaldırmak için görsele tıklayın.')}
        <div class="thumbs" id="thumbs"></div>`,
        footer: `<button class="btn btn-light" data-close>Vazgeç</button><button class="btn btn-primary" id="kaydet">Kaydet</button>` });
      const drawT = () => { $('#thumbs').innerHTML = images.map((im, i) => `<button type="button" data-rm="${i}" title="Kaldır"><img src="${esc(src(im))}" alt="${i + 1}. görsel"></button>`).join(''); };
      drawT();
      $('#thumbs', m).onclick = e => { const b = e.target.closest('[data-rm]'); if (b && images.length > 1) { images.splice(+b.dataset.rm, 1); drawT(); } };
      $('#sim', m).onchange = async e => { images = images.concat(await Promise.all(Array.from(e.target.files).map(readAsDataUrl))); drawT(); };
      $('#kaydet', m).onclick = () => {
        if (!val('sn').trim() || !val('sp').trim()) { toast('Hizmet adı ve ücret zorunludur.', 'error'); return; }
        const n = { ...s, name: val('sn').trim(), short: val('ssh').trim(), description: val('sd').trim(), price: val('sp').trim(), priceNote: val('spn').trim(), features: val('sf').split('\n').map(x => x.trim()).filter(Boolean), images };
        if (idx < 0) { let slug = slugify(n.name) || uid(); while (c.services.some(x => x.slug === slug)) slug += '-2'; n.slug = slug; c.services.push(n); } else c.services[idx] = n;
        saved(Store.update('services', c.services)); closeModal(); draw(); toast('Hizmet kaydedildi.');
      };
    };
    main.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const i = +b.dataset.i;
      if (b.dataset.a === 'edit') edit(c.services[i], i);
      else { c.services.splice(i, 1); Store.update('services', c.services); draw(); toast('Hizmet silindi.', 'info'); }
    });
    draw();
  },

  /* ---------- 5. Birimler ---------- */
  units(main) {
    const c = Store.content(), bs = ops().buildings;
    const draw = () => {
      main.innerHTML = header('Birim Yönetimi', 'Birimlerimiz menüsündeki otopark sayfalarının adres, saat, ücret, açıklama, olanak ve görsellerini yönetin.', `<button class="btn btn-primary" id="yeni">${icon('plus')} Yeni Birim</button>`) +
        `<div class="admin-cards">${c.units.map((u, i) => `<article class="card"><img class="ratio-16-9-img" src="${esc(src(u.image))}" alt="">
          <div class="card-pad"><h2 class="h-sm-admin">${esc(u.name)}</h2><p class="muted small">${esc(u.address)}</p><p class="small">${esc(u.hours)} · <strong class="c-primary">${u.hourlyPrice} ₺/saat</strong></p>
          <div class="row-gap mt"><button class="btn btn-light btn-sm" data-a="edit" data-i="${i}">${icon('pencil')} Düzenle</button>
          <button class="btn btn-danger btn-sm" data-a="del" data-i="${i}">${icon('trash-2')} Sil</button></div></div></article>`).join('')}</div>`;
      $('#yeni').onclick = () => edit({ slug: '', buildingId: bs[0] ? bs[0].id : '', name: '', district: '', address: '', hours: '7/24', hourlyPrice: 30, description: '', features: [], image: 'img/galeri-1.svg' }, -1);
    };
    const edit = (u, idx) => {
      let image = u.image;
      const m = openModal({ title: 'Birim', size: 'modal-xl', body: `
        ${field('Birim adı *', 'un', `<input class="input" id="un" value="${esc(u.name)}">`)}
        <div class="form-grid">${field('İlçe', 'ud', `<input class="input" id="ud" value="${esc(u.district)}">`)}
          ${field('Doluluk verisinin geldiği otopark kaydı', 'ub', `<select class="select" id="ub">${bs.map(b => `<option value="${b.id}"${b.id === u.buildingId ? ' selected' : ''}>${esc(b.name)}</option>`).join('')}</select>`)}</div>
        ${field('Açık adres *', 'ua', `<input class="input" id="ua" value="${esc(u.address)}">`, 'Harita bu adrese göre gösterilir.')}
        <div class="form-grid">${field('Çalışma saatleri', 'uh', `<input class="input" id="uh" value="${esc(u.hours)}">`)}${field('Saatlik ücret (₺)', 'up', `<input class="input" type="number" min="0" id="up" value="${u.hourlyPrice}">`)}</div>
        ${field('Açıklama', 'ude', `<textarea class="input" id="ude" rows="3">${esc(u.description)}</textarea>`)}
        ${field('Olanaklar (her satıra bir madde)', 'uf', `<textarea class="input" id="uf" rows="4">${esc(u.features.join('\n'))}</textarea>`)}
        ${field('Görsel', 'ui', '<input type="file" id="ui" accept="image/*">')}
        <img id="uprev" class="modal-img" src="${esc(src(image))}" alt="">`,
        footer: `<button class="btn btn-light" data-close>Vazgeç</button><button class="btn btn-primary" id="kaydet">Kaydet</button>` });
      $('#ui', m).onchange = async e => { const f = e.target.files[0]; if (f) { image = await readAsDataUrl(f); $('#uprev').src = image; } };
      $('#kaydet', m).onclick = () => {
        if (!val('un').trim() || !val('ua').trim()) { toast('Birim adı ve adres zorunludur.', 'error'); return; }
        const n = { ...u, name: val('un').trim(), district: val('ud').trim(), buildingId: val('ub'), address: val('ua').trim(), hours: val('uh').trim(), hourlyPrice: Number(val('up')) || 0, description: val('ude').trim(), features: val('uf').split('\n').map(x => x.trim()).filter(Boolean), image };
        if (idx < 0) { let slug = slugify(n.name) || uid(); while (c.units.some(x => x.slug === slug)) slug += '-2'; n.slug = slug; c.units.push(n); } else c.units[idx] = n;
        saved(Store.update('units', c.units)); closeModal(); draw(); toast('Birim kaydedildi.');
      };
    };
    main.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const i = +b.dataset.i;
      if (b.dataset.a === 'edit') edit(c.units[i], i);
      else { c.units.splice(i, 1); Store.update('units', c.units); draw(); toast('Birim silindi.', 'info'); }
    });
    draw();
  },

  /* ---------- 6. Sayfa İçerikleri ---------- */
  pages(main) {
    const c = Store.content(), p = c.page;
    const tabs = ['Hakkımızda', 'Misyon-Vizyon', 'İletişim ve Footer'];
    const inp = (k, label, hint) => field(label, 'p-' + k, `<input class="input" id="p-${k}" value="${esc(p[k])}">`, hint);
    const ta = (k, label, rows = 4, v = p[k]) => field(label, 'p-' + k, `<textarea class="input" id="p-${k}" rows="${rows}">${esc(v)}</textarea>`);
    main.innerHTML = header('Sayfa İçerikleri', 'Kurumsal sayfaların metinlerini ve iletişim bilgilerini düzenleyin.', `<button class="btn btn-primary" id="kaydet">Kaydet</button>`) + `
      <div class="tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i === 0}">${t}</button>`).join('')}</div>
      <div class="card card-pad form-stack max-3xl">
        <div role="tabpanel" id="panel-0" aria-labelledby="tab-0">${inp('aboutTitle', 'Başlık')}${ta('about', 'Metin', 8)}${ta('aboutHighlights', 'Öne çıkanlar (her satıra bir madde)', 4, p.aboutHighlights.join('\n'))}</div>
        <div role="tabpanel" id="panel-1" aria-labelledby="tab-1" hidden>${ta('mission', 'Misyon')}${ta('vision', 'Vizyon')}${field('Değerler (virgülle ayırın)', 'p-values', `<input class="input" id="p-values" value="${esc(p.values.join(', '))}">`)}</div>
        <div role="tabpanel" id="panel-2" aria-labelledby="tab-2" hidden>${inp('companyName', 'Firma adı')}${ta('shortIntro', 'Kısa tanıtım (footer)', 2)}${inp('address', 'Açık adres')}
          <div class="form-grid">${inp('phone', 'Telefon')}${inp('email', 'Genel e-posta')}</div>
          ${inp('crmEmail', 'Müşteri ilişkileri e-postası', 'Şikayet ve öneri formu bu adrese iletilir.')}${inp('mapQuery', 'Harita konumu (Google Haritalar arama metni)')}
          <div class="form-grid">${['instagram', 'x', 'linkedin', 'youtube'].map(k => field(k, 'so-' + k, `<input class="input" id="so-${k}" value="${esc(p.social[k])}">`)).join('')}</div>
          ${inp('designer', 'Tasarımcı bilgisi (footer)')}</div>
      </div>
      <div class="card card-pad mt-lg max-3xl"><h2 class="h-sm-admin">Demo verilerini sıfırla</h2><p class="muted small">Tüm içerik ve otopark kayıtlarını ilk hâline döndürür.</p>
        <button class="btn btn-danger mt" id="sifirla">${icon('refresh-cw')} Varsayılanlara Dön</button></div>`;
    $$('[role="tab"]').forEach((t, i) => t.onclick = () => {
      $$('[role="tab"]').forEach((x, j) => x.setAttribute('aria-selected', i === j));
      $$('[role="tabpanel"]').forEach((x, j) => { x.hidden = i !== j; });
    });
    $('#kaydet').onclick = () => {
      ['aboutTitle', 'about', 'mission', 'vision', 'companyName', 'shortIntro', 'address', 'phone', 'email', 'crmEmail', 'mapQuery', 'designer'].forEach(k => { p[k] = val('p-' + k).trim(); });
      p.aboutHighlights = val('p-aboutHighlights').split('\n').map(x => x.trim()).filter(Boolean);
      p.values = val('p-values').split(',').map(x => x.trim()).filter(Boolean);
      ['instagram', 'x', 'linkedin', 'youtube'].forEach(k => { p.social[k] = val('so-' + k).trim(); });
      saved(Store.update('page', p)); toast('Sayfa içerikleri kaydedildi.');
    };
    $('#sifirla').onclick = () => { Store.resetAll(); toast('Demo verileri sıfırlandı.', 'info'); setTimeout(() => location.reload(), 600); };
  },

  /* ---------- 7. İstatistikler ---------- */
  stats(main) {
    const c = Store.content(), s = c.stats;
    const num = (path, v, extra = '') => `<input class="input" type="number" data-path="${path}" value="${v}" ${extra}>`;
    main.innerHTML = header('İstatistikler', '“Rakamlarla SpotPark” sayfasındaki sayaç ve grafik verilerini güncelleyin.', `<button class="btn btn-primary" id="kaydet">Kaydet</button>`) + `
      <div class="admin-grid-2">
        <section class="card card-pad"><h2 class="h-sm-admin">Sayaçlar</h2>
          <div class="counter-edit head"><span>Etiket</span><span>Değer</span><span>Ek</span></div>
          ${s.counters.map((x, i) => `<div class="counter-edit"><input class="input" aria-label="${i + 1}. sayaç etiketi" data-path="counters.${i}.label" value="${esc(x.label)}">${num(`counters.${i}.value`, x.value, `aria-label="${esc(x.label)} değeri"`)}<input class="input" aria-label="${esc(x.label)} eki" data-path="counters.${i}.suffix" value="${esc(x.suffix || '')}"></div>`).join('')}</section>
        <section class="card card-pad"><h2 class="h-sm-admin">Yıllara Göre Araç Girişi (bin)</h2><div class="num-grid">
          ${s.yearly.map((y, i) => `<label class="small">${y.year}${num(`yearly.${i}.vehicles`, y.vehicles)}</label>`).join('')}</div></section>
        <section class="card card-pad"><h2 class="h-sm-admin">Aylık Doluluk (%)</h2><div class="num-grid four">
          ${s.monthlyOccupancy.map((m, i) => `<label class="small">${m.month}${num(`monthlyOccupancy.${i}.rate`, m.rate, 'min="0" max="100"')}</label>`).join('')}</div></section>
        <section class="card card-pad"><h2 class="h-sm-admin">Hizmet Dağılımı ve Memnuniyet (%)</h2><div class="num-grid two">
          ${s.serviceShare.map((m, i) => `<label class="small">${esc(m.name)}${num(`serviceShare.${i}.value`, m.value)}</label>`).join('')}
          ${s.satisfaction.map((m, i) => `<label class="small">${esc(m.label)}${num(`satisfaction.${i}.value`, m.value)}</label>`).join('')}</div></section>
      </div>`;
    $('#kaydet').onclick = () => {
      $$('[data-path]', main).forEach(el => {
        const [k, i, f] = el.dataset.path.split('.');
        s[k][+i][f] = el.type === 'number' ? (Number(el.value) || 0) : el.value;
      });
      saved(Store.update('stats', s)); toast('İstatistikler güncellendi.');
    };
  },

  /* ---------- 8. Gelen Mesajlar ---------- */
  messages(main) {
    const c = Store.content();
    const draw = () => {
      const msgs = c.messages;
      main.innerHTML = header('Gelen Mesajlar', `İletişim formundan gelen şikayet ve öneriler (${msgs.filter(m => !m.read).length} okunmamış).`) +
        `<div class="card table-wrap"><table class="table"><thead><tr><th><span class="sr-only">Durum</span></th><th>Tarih</th><th>Gönderen</th><th>Tür</th><th>Başlık</th><th><span class="sr-only">İşlem</span></th></tr></thead><tbody>
        ${msgs.map(m => `<tr class="clickable${m.read ? '' : ' unread'}" data-id="${m.id}" tabindex="0">
          <td>${m.read ? icon('mail-open', 'muted') : icon('mail', 'c-primary')}</td><td class="nowrap">${formatDateTime(m.date)}</td><td>${esc(m.name)}</td>
          <td><span class="badge ${m.type === 'Şikayet' ? 'badge-red' : m.type === 'Öneri' ? 'badge-green' : 'badge-blue'}">${esc(m.type)}</span></td><td>${esc(m.subject)}</td>
          <td><button class="icon-btn danger" data-del="${m.id}" aria-label="Sil">${icon('trash-2')}</button></td></tr>`).join('') || '<tr><td colspan="6" class="center muted">Mesaj yok.</td></tr>'}
        </tbody></table></div>`;
    };
    const open = id => {
      const m = c.messages.find(x => x.id === id);
      m.read = true; Store.update('messages', c.messages); draw();
      openModal({ title: m.subject, size: 'modal-lg', body: `<p><strong>Gönderen:</strong> ${esc(m.name)} &lt;${esc(m.email)}&gt;</p><p><strong>Tür:</strong> ${esc(m.type)}</p>
        <p class="pre msg-box">${esc(m.message)}</p><a class="link" href="mailto:${esc(m.email)}?subject=${encodeURIComponent('Re: ' + m.subject)}">${icon('send')} Yanıtla</a>` });
    };
    main.addEventListener('click', e => {
      const d = e.target.closest('[data-del]');
      if (d) { c.messages = c.messages.filter(x => x.id !== d.dataset.del); Store.update('messages', c.messages); draw(); toast('Mesaj silindi.', 'info'); return; }
      const r = e.target.closest('tr[data-id]'); if (r) open(r.dataset.id);
    });
    main.addEventListener('keydown', e => { const r = e.target.closest('tr[data-id]'); if (r && e.key === 'Enter') open(r.dataset.id); });
    draw();
  },

  /* ---------- 9. Otoparklar ---------- */
  buildings(main) {
    const o = ops();
    const draw = () => {
      main.innerHTML = header('Otoparklar', 'Otopark kayıtlarını, kapasite ve doluluk bilgilerini yönetin.', `<button class="btn btn-primary" id="yeni">${icon('plus')} Yeni Otopark</button>`) +
        `<div class="admin-cards">${o.buildings.map((b, i) => {
          const r = b.totalSpots ? Math.round(b.occupiedSpots / b.totalSpots * 100) : 0;
          return `<article class="card card-pad"><div class="space-between"><h2 class="h-sm-admin">${icon('building', 'c-primary')} ${esc(b.name)}</h2>${b.id === (selectedBuilding() || {}).id ? '<span class="badge badge-orange">Seçili</span>' : ''}</div>
          <p class="muted small mt">${esc(b.address)}</p><p class="small">${esc(b.description || '')}</p>
          <ul class="mini-stats"><li><strong>${b.floorCount}</strong><span>Kat</span></li><li><strong>${b.totalSpots}</strong><span>Alan</span></li><li><strong>${b.totalSpots - b.occupiedSpots}</strong><span>Boş</span></li></ul>
          <div class="bar"><div class="${r > 85 ? 'bar-red' : r > 60 ? 'bar-yellow' : 'bar-green'}" style="width:${r}%"></div></div>
          <div class="row-gap mt"><button class="btn btn-light btn-sm" data-a="sec" data-i="${i}">Seç</button><button class="btn btn-light btn-sm" data-a="edit" data-i="${i}">${icon('pencil')} Düzenle</button><button class="btn btn-danger btn-sm" data-a="del" data-i="${i}">${icon('trash-2')} Sil</button></div></article>`;
        }).join('')}</div>`;
      $('#yeni').onclick = () => edit({ id: String(Date.now()), name: '', address: '', description: '', floorCount: 1, totalSpots: 0, occupiedSpots: 0 }, -1);
    };
    const edit = (b, idx) => {
      const m = openModal({ title: idx < 0 ? 'Yeni Otopark' : 'Otoparkı Düzenle', size: 'modal-lg', body: `
        ${field('Otopark adı *', 'bn', `<input class="input" id="bn" value="${esc(b.name)}">`)}
        ${field('Adres *', 'ba', `<input class="input" id="ba" value="${esc(b.address)}">`)}
        ${field('Açıklama', 'bd', `<input class="input" id="bd" value="${esc(b.description || '')}">`)}
        <div class="form-grid">${field('Kat sayısı', 'bf', `<input class="input" type="number" min="0" id="bf" value="${b.floorCount}">`)}
        ${field('Toplam alan', 'bt', `<input class="input" type="number" min="0" id="bt" value="${b.totalSpots}">`)}
        ${field('Dolu alan', 'bo', `<input class="input" type="number" min="0" id="bo" value="${b.occupiedSpots}">`)}</div>`,
        footer: `<button class="btn btn-light" data-close>Vazgeç</button><button class="btn btn-primary" id="kaydet">Kaydet</button>` });
      $('#kaydet', m).onclick = () => {
        const t = Number(val('bt')) || 0, oc = Number(val('bo')) || 0;
        if (!val('bn').trim() || !val('ba').trim()) { toast('Ad ve adres zorunludur.', 'error'); return; }
        if (oc > t) { toast('Dolu alan toplam alandan büyük olamaz.', 'error'); return; }
        const n = { ...b, name: val('bn').trim(), address: val('ba').trim(), description: val('bd').trim(), floorCount: Number(val('bf')) || 0, totalSpots: t, occupiedSpots: oc };
        if (idx < 0) o.buildings.push(n); else o.buildings[idx] = n;
        Store.saveOps(); closeModal(); draw(); toast('Otopark kaydedildi.');
      };
    };
    main.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const i = +b.dataset.i, a = b.dataset.a;
      if (a === 'edit') return edit(o.buildings[i], i);
      if (a === 'sec') { try { sessionStorage.setItem('spotpark-building', o.buildings[i].id); } catch (er) { } location.reload(); return; }
      if (Store.content().units.some(u => u.buildingId === o.buildings[i].id)) { toast('Bu otopark bir birim sayfasına bağlı; önce Birimler ekranından bağlantıyı değiştirin.', 'error'); return; }
      o.buildings.splice(i, 1); Store.saveOps(); draw(); toast('Otopark silindi.', 'info');
    });
    draw();
  },

  /* ---------- 10. Kat ve Alan Yerleşimi ---------- */
  layout(main) {
    const o = ops(), b = selectedBuilding();
    if (!b) { main.innerHTML = header('Kat ve Alan Yerleşimi', 'Önce bir otopark ekleyin.'); return; }
    let floorId = null, bayId = null;
    const draw = () => {
      const floors = o.floors.filter(f => f.buildingId === b.id).sort((x, y) => x.floorNumber - y.floorNumber);
      if (!floors.some(f => f.id === floorId)) floorId = floors[0] ? floors[0].id : null;
      const bays = o.bays.filter(x => x.floorId === floorId);
      if (!bays.some(x => x.id === bayId)) bayId = bays[0] ? bays[0].id : null;
      const spots = o.spots.filter(s => s.bayId === bayId);
      main.innerHTML = header('Kat ve Alan Yerleşimi', b.name + ': katlar, bölümler ve park alanları') + `
        <div class="layout-cols">
          <section class="card card-pad"><div class="space-between"><h2 class="h-sm-admin">Katlar</h2><button class="btn btn-light btn-sm" id="kat-ekle">${icon('plus')} Kat</button></div>
            <ul class="pick">${floors.map(f => `<li><button data-floor="${f.id}" aria-pressed="${f.id === floorId}">${f.floorNumber}. Kat ${f.description ? '<span class="muted small">· ' + esc(f.description) + '</span>' : ''}</button><button class="icon-btn danger" data-delfloor="${f.id}" aria-label="${f.floorNumber}. katı sil">${icon('trash-2')}</button></li>`).join('') || '<li class="muted small">Kat yok.</li>'}</ul></section>
          <section class="card card-pad"><div class="space-between"><h2 class="h-sm-admin">Bölümler</h2>${floorId ? `<button class="btn btn-light btn-sm" id="bolum-ekle">${icon('plus')} Bölüm</button>` : ''}</div>
            <ul class="pick">${bays.map(x => `<li><button data-bay="${x.id}" aria-pressed="${x.id === bayId}">${esc(x.description || x.bayNumber + '. bölüm')}</button><button class="icon-btn danger" data-delbay="${x.id}" aria-label="Bölümü sil">${icon('trash-2')}</button></li>`).join('') || '<li class="muted small">Bölüm yok.</li>'}</ul></section>
          <section class="card card-pad grow-2"><div class="space-between"><h2 class="h-sm-admin">Park Alanları (${spots.length})</h2>${bayId ? `<button class="btn btn-light btn-sm" id="alan-ekle">${icon('plus')} Alan</button>` : ''}</div>
            <p class="muted small">Bir alana tıklayarak durumunu değiştirin.</p>
            <div class="spot-grid">${spots.map(s => `<button class="spot st-${s.status}" data-spot="${s.id}" title="${STATUS[s.status][0]} · ${TYPES[s.type]}">${s.spotNumber}${s.features.includes('ev_charging') ? icon('zap') : ''}</button>`).join('')}</div>
            <ul class="legend mt">${Object.entries(STATUS).map(([k, v]) => `<li><span class="badge ${v[1]}">${v[0]}</span></li>`).join('')}</ul></section>
        </div>`;
    };
    main.addEventListener('click', e => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.floor) { floorId = t.dataset.floor; bayId = null; }
      else if (t.dataset.bay) bayId = t.dataset.bay;
      else if (t.dataset.delfloor) {
        const bayIds = o.bays.filter(x => x.floorId === t.dataset.delfloor).map(x => x.id);
        o.spots = o.spots.filter(s => !bayIds.includes(s.bayId)); o.bays = o.bays.filter(x => x.floorId !== t.dataset.delfloor); o.floors = o.floors.filter(f => f.id !== t.dataset.delfloor);
        toast('Kat silindi.', 'info');
      } else if (t.dataset.delbay) { o.spots = o.spots.filter(s => s.bayId !== t.dataset.delbay); o.bays = o.bays.filter(x => x.id !== t.dataset.delbay); toast('Bölüm silindi.', 'info'); }
      else if (t.dataset.spot) {
        const s = o.spots.find(x => x.id === t.dataset.spot), keys = Object.keys(STATUS);
        s.status = keys[(keys.indexOf(s.status) + 1) % keys.length]; s.lastUpdated = new Date().toISOString();
      } else if (t.id === 'kat-ekle') {
        const n = Math.max(0, ...o.floors.filter(f => f.buildingId === b.id).map(f => f.floorNumber)) + 1;
        const id = 'f' + uid(); o.floors.push({ id, buildingId: b.id, floorNumber: n, description: '' }); floorId = id; toast(n + '. kat eklendi.');
      } else if (t.id === 'bolum-ekle') {
        const n = o.bays.filter(x => x.floorId === floorId).length + 1;
        const id = 'b' + uid(); o.bays.push({ id, floorId, bayNumber: n, description: String.fromCharCode(64 + n) + ' Bölümü' }); bayId = id; toast('Bölüm eklendi.');
      } else if (t.id === 'alan-ekle') {
        const n = Math.max(0, ...o.spots.filter(s => s.bayId === bayId).map(s => s.spotNumber)) + 1;
        o.spots.push({ id: 'spot_' + bayId + '_' + n, bayId, spotNumber: n, type: 'standard', status: 'available', features: [], lastUpdated: new Date().toISOString() });
      } else return;
      Store.saveOps(); draw();
    });
    draw();
  },

  /* ---------- 11. Araç Giriş-Çıkış ---------- */
  cars(main) {
    const o = ops(), b = selectedBuilding();
    if (!b) { main.innerHTML = header('Araç Giriş-Çıkış', 'Önce bir otopark ekleyin.'); return; }
    const norm = s => s.replace(/\s+/g, ' ').trim().toLocaleUpperCase('tr');
    const plateOk = s => /^\d{2} ?[A-ZÇĞİÖŞÜ]{1,3} ?\d{2,4}$/.test(norm(s));
    const parked = () => o.cars.filter(c => !c.checkOutTime && c.buildingId === b.id);
    const draw = () => {
      main.innerHTML = header('Araç Giriş-Çıkış', b.name + ' için araç girişi, çıkışı ve plaka sorgusu') + `
        <div class="admin-grid-3">
          <section class="card card-pad"><h2 class="h-sm-admin">${icon('log-in', 'c-green')} Araç Girişi Yap</h2>
            <form id="giris" class="form-stack mt" novalidate>${field('Plaka', 'gp', '<input class="input upper" id="gp" placeholder="ör. 41 ABC 123" autocomplete="off">')}
            <button class="btn btn-primary btn-block">Giriş Yap</button></form></section>
          <section class="card card-pad" id="cikis"><h2 class="h-sm-admin">${icon('log-out', 'c-red')} Araç Çıkışı Yap</h2>
            <form id="cikis-f" class="form-stack mt" novalidate>${field('Plaka', 'cp', `<input class="input upper" id="cp" placeholder="ör. 41 ABC 123" list="icerdeki" autocomplete="off"><datalist id="icerdeki">${parked().map(c => `<option value="${esc(c.licensePlate)}">`).join('')}</datalist>`)}
            <button class="btn btn-dark btn-block">Çıkış Yap ve Ücreti Hesapla</button></form><div id="cikis-sonuc"></div></section>
          <section class="card card-pad" id="ara"><h2 class="h-sm-admin">${icon('search')} Araç Ara</h2>
            <form id="ara-f" class="form-stack mt" novalidate>${field('Plaka', 'ap', '<input class="input upper" id="ap" placeholder="ör. 41 ABC 123" autocomplete="off">')}
            <button class="btn btn-light btn-block">Ara</button></form><div id="ara-sonuc"></div></section>
        </div>
        <section class="card table-wrap mt-lg"><h2 class="h-sm-admin card-pad-x">İçerideki Araçlar (${parked().length})</h2>
          <table class="table"><thead><tr><th>Plaka</th><th>Alan</th><th>Giriş</th><th>Süre</th></tr></thead><tbody>
          ${parked().map(c => `<tr><td class="strong">${esc(c.licensePlate)}</td><td>${esc(spotLabel(c.spotId))}</td><td>${formatDateTime(c.checkInTime)}</td><td>${Math.round((Date.now() - new Date(c.checkInTime)) / 60000)} dk</td></tr>`).join('') || '<tr><td colspan="4" class="muted center">İçeride araç yok.</td></tr>'}
          </tbody></table></section>`;
      $('#giris').onsubmit = e => {
        e.preventDefault();
        const p = norm(val('gp'));
        if (!plateOk(p)) { toast('Geçerli bir plaka yazın (ör. 41 ABC 123).', 'error'); return; }
        if (o.cars.some(c => !c.checkOutTime && norm(c.licensePlate) === p)) { toast('Bu araç zaten içeride.', 'error'); return; }
        if (b.occupiedSpots >= b.totalSpots) { toast('Otopark dolu.', 'error'); return; }
        const spot = buildingSpots(b.id).find(s => s.status === 'available');
        if (spot) { spot.status = 'occupied'; spot.lastUpdated = new Date().toISOString(); }
        const now = new Date().toISOString(), id = 'car' + uid();
        o.cars.push({ id, licensePlate: p, buildingId: b.id, spotId: spot ? spot.id : null, checkInTime: now, checkOutTime: null });
        o.records.push({ id: 'r' + uid(), licensePlate: p, buildingId: b.id, spotId: spot ? spot.id : null, checkInTime: now, checkOutTime: null });
        b.occupiedSpots++;
        Store.saveOps(); draw(); toast(`${p} giriş yaptı${spot ? ': ' + spotLabel(spot.id) : ''}.`);
      };
      $('#cikis-f').onsubmit = e => {
        e.preventDefault();
        const p = norm(val('cp'));
        const car = o.cars.find(c => !c.checkOutTime && c.buildingId === b.id && norm(c.licensePlate) === p);
        if (!car) { toast('Bu otoparkta içeride böyle bir araç yok.', 'error'); return; }
        const now = new Date(), ms = now - new Date(car.checkInTime), fee = feeFor(b, ms);
        car.checkOutTime = now.toISOString();
        const spot = o.spots.find(s => s.id === car.spotId); if (spot) spot.status = 'available';
        const rec = o.records.filter(r => norm(r.licensePlate) === p && !r.checkOutTime).pop();
        if (rec) { rec.checkOutTime = car.checkOutTime; rec.fee = fee; }
        car.spotId = null;
        b.occupiedSpots = Math.max(0, b.occupiedSpots - 1);
        Store.saveOps(); draw();
        $('#cikis-sonuc').innerHTML = `<div class="ok-box mt"><strong>${esc(p)}</strong> çıkış yaptı.<br>Süre: ${Math.floor(ms / 3600000)} sa ${Math.round(ms % 3600000 / 60000)} dk · Ücret: <strong>${fee} ₺</strong></div>`;
        toast('Çıkış yapıldı. Ücret: ' + fee + ' ₺');
      };
      $('#ara-f').onsubmit = e => {
        e.preventDefault();
        const p = norm(val('ap'));
        const hist = o.records.filter(r => norm(r.licensePlate) === p).sort((x, y) => y.checkInTime.localeCompare(x.checkInTime));
        const car = o.cars.find(c => !c.checkOutTime && norm(c.licensePlate) === p);
        const bn = id => (o.buildings.find(x => x.id === id) || {}).name || '-';
        $('#ara-sonuc').innerHTML = `<div class="mt">${car ? `<p class="ok-box">İçeride: ${esc(bn(car.buildingId))}, ${esc(spotLabel(car.spotId))}</p>` : '<p class="muted small">Şu an içeride değil.</p>'}
          <h3 class="small strong mt">Park Geçmişi</h3><ul class="history">${hist.map(r => `<li>${formatDateTime(r.checkInTime)} · ${esc(bn(r.buildingId))}${r.fee != null ? ' · ' + r.fee + ' ₺' : ''}</li>`).join('') || '<li class="muted small">Kayıt yok.</li>'}</ul></div>`;
      };
    };
    draw();
    if (location.hash) { const el = $(location.hash); if (el) el.scrollIntoView(); }
  },

  /* ---------- 12. Park Alanları ---------- */
  spots(main) {
    const o = ops(), b = selectedBuilding();
    if (!b) { main.innerHTML = header('Park Alanları', 'Önce bir otopark ekleyin.'); return; }
    let fs = 'all', ft = 'all', ff = 'all', q = '';
    main.innerHTML = header('Park Alanları', b.name + ' içindeki tüm park alanlarını filtreleyin ve durumunu değiştirin') + `
      <div class="card card-pad filters-bar">
        ${field('Durum', 'fs', `<select class="select" id="fs"><option value="all">Tümü</option>${Object.entries(STATUS).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select>`)}
        ${field('Tür', 'ft', `<select class="select" id="ft"><option value="all">Tümü</option>${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>`)}
        ${field('Özellik', 'ff', `<select class="select" id="ff"><option value="all">Tümü</option>${Object.entries(FEATURES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>`)}
        ${field('Alan no ara', 'fq', '<input class="input" id="fq" type="search" placeholder="ör. 12">')}
      </div><div id="spot-list" class="spot-cards mt-lg"></div>`;
    const draw = () => {
      const list = buildingSpots(b.id).filter(s => (fs === 'all' || s.status === fs) && (ft === 'all' || s.type === ft) && (ff === 'all' || s.features.includes(ff)) && (!q || String(s.spotNumber).includes(q)));
      $('#spot-list').innerHTML = list.map(s => `<article class="card card-pad"><div class="space-between"><h2 class="h-sm-admin">Alan ${s.spotNumber}</h2><span class="badge ${STATUS[s.status][1]}">${STATUS[s.status][0]}</span></div>
        <p class="muted small">${esc(spotLabel(s.id))} · ${TYPES[s.type]}</p>
        <p class="small">${s.features.map(f => `<span class="badge badge-gray">${FEATURES[f]}</span>`).join(' ') || '<span class="muted">Özellik yok</span>'}</p>
        <label class="lbl mt" for="st-${s.id}">Durumu değiştir</label><select class="select" id="st-${s.id}" data-spot="${s.id}">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}"${k === s.status ? ' selected' : ''}>${v[0]}</option>`).join('')}</select></article>`).join('')
        || '<p class="muted">Filtrelere uyan alan yok.</p>';
    };
    main.addEventListener('change', e => {
      const t = e.target;
      if (t.id === 'fs') fs = t.value; else if (t.id === 'ft') ft = t.value; else if (t.id === 'ff') ff = t.value;
      else if (t.dataset.spot) { const s = o.spots.find(x => x.id === t.dataset.spot); s.status = t.value; s.lastUpdated = new Date().toISOString(); Store.saveOps(); toast('Alan ' + s.spotNumber + ': ' + STATUS[s.status][0]); }
      draw();
    });
    $('#fq').addEventListener('input', e => { q = e.target.value.trim(); draw(); });
    draw();
  },

  /* ---------- 13. Raporlar ---------- */
  reports(main) {
    const o = ops(), b = selectedBuilding();
    if (!b) { main.innerHTML = header('Raporlar', 'Önce bir otopark ekleyin.'); return; }
    const recs = o.records.filter(r => r.buildingId === b.id);
    const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d; });
    const sameDay = (iso, d) => iso && new Date(iso).toDateString() === d.toDateString();
    const base = b.totalSpots ? b.occupiedSpots / b.totalSpots * 100 : 0;
    // Günlük doluluk eğrisi: güncel orana göre örnek dalgalanma
    const hours = ['06', '08', '10', '12', '14', '16', '18', '20', '22'];
    const occ = hours.map((h, i) => Math.max(5, Math.min(100, Math.round(base * (0.55 + 0.6 * Math.sin((i + 1) / hours.length * Math.PI))))));
    const income = days.map(d => recs.filter(r => sameDay(r.checkOutTime, d)).reduce((t, r) => t + (r.fee || 0), 0));
    const entries = days.map(d => recs.filter(r => sameDay(r.checkInTime, d)).length);
    const labels = days.map(d => d.toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric' }));
    main.innerHTML = header('Raporlar', b.name + ' için doluluk, gelir ve giriş raporları', `<div class="row-gap"><button class="btn btn-light" id="tur" data-t="line">${icon('bar-chart-3')} Sütun grafiğe geç</button></div>`) + `
      <div class="stat-grid">${stat('Toplam Kayıt', recs.length, 'file-text')}${stat('7 Günlük Gelir', income.reduce((a, c) => a + c, 0).toLocaleString('tr-TR') + ' ₺', 'line-chart', 'c-green')}${stat('Ortalama Doluluk', '%' + Math.round(occ.reduce((a, c) => a + c, 0) / occ.length), 'bar-chart-3')}${stat('İçerideki Araç', o.cars.filter(c => !c.checkOutTime && c.buildingId === b.id).length, 'car')}</div>
      <div class="admin-grid-2 mt-lg">
        <section class="card card-pad"><h2 class="h-sm-admin">Zamana Göre Doluluk Oranı (%)</h2><div class="chart-box"><canvas id="r1" role="img" aria-label="Saatlere göre doluluk grafiği"></canvas></div></section>
        <section class="card card-pad"><h2 class="h-sm-admin">Gelir Özeti (son 7 gün, ₺)</h2><div class="chart-box"><canvas id="r2" role="img" aria-label="Günlük gelir grafiği"></canvas></div></section>
        <section class="card card-pad"><h2 class="h-sm-admin">Günlere Göre Girişler</h2><div class="chart-box"><canvas id="r3" role="img" aria-label="Günlük giriş grafiği"></canvas></div></section>
        <section class="card card-pad"><h2 class="h-sm-admin">Dışa Aktarma</h2><p class="muted small">Park kayıtlarını Excel ile açılabilen CSV dosyası olarak indirin veya raporu yazdırın.</p>
          <div class="row-gap mt"><button class="btn btn-primary" id="csv">${icon('download')} CSV İndir</button><button class="btn btn-light" id="yazdir">${icon('file-text')} Yazdır / PDF</button></div></section>
      </div>`;
    let charts = [];
    const make = type => {
      charts.forEach(c => c.destroy());
      if (typeof Chart === 'undefined') return;
      Chart.defaults.font.family = 'Cairo, sans-serif';
      const opt = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } };
      const ds = (data, label) => ({ label, data, borderColor: '#D42C10', backgroundColor: type === 'line' ? 'rgba(212,44,16,.12)' : '#D42C10', fill: true, tension: .35, borderRadius: 6 });
      charts = [
        new Chart($('#r1'), { type, data: { labels: hours.map(h => h + ':00'), datasets: [ds(occ, 'Doluluk %')] }, options: { ...opt, scales: { y: { min: 0, max: 100 } } } }),
        new Chart($('#r2'), { type, data: { labels, datasets: [ds(income, 'Gelir ₺')] }, options: opt }),
        new Chart($('#r3'), { type, data: { labels, datasets: [ds(entries, 'Giriş')] }, options: { ...opt, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } } }),
      ];
    };
    make('line');
    $('#tur').onclick = e => {
      const t = e.currentTarget.dataset.t === 'line' ? 'bar' : 'line';
      e.currentTarget.dataset.t = t;
      e.currentTarget.innerHTML = t === 'bar' ? icon('line-chart') + ' Çizgi grafiğe geç' : icon('bar-chart-3') + ' Sütun grafiğe geç';
      make(t);
    };
    $('#csv').onclick = () => {
      const rows = [['Plaka', 'Otopark', 'Alan', 'Giriş', 'Çıkış', 'Ücret (TL)']].concat(recs.map(r => [r.licensePlate, b.name, spotLabel(r.spotId), formatDateTime(r.checkInTime), r.checkOutTime ? formatDateTime(r.checkOutTime) : '', r.fee || '']));
      const csv = '﻿' + rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(';')).join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      a.download = 'spotpark-rapor-' + new Date().toISOString().slice(0, 10) + '.csv';
      a.click(); toast('CSV dosyası indirildi.');
    };
    $('#yazdir').onclick = () => window.print();
  },

  /* ---------- 14. API Dokümantasyonu ---------- */
  api(main) {
    const groups = [
      ['Otoparklar', [['GET', '/api/buildings', 'Tüm otoparkları listeler.'], ['GET', '/api/buildings/{id}', 'Tek bir otoparkın bilgilerini döndürür.'], ['POST', '/api/buildings', 'Yeni otopark kaydı oluşturur.']]],
      ['Katlar', [['GET', '/api/buildings/{buildingId}/floors', 'Otoparkın katlarını listeler.'], ['POST', '/api/buildings/{buildingId}/floors', 'Otoparka yeni kat ekler.']]],
      ['Bölümler', [['GET', '/api/floors/{floorId}/bays', 'Kattaki bölümleri listeler.']]],
      ['Park Alanları', [['GET', '/api/bays/{bayId}/spots', 'Bölümdeki park alanlarını listeler.'], ['PATCH', '/api/spots/{spotId}/status', 'Alanın durumunu (Boş, Dolu, Rezerve, Bakımda) günceller.']]],
      ['Araçlar', [['POST', '/api/cars/checkin', 'Plaka ile araç girişi yapar, boş bir alan atar.'], ['POST', '/api/cars/checkout', 'Araç çıkışı yapar ve ücreti hesaplar.'], ['GET', '/api/cars/search?plate=', 'Plaka ile aracın yerini ve geçmişini döndürür.']]],
      ['Raporlar', [['GET', '/api/reports/occupancy', 'Zamana göre doluluk raporunu döndürür.']]],
    ];
    const example = { 'GET /api/buildings': `[\n  { "id": "1", "name": "Merkez Katlı Otopark", "totalSpots": 250, "occupiedSpots": 168 }\n]`, 'POST /api/cars/checkin': `// İstek\n{ "licensePlate": "41 ABC 123", "buildingId": "1" }\n// Yanıt 201\n{ "id": "car1", "spotId": "spot_b1_1", "checkInTime": "2026-12-06T09:00:00Z" }` };
    main.innerHTML = header('API Dokümantasyonu', 'Şablondan gelen ve ileride sunucu eklendiğinde kullanılacak REST uç noktaları') + `
      <div class="card card-pad"><h2 class="h-sm-admin">Kimlik Doğrulama</h2><p class="small">Tüm isteklerde <code>Authorization: Bearer &lt;token&gt;</code> başlığı gönderilir.</p>
        <p class="warn-box mt small"><strong>Önemli:</strong> Bu proje sunucu tarafı kod içermez. Bu ekran, şablondaki API tasarımını belgelemek içindir; site verileri tarayıcıda saklanır.</p></div>
      ${groups.map(([g, eps]) => `<section class="card card-pad mt"><h2 class="h-sm-admin">${g}</h2><ul class="api-list">${eps.map(([m, p, d]) => `<li><details><summary><span class="method m-${m.toLowerCase()}">${m}</span><code>${esc(p)}</code><span class="muted small">${d}</span></summary>
        <pre>${esc(example[m + ' ' + p] || '{\n  "ok": true\n}')}</pre></details></li>`).join('')}</ul></section>`).join('')}`;
  },

  /* ---------- 15. Ayarlar ---------- */
  settings(main) {
    const o = ops(), s = o.settings;
    const sw = (k, label, desc) => `<div class="switch-row"><div><p class="strong small">${label}</p><p class="muted small">${desc}</p></div><label class="switch"><input type="checkbox" data-k="${k}"${s[k] ? ' checked' : ''}><span aria-hidden="true"></span><span class="sr-only">${label}</span></label></div>`;
    main.innerHTML = header('Ayarlar', 'Sistem ayarları ve tercihler', `<button class="btn btn-primary" id="kaydet">Kaydet</button>`) + `
      <div class="admin-grid-2">
        <section class="card card-pad"><h2 class="h-sm-admin">${icon('bell')} Bildirimler</h2>
          ${sw('notifications', 'Bildirimleri etkinleştir', 'Doluluk ve sistem uyarıları')}${sw('emailNotifications', 'E-posta bildirimleri', 'Günlük özet ve kritik uyarılar')}${sw('smsNotifications', 'SMS bildirimleri', 'Yalnızca kritik uyarılar')}
          ${field('Doluluk uyarı eşiği (%)', 'alertThreshold', `<input class="input" type="number" min="50" max="100" id="alertThreshold" value="${s.alertThreshold}">`)}</section>
        <section class="card card-pad"><h2 class="h-sm-admin">${icon('settings')} Veri ve Yedekleme</h2>
          ${field('Kayıt saklama süresi (gün)', 'dataRetention', `<input class="input" type="number" min="7" id="dataRetention" value="${s.dataRetention}">`)}
          ${sw('autoBackup', 'Otomatik yedekleme', 'Verilerin düzenli yedeğini al')}
          ${field('Yedekleme sıklığı', 'backupFrequency', `<select class="select" id="backupFrequency">${[['daily', 'Günlük'], ['weekly', 'Haftalık'], ['monthly', 'Aylık']].map(([k, v]) => `<option value="${k}"${k === s.backupFrequency ? ' selected' : ''}>${v}</option>`).join('')}</select>`)}
          <button class="btn btn-light mt" id="yedek">${icon('download')} Şimdi yedek indir (JSON)</button></section>
        <section class="card card-pad"><h2 class="h-sm-admin">${icon('lock')} Güvenlik</h2>
          ${field('Oturum zaman aşımı (dakika)', 'sessionTimeout', `<input class="input" type="number" min="5" id="sessionTimeout" value="${s.sessionTimeout}">`)}
          <p class="muted small mt">Demo girişi: ${ADMIN_USER} / ${ADMIN_PASS}. Gerçek kullanımda kimlik doğrulama sunucu tarafında yapılmalıdır.</p></section>
      </div>`;
    $('#kaydet').onclick = () => {
      $$('[data-k]', main).forEach(c => { s[c.dataset.k] = c.checked; });
      ['alertThreshold', 'dataRetention', 'sessionTimeout'].forEach(k => { s[k] = Number(val(k)) || s[k]; });
      s.backupFrequency = val('backupFrequency');
      Store.saveOps(); toast('Ayarlar kaydedildi.');
    };
    $('#yedek').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ icerik: Store.content(), isletim: Store.ops() }, null, 2)], { type: 'application/json' }));
      a.download = 'spotpark-yedek.json'; a.click();
    };
  },
};

function stat(title, value, ic, cls = 'c-primary', sub = '') {
  return `<div class="card card-pad stat"><span class="stat-ico">${icon(ic, cls)}</span><div><p class="muted small">${title}</p><p class="stat-val">${value}</p>${sub ? `<p class="muted small">${sub}</p>` : ''}</div></div>`;
}

/* ================================================================== GİRİŞ VE KABUK */
function initLogin() {
  if (isAdmin()) { location.replace('index.html'); return; }
  $('#giris-formu').addEventListener('submit', e => {
    e.preventDefault();
    if (val('user').trim() === ADMIN_USER && val('pass') === ADMIN_PASS) { setAdmin(true); location.href = 'index.html'; }
    else { $('#giris-hata').textContent = 'Kullanıcı adı veya şifre hatalı.'; $('#pass').focus(); }
  });
}

function initAdmin() {
  if (!isAdmin()) { location.replace('giris.html'); return; }
  // Otopark seçici (işletim ekranlarında)
  const sel = $('#otopark-sec');
  if (sel) {
    const cur = selectedBuilding();
    sel.innerHTML = ops().buildings.map(b => `<option value="${b.id}"${cur && b.id === cur.id ? ' selected' : ''}>${esc(b.name)}</option>`).join('');
    sel.onchange = () => { try { sessionStorage.setItem('spotpark-building', sel.value); } catch (e) { } location.reload(); };
  }
  // Okunmamış mesaj sayısı
  const unread = Store.content().messages.filter(m => !m.read).length;
  const badge = $('#mesaj-sayisi'); if (badge && unread) { badge.textContent = unread; badge.hidden = false; }
  // Mobil kenar menü
  const side = $('#sidebar'), open = v => { side.classList.toggle('open', v); $('#sidebar-backdrop').hidden = !v; $('#sidebar-toggle').setAttribute('aria-expanded', v); };
  $('#sidebar-toggle').onclick = () => open(!side.classList.contains('open'));
  $('#sidebar-backdrop').onclick = () => open(false);
  $('#cikis').onclick = () => { setAdmin(false); location.href = 'giris.html'; };
  const screen = document.body.dataset.screen;
  if (Screens[screen]) Screens[screen]($('#admin-main'));
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.screen === 'login') initLogin(); else initAdmin();
});
