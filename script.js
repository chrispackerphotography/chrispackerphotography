(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Price + stock line ---------- */
  const fillMeta = (el, price, inStock) => {
    el.textContent = '';
    if (price) {
      const s = document.createElement('span');
      s.className = 'price';
      s.textContent = price;
      el.append(s);
    }
    const st = document.createElement('span');
    st.className = 'stock ' + (inStock ? 'in' : 'out');
    st.textContent = inStock ? 'In stock' : 'Currently out of Stock · Reach out for Availability';
    el.append(st);
  };

  /* ---------- Build gallery from photos.js ---------- */
  const grid = $('#grid');
  // Most popular first. Each photo's popularity gets a random 0-1 added, so photos
  // with the same grade are shuffled among themselves (a new order on each visit).
  const all = [];
  Object.entries(PHOTOS).forEach(([cat, g]) => g.items.forEach(p =>
    all.push({ cat, g, p, key: (p.popularity ?? g.popularity ?? 0) + Math.random() })));
  all.sort((a, b) => b.key - a.key);
  all.forEach(({ cat, g, p }) => {
      const src = encodeURI(g.folder + p.file);
      const li = document.createElement('li');
      li.dataset.cat = cat;
      const btn = document.createElement('button');
      btn.className = 'tile';
      const orient = p.orientation === 'landscape' ? 'landscape' : '';
      const price = p.price || g.price || '';
      const inStock = p.stock !== false;
      Object.assign(btn.dataset, { title: p.title, format: p.format || g.format, edition: p.edition || g.edition, src, orient, price, stock: inStock ? 'yes' : 'no' });
      const art = document.createElement('span');
      art.className = 'art ' + cat + (orient ? ' ' + orient : '');
      const im = document.createElement('img');
      im.src = src; im.alt = p.title; im.loading = 'lazy';
      art.append(im);
      const cap = document.createElement('span');
      cap.className = 'cap';
      cap.append(p.title + ' ');
      const sm = document.createElement('small');
      sm.textContent = g.label;
      cap.append(sm);
      const meta = document.createElement('span');
      meta.className = 'meta';
      fillMeta(meta, price, inStock);
      btn.append(art, cap, meta);
      li.append(btn);
      grid.append(li);
  });

  /* ---------- Category filter + "Show more" ---------- */
  const PAGE = 12;   // photos shown at first, and added each time "Show more" is clicked
  let shown = PAGE;
  const tabs = $$('.tab');
  const items = $$('#grid li');
  const moreBtn = document.createElement('button');
  moreBtn.className = 'btn more';
  moreBtn.hidden = true;
  grid.after(moreBtn);

  function paginate() {
    const matching = items.filter(li => !li.hidden);
    matching.forEach((li, i) => li.classList.toggle('collapsed', i >= shown));
    const left = matching.length - shown;
    moreBtn.hidden = left <= 0;
    moreBtn.textContent = `Show more (${left} more)`;
  }
  moreBtn.addEventListener('click', () => { shown += PAGE; paginate(); });

  tabs.forEach(tab => tab.addEventListener('click', () => {
    const f = tab.dataset.filter;
    tabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on);
    });
    items.forEach(li => { li.hidden = f !== 'all' && li.dataset.cat !== f; });
    shown = PAGE;
    paginate();
  }));
  paginate();

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox'), img = $('#lb-img');
  let current = 0, opener = null;
  const visibleTiles = () => items.filter(li => !li.hidden).map(li => $('.tile', li));

  function show(tile) {
    const { title, format, edition, src } = tile.dataset;
    $('#lb-art').className = 'art ' + tile.closest('li').dataset.cat + (tile.dataset.orient ? ' ' + tile.dataset.orient : '');
    img.src = src;
    img.alt = title;
    $('#lb-title').textContent = title;
    $('#lb-edition').textContent = [format, edition].filter(Boolean).join(' Â· ');
    fillMeta($('#lb-meta'), tile.dataset.price, tile.dataset.stock === 'yes');
  }
  function open(tile) {
    opener = tile;
    current = visibleTiles().indexOf(tile);
    show(tile);
    lb.hidden = false;
    document.body.classList.add('lb-open');
    $('.lb-close').focus();
  }
  function close() {
    lb.hidden = true;
    document.body.classList.remove('lb-open');
    if (opener) opener.focus();
  }
  function step(d) {
    const list = visibleTiles();
    current = (current + d + list.length) % list.length;
    opener = list[current];
    show(opener);
  }

  $$('.tile').forEach(t => t.addEventListener('click', () => open(t)));
  $('.lb-close').addEventListener('click', close);
  $('.prev').addEventListener('click', () => step(-1));
  $('.next').addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  /* ---------- Swipe left/right in the lightbox ---------- */
  let sx = null, sy = 0;
  lb.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) { sx = null; return; }
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
  }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- Inquire from lightbox â†’ pre-fill form ---------- */
  $('#lb-inquire').addEventListener('click', () => {
    const title = $('#lb-title').textContent;
    const edition = $('#lb-edition').textContent;
    $('#print').value = `${title} (${edition})`;
    lb.hidden = true;
    document.body.classList.remove('lb-open');
    $('#inquire').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => $('#inquiry [name="message"]').focus({ preventScroll: true }), 500);
  });

  /* ---------- Formspree (AJAX, falls back to normal submit) ---------- */
  const form = $('#inquiry'), status = $('#form-status');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.textContent = 'Sendingâ€¦';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.textContent = 'Thank you. Your inquiry has been sent, and Iâ€™ll reply soon.';
    } catch {
      status.textContent = 'Something went wrong. Please try again or email directly.';
    }
  });
})();
