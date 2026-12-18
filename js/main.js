// 1. APK download. Put the app at downloads/Pixonical.apk and everything else is automatic:
// the buttons download it, and the size, date and checksum appear by themselves.
(() => {
  // Optional: type your version number between the quotes to show it on the site.
  const VERSION = '';
  const PLACES = ['https://github.com/aryaficial/pixonical-website/releases/latest/download/Pixonical.apk'];

  const links = [...document.querySelectorAll('.js-download')];
  const status = document.getElementById('status');
  const panel = document.getElementById('release');
  const show = (key, value) => {
    if (!value) return;
    const n = panel.querySelector(`[data-release="${key}"]`);
    n.textContent = value;
    n.closest('dl > div').hidden = false;
    panel.hidden = false;
  };
  show('version', VERSION);
  if (!location.protocol.startsWith('http')) return; // opened from disk: plain links

  async function find() {
    let allMissing = true;
    for (const path of PLACES) {
      try {
        const res = await fetch(path, { method: 'HEAD', cache: 'no-store' });
        const html = (res.headers.get('content-type') || '').includes('text/html');
        if (res.ok && !html) return { path, res };
        if (res.status !== 404 && !html) allMissing = false;
      } catch { allMissing = false; }
    }
    return { missing: allMissing };
  }

  let missing = false, timer = 0;
  find().then(({ path, res, missing: none }) => {
    missing = !!none;
    if (!path) return;
    links.forEach(a => { a.href = path; });
    if (confirm) confirm.href = path;
    const bytes = +res.headers.get('content-length');
    if (bytes) show('size', (bytes / 1048576).toFixed(1) + ' MB');
    const when = new Date(res.headers.get('last-modified') || NaN);
    if (!isNaN(when)) show('date', when.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));
    if (window.crypto && crypto.subtle) {
      const row = panel.querySelector('.sha'), btn = document.getElementById('sha-btn');
      row.hidden = panel.hidden = false;
      btn.onclick = async () => {
        btn.disabled = true; btn.textContent = 'Calculating…';
        try {
          const r = await fetch(path);
          if (!r.ok) throw new Error(r.status);
          const hash = await crypto.subtle.digest('SHA-256', await r.arrayBuffer());
          show('sha256', [...new Uint8Array(hash)].map(x => x.toString(16).padStart(2, '0')).join(''));
          btn.hidden = true;
        } catch { btn.disabled = false; btn.textContent = 'Try again'; }
      };
    }
  });

  const modal = document.getElementById('download-modal');
  const countdown = document.getElementById('download-countdown');
  const confirm = document.getElementById('download-confirm');
  const closeButtons = modal ? modal.querySelectorAll('[data-close-download]') : [];
  let countdownTimer = null;
  let secondsLeft = 5;

  function closeDownloadModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('download-modal-open');
    clearInterval(countdownTimer);
    countdownTimer = null;
  }

  function openDownloadModal() {
    if (!modal) return;
    secondsLeft = 5;
    countdown.textContent = String(secondsLeft);
    confirm.disabled = true;
    confirm.textContent = 'Please wait 5 seconds';
    modal.hidden = false;
    document.body.classList.add('download-modal-open');
    clearInterval(countdownTimer);
    countdownTimer = setInterval(() => {
      secondsLeft -= 1;
      countdown.textContent = String(Math.max(0, secondsLeft));
      if (secondsLeft <= 0) {
        clearInterval(countdownTimer);
        countdownTimer = null;
        confirm.disabled = false;
        confirm.setAttribute('aria-disabled', 'false');
        confirm.textContent = 'Download APK';
      } else {
        confirm.textContent = `Please wait ${secondsLeft} seconds`;
      }
    }, 1000);
    confirm.focus();
  }

  links.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    if (missing) {
      status.textContent = "The download isn't available yet. Please check back soon.";
      status.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(() => { status.hidden = true; }, 4000);
      return;
    }
    openDownloadModal();
  }));

  closeButtons.forEach(button => button.addEventListener('click', closeDownloadModal));
  modal?.addEventListener('click', event => {
    if (event.target === modal) closeDownloadModal();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal && !modal.hidden) closeDownloadModal();
  });
  confirm?.addEventListener('click', event => {
    if (confirm.disabled) {
      event.preventDefault();
      return;
    }
    closeDownloadModal();
  });
})();

// 2. Animations (skipped for visitors who prefer reduced motion)
(() => {
  const photo = document.getElementById('photo');
  const stamp = document.getElementById('stamp');
  const d = new Date(), p = n => String(n).padStart(2, '0');
  const date = `'${p(d.getFullYear() % 100)} ${p(d.getMonth() + 1)} ${p(d.getDate())}`;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stamp.textContent = date;
    return;
  }

  // Headline: each word pulls into focus
  const h1 = document.querySelector('h1');
  const words = h1.textContent.trim().split(/\s+/);
  h1.setAttribute('aria-label', words.join(' '));
  h1.replaceChildren(...words.flatMap((w, i) => {
    const s = document.createElement('span');
    s.className = 'word';
    s.style.setProperty('--i', i);
    s.setAttribute('aria-hidden', 'true');
    s.textContent = w;
    return [s, ' '];
  }));

  // Date stamp types itself out, like an old digicam
  let n = 0;
  setTimeout(function type() {
    stamp.textContent = date.slice(0, ++n);
    if (n < date.length) setTimeout(type, 85);
  }, 2100);

  // Tap the photo to take a shot
  photo.addEventListener('click', () => {
    photo.getAnimations().forEach(a => a.finish());
    photo.classList.remove('snap');
    void photo.offsetWidth;
    photo.classList.add('snap');
  });

  // 3D tilt and cursor glow (mouse only)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const glow = document.querySelector('.glow');
    addEventListener('pointermove', e => {
      glow.style.opacity = 1;
      glow.style.translate = `${e.clientX}px ${e.clientY}px`;
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      photo.style.setProperty('--ry', `${x * 9}deg`);
      photo.style.setProperty('--rx', `${-y * 7}deg`);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
      glow.style.opacity = 0;
      photo.style.removeProperty('--rx');
      photo.style.removeProperty('--ry');
    });
  }

  // Slow floating lights over the photo
  const canvas = photo.querySelector('.bokeh'), ctx = canvas.getContext('2d');
  const colors = ['255,110,175', '255,180,110', '245,153,194', '140,180,255'];
  const dots = Array.from({ length: 22 }, (_, i) => ({
    x: Math.random(), y: Math.random(), r: 5 + Math.random() * 20,
    v: .012 + Math.random() * .03, t: Math.random() * 6.28, c: colors[i % 4]
  }));
  let w = 0, h = 0, last = 0, frame = 0, visible = true;
  new ResizeObserver(() => {
    const s = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * s; canvas.height = h * s;
    ctx.setTransform(s, 0, 0, s, 0, 0);
  }).observe(canvas);
  function draw(now) {
    const dt = Math.min((now - last) / 1000, .05); last = now;
    ctx.clearRect(0, 0, w, h);
    for (const o of dots) {
      o.y -= o.v * dt; o.t += dt;
      if (o.y < -.1) o.y = 1.1;
      ctx.beginPath();
      ctx.arc(o.x * w + Math.sin(o.t * .6) * 14, o.y * h, o.r, 0, 6.29);
      ctx.fillStyle = `rgba(${o.c},${.11 + .09 * Math.sin(o.t * 1.3)})`;
      ctx.fill();
    }
    frame = visible ? requestAnimationFrame(draw) : 0;
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }).observe(photo);
})();

// 3. Product sections
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids);
    return n;
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const shot = n => `assets/img/screens/${n}.webp`;
  const art = n => el('img', { src: `assets/svg/${n}.svg`, alt: '', loading: 'lazy', width: 240, height: 120 });
  const labels = { ok: 'Supported', dev: 'Depends on your phone' };
  const badge = k => el('span', { className: `badge s-${k}`, textContent: labels[k] });
  function tabs(box, names, pick) {
    box.replaceChildren(...names.map((name, i) => {
      const b = el('button', { type: 'button', textContent: name });
      b.setAttribute('aria-pressed', i === 0);
      b.onclick = () => {
        [...box.children].forEach(c => c.setAttribute('aria-pressed', c === b));
        pick(i);
      };
      return b;
    }));
  }

  // Other workspaces
  $('#bento').append(...PX.more.map(m => {
    const c = el('article', { className: 'card reveal' }, art(m.art), el('h3', { textContent: m.name }), el('p', { textContent: m.text }));
    c.style.setProperty('--c', m.c);
    return c;
  }));

  // Quick tools
  const tools = PX.tools.map(t => {
    const top = el('button', { type: 'button', className: 'tool-top' },
      art(t.art), el('span', {}, el('b', { textContent: t.name }), el('small', { textContent: t.text })), el('i', { textContent: '+' }));
    top.setAttribute('aria-expanded', false);
    const dl = el('dl');
    [['Goes in', t.input], ['Comes out', t.output], ['Typical use', t.use]].forEach(([k, v]) =>
      dl.append(el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v }))));
    const card = el('article', { className: 'tool' }, top, el('div', { className: 'tool-more' }, el('div', {}, dl)));
    card.style.setProperty('--c', t.c);
    card.dataset.kind = t.kind;
    top.onclick = () => top.setAttribute('aria-expanded', card.classList.toggle('open'));
    return card;
  });
  $('#tool-grid').append(...tools);
  const kinds = ['All', 'Image', 'Video', 'Audio'];
  tabs($('#tool-filter'), kinds, i => tools.forEach(t => t.hidden = i > 0 && t.dataset.kind !== kinds[i]));

  // Workflows
  let flow = PX.flows[0], step = 0, playing = !reduced.matches, onScreen = false;
  const track = $('#flow-track'), text = $('#flow-text'), play = $('#flow-play');
  function show(n) {
    step = n;
    [...track.children].forEach((li, i) => {
      li.classList.toggle('now', i === n);
      li.classList.toggle('done', i < n);
    });
    text.textContent = flow.steps[n][2];
  }
  function load(i) {
    flow = PX.flows[i];
    track.parentElement.style.setProperty('--c', flow.c);
    track.replaceChildren(...flow.steps.map(([icon, name], k) => {
      const b = el('button', { type: 'button' });
      b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${PX.icons[icon]}</svg>`;
      b.setAttribute('aria-label', name);
      b.onclick = () => { setPlaying(false); show(k); };
      const li = el('li', { className: 'node' }, b, el('span', { textContent: name }));
      li.style.setProperty('--i', k);
      return li;
    }));
    show(0);
  }
  function setPlaying(v) { playing = v; play.textContent = v ? 'Pause' : 'Play'; }
  play.onclick = () => setPlaying(!playing);
  setPlaying(playing);
  tabs($('#flow-tabs'), PX.flows.map(f => f.name), load);
  load(0);
  setInterval(() => { if (playing && onScreen && !document.hidden) show((step + 1) % flow.steps.length); }, 2600);
  new IntersectionObserver(([e]) => onScreen = e.isIntersecting).observe($('#how'));

  // Digicam looks: two rows of all 36, drifting in opposite directions
  const cam = n => `assets/img/cams/${n}.webp`;
  const lookSet = (list, hidden) => {
    const set = el('div', { className: 'set' }, ...list.map(([name, slug]) =>
      el('div', { className: 'look' }, el('img', { src: cam(slug), alt: '', width: 112, height: 103 }), el('span', { textContent: name }))));
    if (hidden) set.setAttribute('aria-hidden', 'true');
    return set;
  };
  $('#looks').append(...[PX.looks.slice(0, 18), PX.looks.slice(18)].map((list, r) =>
    el('div', { className: 'row' + (r ? ' rev' : '') }, el('div', { className: 'track' }, lookSet(list, false), lookSet(list, true)))));

  // Privacy and compatibility
  $('#privacy-list').append(...PX.privacy.map(([t, body]) =>
    el('details', { className: 'reveal' }, el('summary', { textContent: t }), el('div', { textContent: body }))));
  $('#compat').append(...PX.compat.map(([t, k, body]) =>
    el('article', { className: 'reveal' }, badge(k), el('h3', { textContent: t }), el('p', { textContent: body }))));

  // Menu
  const menu = $('.menu'), nav = $('#nav');
  const setMenu = v => { nav.classList.toggle('open', v); menu.setAttribute('aria-expanded', v); };
  menu.onclick = () => setMenu(!nav.classList.contains('open'));
  nav.onclick = e => { if (e.target.closest('a')) setMenu(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Active section in nav
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('.nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.nav a').forEach(a => { const s = $(a.hash); if (s) spy.observe(s); });

  // Reveals
  if (!reduced.matches) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .08 });
    $$('.reveal').forEach(n => io.observe(n));
  }

  // Word-by-word highlight
  const scrub = $('.scrub');
  scrub.innerHTML = scrub.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
  const words = [...scrub.children];

  // Scroll: progress bar, parallax, dock, scrub
  const parallax = $$('[data-parallax]'), dock = $('.dock');
  let queued = false;
  function frame() {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--p', max > 0 ? scrollY / max : 0);
    const get = $('#download-section').getBoundingClientRect();
    dock.classList.toggle('show', scrollY > innerHeight * .9 && get.top > innerHeight * .7);
    const r = scrub.getBoundingClientRect();
    const t = (innerHeight * .9 - r.top) / (r.height + innerHeight * .3);
    words.forEach((w, i) => w.classList.toggle('lit', i / words.length < t));
    if (reduced.matches || innerWidth < 700) return;
    parallax.forEach(n => {
      const b = n.getBoundingClientRect();
      if (b.bottom < -100 || b.top > innerHeight + 100) return;
      n.style.setProperty('--py', ((b.top + b.height / 2 - innerHeight / 2) * -.045).toFixed(1) + 'px');
    });
  }
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  frame();

  // 3D tilt on screenshots
  if (!reduced.matches && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.tilt').forEach(p => {
      p.addEventListener('pointermove', e => {
        const b = p.getBoundingClientRect();
        p.style.setProperty('--ty', ((e.clientX - b.left) / b.width - .5) * 12 + 'deg');
        p.style.setProperty('--tx', -((e.clientY - b.top) / b.height - .5) * 9 + 'deg');
      });
      p.addEventListener('pointerleave', () => { p.style.removeProperty('--tx'); p.style.removeProperty('--ty'); });
    });
  }
})();
