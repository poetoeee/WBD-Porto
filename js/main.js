'use strict';
/* Content (LINKS, EXPERIENCE, PHOTOS, PROJECTS, AWARDS, STACK, SIGNATURE)
   comes from js/content.js. This file is behaviour only. */

/* ================================================================
   UTILS
   ================================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad2 = n => String(n).padStart(2, '0');
const lerp = (a, b, t) => a + (b - a) * t;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);
const ext = 'target="_blank" rel="noopener"';

/* Images: real file first, placeholder if the file is missing. */
const placeholder = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const imgAttrs = (src, seed, w, h) => `src="${esc(src || placeholder(seed, w, h))}" data-ph="${placeholder(seed, w, h)}"`;
document.addEventListener('error', e => {
  const el = e.target;
  if (el.tagName === 'IMG' && el.dataset.ph && el.src !== el.dataset.ph) el.src = el.dataset.ph;
}, true);
const projectImg = p => p.img || `assets/images/projects/${p.slug}.jpg`;

/* ================================================================
   SIGNATURE
   ================================================================ */
const SIG_OVERLAP = 0.15;
let sigTotal = 0;
const SIG = SIGNATURE.strokes.map(s => {
  const dur = s.dur || 1.9, delay = Math.max(0, sigTotal - (sigTotal ? SIG_OVERLAP : 0));
  sigTotal = delay + dur;
  const path = `<path pathLength="1" d="${s.d}" style="--dur:${dur}s;--delay:${delay}s"/>`;
  return s.transform ? `<g transform="${s.transform}">${path}</g>` : path;
}).join('');
$$('[data-sig]').forEach(s => { s.setAttribute('viewBox', SIGNATURE.viewBox); s.innerHTML = SIG; });

/* ================================================================
   THEME + CLOCKS
   ================================================================ */
const themeBtn = $('#theme-btn');
const isDark = () => document.documentElement.dataset.theme === 'dark';
const syncTheme = () => {
  themeBtn.textContent = isDark() ? 'Light' : 'Dark';
  $('meta[name="theme-color"]').content = isDark() ? '#121211' : '#F2F1ED';
};
function setTheme(t) { document.documentElement.dataset.theme = t; localStorage.setItem('theme', t); syncTheme(); }
themeBtn.addEventListener('click', () => setTheme(isDark() ? 'light' : 'dark'));
syncTheme();

const tz = 'Asia/Jakarta';
const fTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });
const fDay = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: tz });
const fDate = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: tz });
function tick() {
  const d = new Date(), t = fTime.format(d);
  $('#lock-time').textContent = t;
  $('#lock-date').textContent = fDate.format(d);
  $$('.js-os-clock').forEach(el => { el.textContent = fDay.format(d) + ' ' + t; });
}
tick(); setInterval(tick, 10000);
$('#year').textContent = new Date().getFullYear();

/* ================================================================
   EXPERIENCE + CONTACT
   ================================================================ */
const XP = EXPERIENCE.flatMap(g => g.items);
$('#xp').innerHTML = EXPERIENCE.map(g => `
  <div class="xp-group"><h3 class="up">${esc(g.group)}</h3>
    <div class="xp-list">${g.items.map(x => `<div class="xp-row" data-xp="${XP.indexOf(x)}"><span class="p">${esc(x.period)}</span><span>${esc(x.org)}</span><span>${esc(x.role)}</span></div>`).join('')}</div>
  </div>`).join('');

/* logo popup: preload each logo once; missing files fall back to the initials */
const xpPop = $('#xp-pop');
const logoOk = XP.map(() => false);
XP.forEach((x, i) => { if (!x.logo) return; const im = new Image(); im.onload = () => { logoOk[i] = true; }; im.src = x.logo; });
const tint = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${h} 30% 86%)`; };
const pop = { on: false, x: 0, y: 0, tx: 0, ty: 0, s: 0, r: 0 };
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
let popPx = -1, popPy = -1;   // last pointer position
function showPop(row) {
  if (!row) { pop.on = false; xpPop.classList.remove('on'); return; }
  const i = +row.dataset.xp, x = XP[i];
  if (xpPop.dataset.i !== String(i)) {
    xpPop.dataset.i = i;
    xpPop.innerHTML = logoOk[i] ? `<img src="${esc(x.logo)}" alt=""${x.logoFill ? ' class="fill"' : ''}>` : `<span class="mono" style="background:${tint(x.org)}">${esc(x.short || x.org.slice(0, 2))}</span>`;
  }
  pop.tx = popPx + 28; pop.ty = popPy - 150;
  if (!pop.on) { pop.x = pop.tx; pop.y = pop.ty; }
  pop.on = true; xpPop.classList.add('on');
}
if (canHover) {
  const track = e => { popPx = e.clientX; popPy = e.clientY; };
  $('#xp').addEventListener('pointerover', e => { track(e); showPop(e.target.closest('[data-xp]')); });
  $('#xp').addEventListener('pointermove', e => { track(e); pop.tx = popPx + 28; pop.ty = popPy - 150; });
  $('#xp').addEventListener('pointerleave', () => showPop(null));
  /* while scrolling the cursor stays put but rows move under it: re-check */
  addEventListener('scroll', () => {
    if (popPx < 0) return;
    const el = document.elementFromPoint(popPx, popPy);
    showPop(el && el.closest('[data-xp]'));
  }, { passive: true });
}
function updatePop() {
  pop.x = lerp(pop.x, pop.tx, .16); pop.y = lerp(pop.y, pop.ty, .16);
  pop.s = lerp(pop.s, pop.on ? 1 : .6, .14);
  pop.r = lerp(pop.r, Math.max(-14, Math.min(14, (pop.tx - pop.x) * .12)), .2);
  xpPop.style.transform = `translate3d(${pop.x}px,${pop.y}px,0) rotate(${pop.r}deg) scale(${pop.s})`;
}

const arr = '<span class="arr" aria-hidden="true">↗</span>';
$('#contact-links').innerHTML = `
  <a href="mailto:${esc(LINKS.email)}" class="ul">${esc(LINKS.email)}</a>
  <a href="${esc(LINKS.linkedin)}" ${ext}>LinkedIn ${arr}</a>
  <a href="${esc(LINKS.github)}" ${ext}>GitHub ${arr}</a>
  <a href="${esc(LINKS.instagram)}" ${ext}>Instagram ${arr}</a>`;

/* ================================================================
   PIXEL ICONS for the highlighted words in About (x = filled pixel)
   ================================================================ */
const PIX = {
  shoe:    ['..xx......', '..xxx.....', '..xxxx....', '.xxxxxxx..', 'xxxxxxxxxx', 'x.x.x.x.xx'],
  shuttle: ['x.x.x.x', 'x.x.x.x', '.x.x.x.', '.xxxxx.', '..xxx..', '..xxx..', '.xxxxx.', '..xxx..'],
  camera:  ['...xxx.....', 'xxxxxxxxxxx', 'x...xxx..xx', 'x..x...x..x', 'x..x...x..x', 'x...xxx...x', 'xxxxxxxxxxx'],
};
const pixSvg = rows => {
  const d = rows.flatMap((r, y) => [...r].map((c, x) => c === 'x' ? `M${x} ${y}h1v1h-1z` : '')).join('');
  return `<svg class="pix" viewBox="0 0 ${rows[0].length} ${rows.length}" aria-hidden="true" shape-rendering="crispEdges"><path d="${d}"/></svg>`;
};
$$('[data-pix]').forEach(el => { if (PIX[el.dataset.pix]) el.insertAdjacentHTML('afterbegin', pixSvg(PIX[el.dataset.pix])); });

/* ================================================================
   LETTER SWAP: hovered letters flip to the pixel font, then back
   ================================================================ */
$$('[data-swap]').forEach(el => {
  el.setAttribute('aria-label', el.textContent);
  el.innerHTML = [...el.textContent].map(c => c === ' ' ? ' ' : `<span class="sw" aria-hidden="true">${esc(c)}</span>`).join('');
});
const swap = sp => {
  if (sp.classList.contains('px')) return;
  sp.style.width = sp.getBoundingClientRect().width + 'px';   // lock width: no reflow
  sp.classList.add('px');
  setTimeout(() => { sp.classList.remove('px'); sp.style.width = ''; }, 700 + Math.random() * 500);
};
if (!reduced) document.addEventListener('pointerover', e => { const sp = e.target.closest('.sw'); if (sp) swap(sp); });


/* ================================================================
   PHOTOS: draggable infinite field
   ================================================================ */
const field = $('#field');
const SHAPES = { portrait: [[240, 310], [220, 290], [250, 330]], landscape: [[330, 220], [310, 206]], square: [[260, 260]] };
const tileSize = (ph, i) => { const set = SHAPES[ph.shape] || SHAPES.portrait; return set[i % set.length]; };
let tiles = [], SX = 0, SY = 0, ox = 0, oy = 0, fvx = 0, fvy = 0, dragging = false, moved = 0, fieldInView = false;
function buildField() {
  field.querySelectorAll('.tile').forEach(t => t.remove());
  const s = innerWidth < 700 ? .62 : 1, cols = 4, rows = Math.ceil(PHOTOS.length / 4), cw = 380 * s, ch = 420 * s;
  const W = cols * cw, H = rows * ch;
  const nx = Math.ceil(field.clientWidth / W) + 1, ny = Math.ceil(field.clientHeight / H) + 1;
  SX = nx * W; SY = ny * H; tiles = [];
  for (let cy = 0; cy < ny; cy++) for (let cx = 0; cx < nx; cx++) PHOTOS.forEach((ph, i) => {
    const [w, h] = tileSize(ph, i).map(v => v * s);
    const el = document.createElement('figure');
    el.className = 'tile'; el.style.width = w + 'px'; el.dataset.i = i;
    el.innerHTML = `<img ${imgAttrs(ph.src, 'edo-' + (i + 1), Math.round(w * 2), Math.round(h * 2))} alt="${esc(ph.alt || ph.caption || 'Photo ' + (i + 1))}" style="height:${h}px" loading="lazy" draggable="false"><figcaption>${pad2(i + 1)}</figcaption>`;
    field.appendChild(el);
    tiles.push({ el, bx: (i % cols) * cw + ((i * 37) % 60) * s + cx * W, by: Math.floor(i / cols) * ch + ((i * 53) % 70) * s + cy * H });
  });
  updateField(true);
}
const mod = (a, n) => ((a % n) + n) % n;
function updateField(force) {
  if (!dragging) { ox += fvx; oy += fvy; fvx *= .94; fvy *= .94; if (Math.abs(fvx) < .05 && !reduced) ox -= .25; }
  if (!fieldInView && !force) return;
  const mx = (SX - field.clientWidth) / 2, my = (SY - field.clientHeight) / 2;
  for (const t of tiles) t.el.style.transform = `translate3d(${mod(t.bx + ox + mx, SX) - mx}px,${mod(t.by + oy + my, SY) - my}px,0)`;
}
let fpx = 0, fpy = 0;
field.addEventListener('pointerdown', e => { dragging = true; moved = 0; fpx = e.clientX; fpy = e.clientY; fvx = fvy = 0; field.classList.add('dragging'); field.setPointerCapture(e.pointerId); });
field.addEventListener('pointermove', e => {
  if (!dragging) return;
  const dx = e.clientX - fpx, dy = e.pointerType === 'touch' ? 0 : e.clientY - fpy;
  fpx = e.clientX; fpy = e.clientY; ox += dx; oy += dy; fvx = dx; fvy = dy; moved += Math.abs(dx) + Math.abs(dy);
});
const endDrag = e => {
  if (!dragging) return;
  dragging = false; field.classList.remove('dragging');
  if (moved < 6 && e.type === 'pointerup') {
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.classList && n.classList.contains('tile'));
    if (hit) openLightbox(+hit.dataset.i);
  }
};
field.addEventListener('pointerup', endDrag);
field.addEventListener('pointercancel', endDrag);
new IntersectionObserver(([en]) => { fieldInView = en.isIntersecting; }).observe(field);
/* keyboard: arrows nudge the field, Enter opens the first photo */
field.addEventListener('keydown', e => {
  const k = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[e.key];
  if (k) { e.preventDefault(); fvx = k[0] / 4; fvy = k[1] / 4; }
  if (e.key === 'Enter') openLightbox(0);
});

/* lightbox */
const lb = $('#lightbox'), lbImg = $('#lb-img'); let lbIdx = 0, lbReturn = null;
function openLightbox(i) {
  lbIdx = (i + PHOTOS.length) % PHOTOS.length;
  const ph = PHOTOS[lbIdx], seed = 'edo-' + (lbIdx + 1);
  lbImg.dataset.ph = placeholder(seed, 1600, 1100);
  lbImg.src = ph.src || lbImg.dataset.ph;
  lbImg.alt = ph.alt || ph.caption || 'Photo ' + (lbIdx + 1);
  $('#lb-no').textContent = `${pad2(lbIdx + 1)} / ${pad2(PHOTOS.length)}`;
  $('#lb-cap').textContent = ph.caption || '';
  if (!lb.classList.contains('on')) {
    lbReturn = document.activeElement;
    lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); lb.inert = false;
    setPageInert(true); lenis && lenis.stop();
    $('#lb-close').focus();
  }
}
function closeLightbox() {
  if (!lb.classList.contains('on')) return false;
  lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true'); lb.inert = true;
  setPageInert(false); lenis && lenis.start();
  lbReturn && lbReturn.focus && lbReturn.focus();
  return true;
}
$('#lb-close').onclick = closeLightbox;
$('#lb-prev').onclick = () => openLightbox(lbIdx - 1);
$('#lb-next').onclick = () => openLightbox(lbIdx + 1);

/* ================================================================
   PORTFOLIO: computer + tiny OS
   ================================================================ */
const ICONS = {
  projects: '<path d="M3 7.5A2 2 0 0 1 5 5.5h4l2 2h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  stack: '<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
  terminal: '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M7 9.5l3 2.5-3 2.5M13 15h4"/>',
  awards: '<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4 7.5 21l4.5-2.5 4.5 2.5-1.1-7.6"/>',
  github: '<path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4"/>',
  contact: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  settings: '<rect x="3" y="8" width="18" height="8" rx="4"/><circle cx="8" cy="12" r="2.2"/>',
};
const APPS = [
  { id: 'projects', name: 'Projects', tone: 'dark' },
  { id: 'stack', name: 'Tech Stack' },
  { id: 'terminal', name: 'Terminal', tone: 'dark' },
  { id: 'awards', name: 'Awards', tone: 'sage' },
  { id: 'github', name: 'GitHub', href: LINKS.github },
  { id: 'contact', name: 'Contact' },
  { id: 'settings', name: 'Settings' },
];
const ico = id => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[id]}</svg>`;

const osBody = $('#os-body'), osTitle = $('#os-title'), osBackBtn = $('#os-back');
let stack = [{ r: 'home' }], projFilter = 'All';
const tmLines = [];
const short = url => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/* 3D medallion: logo on the front, rank on the back, a stack of discs for the rim.
   Layers: .coin (pointer tilt) > .coin-sway (idle float) > .coin-flip (hover flip) */
const COIN_RIM = 9;
const coin = (c, rank, k) => `<div class="coin" style="--c:${esc(c.c)};--k:${k}" aria-hidden="true">
  <div class="coin-sway"><div class="coin-flip">
    <div class="coin-face front"><img src="${esc(c.src)}" alt=""></div>
    ${Array.from({ length: COIN_RIM }, (_, z) => `<i class="coin-rim" style="--z:${z + 1}"></i>`).join('')}
    <div class="coin-face back"><span>${rank}</span></div>
  </div></div></div>`;

const seriesBlurb = name => (typeof SERIES !== 'undefined' && SERIES[name]) || '';

/* projects index: the hovered row's cover follows the pointer */
let peekRow = null;
osBody.addEventListener('pointermove', e => {
  const list = e.target.closest('.plist');
  const peekEl = list && $('.ppeek', list);
  if (!peekEl || e.pointerType !== 'mouse') return;
  const row = e.target.closest('[data-peek]');
  if (!row) { peekEl.classList.remove('on'); peekRow = null; return; }
  if (row !== peekRow) { peekRow = row; $('img', peekEl).src = row.dataset.peek; }
  const r = list.getBoundingClientRect();
  peekEl.style.setProperty('--x', (e.clientX - r.left) + 'px');
  peekEl.style.setProperty('--y', (e.clientY - r.top) + 'px');
  peekEl.style.setProperty('--r', Math.max(-6, Math.min(6, e.movementX * .6)).toFixed(1) + 'deg');
  peekEl.classList.add('on');
});
osBody.addEventListener('pointerleave', () => { const p = $('.ppeek', osBody); p && p.classList.remove('on'); peekRow = null; });

/* awards: cards lean toward the pointer (coins tilt, the orbit scene parallaxes) */
osBody.addEventListener('pointermove', e => {
  const card = e.target.closest('[data-tilt]');
  if (!card || reduced) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
  card.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
});
osBody.addEventListener('pointerout', e => {
  const card = e.target.closest('[data-tilt]');
  if (card && !card.contains(e.relatedTarget)) { card.style.setProperty('--px', 0); card.style.setProperty('--py', 0); }
});

const ROUTES = {
  home: () => ({ title: 'Home', html: `
    <div class="banner">
      <h3>Edo Aprima,<br>portfolio</h3>
    </div>
    <div class="apps">${APPS.map(a => `<button class="app" data-app="${a.id}"><span class="app-ico ${a.tone || ''}">${ico(a.id)}</span>${a.name}</button>`).join('')}</div>` }),

  /* Projects: a series (several editions of one project) sits on top as a stack
     of prints; everything else is an index grouped by year. On hover-capable
     screens a preview of the cover follows the pointer over the index. */
  projects: () => {
    const all = PROJECTS.map((p, i) => ({ p, i }));
    const count = c => all.filter(({ p }) => c === 'All' || p.cat === c).length;
    const cats = ['All', ...new Set(PROJECTS.map(p => p.cat))];
    const list = all.filter(({ p }) => projFilter === 'All' || p.cat === projFilter);
    const seriesNames = [...new Set(list.filter(({ p }) => p.series).map(({ p }) => p.series))];
    const rest = list.filter(({ p }) => !p.series);
    const years = [...new Set(rest.map(({ p }) => p.year))].sort((a, b) => b - a);
    const series = name => {
      const eds = list.filter(({ p }) => p.series === name);
      return `<div class="series">
        <div class="series-text">
          <div class="series-k">Series · ${esc(eds[0].p.year)} · ${eds.length} editions</div>
          <h3>${esc(name)}</h3>
          <p>${esc(seriesBlurb(name))}</p>
          <div class="series-eds">${eds.map(({ p, i }) => `<button class="sed" data-project="${i}">${esc(p.edition || p.title)} <span aria-hidden="true">›</span></button>`).join('')}</div>
        </div>
        <div class="prints" style="--n:${eds.length}">${eds.map(({ p, i }, k) => `
          <button class="print" data-project="${i}" style="--k:${k - (eds.length - 1) / 2}" aria-label="${esc(p.title)}">
            <img ${imgAttrs(projectImg(p), 'proj-' + (i + 1), 640, 280)} alt="" loading="lazy"><span>${esc(p.edition || p.title)}</span>
          </button>`).join('')}</div>
      </div>`;
    };
    const row = ({ p, i }) => `
      <button class="prow" data-project="${i}" data-peek="${esc(projectImg(p))}">
        <span class="pn">${pad2(i + 1)}</span>
        <img class="pthumb" ${imgAttrs(projectImg(p), 'proj-' + (i + 1), 200, 136)} alt="" loading="lazy">
        <span class="pt"><b>${esc(p.title)}</b><small>${esc(p.tech.slice(0, 3).join(' · '))}</small></span>
        <span class="pc">${esc(p.cat)}</span>
        <span class="chev" aria-hidden="true">↗</span>
      </button>`;
    return { title: 'Projects', html: `
      <div class="chips" role="group" aria-label="Filter projects">${cats.map(c => `<button class="chip${c === projFilter ? ' on' : ''}" data-filter="${esc(c)}" aria-pressed="${c === projFilter}">${esc(c)}<span>${count(c)}</span></button>`).join('')}</div>
      ${seriesNames.map(series).join('')}
      <div class="plist">${years.map(y => {
        const rows = rest.filter(({ p }) => p.year === y);
        return `<section class="pyear"><h4><span>${esc(y)}</span><small>${rows.length} project${rows.length > 1 ? 's' : ''}</small></h4>${rows.map(row).join('')}</section>`;
      }).join('')}<div class="ppeek" aria-hidden="true"><img alt=""></div></div>` };
  },

  project: i => {
    const p = PROJECTS[i];
    const eds = p.series ? PROJECTS.map((q, j) => ({ q, j })).filter(({ q }) => q.series === p.series) : [];
    return { title: p.series || p.title, html: `<div class="detail">
      ${eds.length ? `<div class="eds" role="group" aria-label="${esc(p.series)} editions">${eds.map(({ q, j }) => `<button class="ed${j === i ? ' on' : ''}" data-project="${j}" aria-pressed="${j === i}">${esc(q.edition || q.title)}</button>`).join('')}</div>` : ''}
      <img class="cover" ${imgAttrs(projectImg(p), 'proj-' + (i + 1), 1400, 700)} alt="${esc(p.title)} screenshot">
      <div class="dhead"><span class="pn">${pad2(i + 1)}</span><h3>${esc(p.title)}</h3></div>
      <p class="dsum">${esc(p.summary)}</p>
      <dl class="spec">
        <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>Type</dt><dd>${esc(p.cat)}</dd></div>
        <div class="wide"><dt>Stack</dt><dd class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</dd></div>
      </dl>
      <h4>What I built</h4><ol class="hl-list">${p.highlights.map(f => `<li>${esc(f)}</li>`).join('')}</ol>
      <div class="links">${p.links.map(l => `<a class="obtn" href="${esc(l.url)}" ${ext}>${esc(l.label)} ↗</a>`).join('')}
        <button class="obtn ghost" data-project="${(i + 1) % PROJECTS.length}">Next: ${esc(PROJECTS[(i + 1) % PROJECTS.length].title)} ›</button></div>
    </div>` };
  },

  stack: () => ({ title: 'Tech Stack', html: Object.entries(STACK).map(([k, v]) =>
    `<div class="group"><h4>${esc(k)}</h4><div class="tags">${v.map(t => `<span>${esc(t)}</span>`).join('')}</div></div>`).join('') }),

  awards: () => ({ title: 'Awards', html: `<div class="awards">${AWARDS.map((a, i) => {
    const rank = `${esc(a.rank)}${a.suffix ? `<sup>${esc(a.suffix)}</sup>` : ''}`;
    const text = `<div class="award-top"><span>${esc(a.kind)}</span><span>${esc(a.year)}</span></div>
      <div class="award-rank">${rank}</div><b>${esc(a.title)}</b><small>${esc(a.org)}</small>`;
    if (i === 0) return `<div class="award feat" data-tilt>
      <div class="award-text">${text}</div>
      <div class="orbit-scene" aria-hidden="true">
        <div class="stars s1"></div><div class="stars s2"></div>
        <div class="orbit-tilt">
          <div class="ring r1"><i class="planet"></i></div>
          <div class="ring r2"><i class="moon"></i></div>
        </div>
        ${a.logo ? `<img class="orbit-logo" src="${esc(a.logo)}" alt="">` : ''}
      </div></div>`;
    const coins = (a.coins || []).map((c, k) => coin(c, rank, k)).join('');
    return `<div class="award" data-tilt><div class="coins">${coins}</div>${text}</div>`;
  }).join('')}</div>` }),

  contact: () => ({ title: 'Contact', html: `<div>
    <div class="kv"><span class="y">Email</span><a href="mailto:${esc(LINKS.email)}">${esc(LINKS.email)}</a></div>
    <div class="kv"><span class="y">LinkedIn</span><a href="${esc(LINKS.linkedin)}" ${ext}>${esc(short(LINKS.linkedin))} ↗</a></div>
    <div class="kv"><span class="y">GitHub</span><a href="${esc(LINKS.github)}" ${ext}>${esc(short(LINKS.github))} ↗</a></div>
    <div class="kv"><span class="y">Instagram</span><a href="${esc(LINKS.instagram)}" ${ext}>${esc(short(LINKS.instagram))} ↗</a></div></div>` }),

  settings: () => ({ title: 'Settings', html: `
    <div class="setting"><span id="dm-label">Dark mode</span><button class="switch${isDark() ? ' on' : ''}" data-toggle-theme role="switch" aria-checked="${isDark()}" aria-labelledby="dm-label"></button></div>
    <div class="setting"><span>Leave the computer</span><button class="obtn ghost" data-exit>Back to personal site</button></div>` }),

  terminal: () => ({ title: 'Terminal', cls: 'tm', html: `<div class="tm-out" id="tm-out" aria-live="polite">${tmLines.join('')}</div>
    <form class="tm-form" id="tm-form"><span aria-hidden="true">edo@os:~$</span><input id="tm-in" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal input"></form>` }),
};

function renderOS(dir = 1) {
  const top = stack[stack.length - 1];
  const view = ROUTES[top.r](top.arg);
  osTitle.textContent = view.title;
  osBackBtn.hidden = stack.length < 2;
  osBody.className = 'os-body ' + (view.cls || '');
  osBody.innerHTML = view.html;
  void osBody.offsetWidth;
  if (dir) osBody.classList.add(dir > 0 ? 'enter' : 'enter-back');
  osBody.scrollTop = 0;
  if (top.r === 'terminal') {
    if (!tmLines.length) tmPrint('edo.os terminal. type <span class="p">help</span> to list commands.');
    setTimeout(() => $('#tm-in') && $('#tm-in').focus(), 60);
  } else if (pfOpen && dir) focusOS();
}
const osGo = (r, arg) => { stack.push({ r, arg }); renderOS(1); };
const osBack = () => { if (stack.length > 1) { stack.pop(); renderOS(-1); } };
const osHome = () => { if (stack.length > 1) { stack = [{ r: 'home' }]; renderOS(-1); } };

osBody.addEventListener('click', e => {
  const app = e.target.closest('[data-app]');
  if (app) { const a = APPS.find(x => x.id === app.dataset.app); return a.href ? open(a.href, '_blank', 'noopener') : osGo(a.id); }
  const pr = e.target.closest('[data-project]');
  if (pr) {
    const i = +pr.dataset.project, top = stack[stack.length - 1];
    if (top.r === 'project') { stack[stack.length - 1] = { r: 'project', arg: i }; return renderOS(1); }
    return osGo('project', i);
  }
  const f = e.target.closest('[data-filter]');
  if (f) { projFilter = f.dataset.filter; renderOS(0); const on = $('.chip.on', osBody); on && on.focus(); return; }
  const sw = e.target.closest('[data-toggle-theme]');
  if (sw) { setTheme(isDark() ? 'light' : 'dark'); sw.classList.toggle('on', isDark()); sw.setAttribute('aria-checked', isDark()); }
  if (e.target.closest('[data-exit]')) closePortfolio();
  if (e.target.closest('.os-body.tm') && !e.target.closest('a')) $('#tm-in') && $('#tm-in').focus();
});
osBackBtn.onclick = osBack;
$('#os-nav-back').onclick = osBack;

/* Hero computer: a static copy of the home screen sits under the lock screen,
   so hovering "wakes" the computer and the click zooms into the same view. */
$('#peek-home').innerHTML = `<div class="os">
  <div class="os-status"><span class="js-os-clock"></span></div>
  <div class="os-head"><h2>Home</h2></div>
  <div class="os-body">${ROUTES.home().html.replace(/<button/g, '<span').replace(/<\/button>/g, '</span>')}</div>
  <div class="os-nav"></div></div>`;
tick();
/* parallax: the computer slides out to the right as the hero scrolls away */
const peek = $('#mini-device');
function updatePeek() {
  const y = scrollY;
  if (y < innerHeight * 1.2) peek.style.setProperty('--px', (y * 0.18).toFixed(1) + 'px');   // drifts right
}

/* ================================================================
   PIXEL ROBOT: lives on the hero lock screen.
   Walks, idles, blinks, looks around. Hover: turns to the cursor and
   waves before the screen unlocks. 23:00–06:00 Bandung time: sleeps.
   ================================================================ */
const bot = (() => {
  const cv = $('#bot');
  if (!cv) return { update() {} };
  const ctx = cv.getContext('2d');
  const screenEl = cv.closest('.screen');

  /* 12 x 14 sprite parts. k = body, e = eye, a = antenna light */
  const HEAD = ['.....a......', '.....k......', '..kkkkkkkk..', '.kkkkkkkkkk.'];
  const EYES = { 0: '.kkeekkeekk.', 1: '.kkkeekkeek.', '-1': '.keekkeekkk.' };
  const LEGS = {
    idle: ['...kk..kk...', '...kk..kk...'],
    a:    ['...kk..kk...', '..kk....kk..'],
    b:    ['...kk..kk...', '...kk..kk...'],
    sit:  ['..kkkkkkkk..', '............'],
  };
  function sprite({ look = 0, closed = false, legs = 'idle', arm = 0 }) {
    const eye = EYES[look];
    const rows = [...HEAD, closed ? '.kkkkkkkkkk.' : eye, eye, '.kkkkkkkkkk.',
      '..kkkkkkkk..', '...kkkkkk...', '.k.kkkkkk.k.', '.k.kkkkkk.k.', '...kkkkkk...', ...LEGS[legs]];
    if (arm === 1) { rows[9] = '.k.kkkkkkkkk'; rows[10] = '.k.kkkkkk...'; }                       // arm out
    if (arm === 2) { rows[7] = '..kkkkkkkk.k'; rows[8] = '...kkkkkk..k'; rows[9] = '.k.kkkkkkkkk'; rows[10] = '.k.kkkkkk...'; } // arm up
    return rows;
  }

  let S = 4, W = 0, H = 0, dpr = 1, ink = '#151515', bg = '#F3F3F1', colT = 0, last = 0;
  const b = { x: 60, dir: 1, mode: 'walk', until: -1, step: 0, stepT: 0, blinkAt: 2000, look: 0, arm: 1, armT: 0, zs: [], zT: 0 };
  let hover = false, hoverX = 0, visible = true;

  function size() {
    S = Math.max(3, Math.round(screenEl.clientWidth / 170));
    cv.style.height = S * 22 + 'px';
    const r = cv.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    b.x = Math.min(Math.max(b.x, S * 4), Math.max(S * 4, W - S * 16));
  }
  const fHour = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Asia/Jakarta' });
  const hourBdg = () => +fHour.format(new Date());
  const rnd = (a, z) => a + Math.random() * (z - a);

  function think(t) {
    const h = hourBdg();
    if (h >= 23 || h < 6) { b.mode = 'sleep'; return; }
    if (hover) { b.mode = 'wave'; return; }
    if (b.until < 0) b.until = t + rnd(3000, 6000);            // first walk
    if (b.mode === 'wave' || b.mode === 'sleep') { b.mode = 'idle'; b.until = t + 1200; }
    if (t > b.until) {
      if (b.mode === 'walk') { b.mode = 'idle'; b.until = t + rnd(1500, 3500); b.look = [0, 1, -1][Math.floor(rnd(0, 3))]; }
      else { b.mode = 'walk'; b.until = t + rnd(3000, 7000); b.dir = Math.random() < .5 ? -1 : 1; b.look = 0; }
    }
  }

  function step(t, dt) {
    think(t);
    const minX = S * 4, maxX = W - S * 16;
    if (b.mode === 'walk') {
      b.x += b.dir * S * 7 * dt;
      if (b.x < minX) { b.x = minX; b.dir = 1; }
      if (b.x > maxX) { b.x = maxX; b.dir = -1; }
      if (t - b.stepT > 200) { b.step ^= 1; b.stepT = t; }
    }
    if (b.mode === 'wave') {
      const cx = b.x + S * 6;
      b.dir = hoverX < cx ? -1 : 1;
      if (t - b.armT > 260) { b.arm = b.arm === 1 ? 2 : 1; b.armT = t; }
    }
    if (b.mode === 'sleep' && t - b.zT > 1100) { b.zs.push({ x: b.x + S * 11, y: H - S * 13, a: 1 }); b.zT = t; }
    b.zs.forEach(z => { z.y -= S * 2.2 * dt; z.x += S * .8 * dt; z.a -= .32 * dt; });
    b.zs = b.zs.filter(z => z.a > 0);
  }

  function draw(t) {
    if (t - colT > 500) {
      const cs = getComputedStyle(document.documentElement);
      ink = cs.getPropertyValue('--os-ink').trim() || ink;
      bg = cs.getPropertyValue('--os-bg-2').trim() || bg;
      colT = t;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const blink = t > b.blinkAt && t < b.blinkAt + 140;
    if (t > b.blinkAt + 140) b.blinkAt = t + rnd(2200, 5000);
    const sleeping = b.mode === 'sleep';
    let rows = sprite({
      look: b.mode === 'idle' ? b.look : b.mode === 'walk' ? 1 : 0,   // walking: looks ahead
      closed: blink || sleeping,
      legs: sleeping ? 'sit' : b.mode === 'walk' ? (b.step ? 'a' : 'b') : 'idle',
      arm: b.mode === 'wave' ? b.arm : 0,
    });
    if (b.dir < 0) rows = rows.map(r => [...r].reverse().join(''));
    const px = Math.round(b.x / S) * S;
    const py = H - S * 14 + (sleeping ? S : 0);
    const lightOn = (t % 1400) < 700;
    /* draw in device pixels, snapped, so no seams appear between cells at 125%/150% scaling */
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const D = v => Math.round(v * dpr);
    rows.forEach((row, y) => [...row].forEach((c, x) => {
      if (c === '.') return;
      ctx.fillStyle = c === 'e' ? bg : c === 'a' ? (lightOn && !sleeping ? '#3BB273' : ink) : ink;
      const x0 = D(px + x * S), y0 = D(py + y * S);
      ctx.fillRect(x0, y0, D(px + (x + 1) * S) - x0, D(py + (y + 1) * S) - y0);
    }));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = ink;
    ctx.font = `${S * 3}px "Departure Mono", monospace`;
    b.zs.forEach(z => { ctx.globalAlpha = Math.max(0, z.a); ctx.fillText('z', z.x, z.y); });
    ctx.globalAlpha = 1;
  }

  const host = $('#mini-device');
  host.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  host.addEventListener('pointerleave', () => { hover = false; });
  host.addEventListener('pointermove', e => { hoverX = e.clientX - cv.getBoundingClientRect().left; });
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(host);
  let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(size, 150); });
  size();
  if (reduced) { draw(0); return { update() {} }; }

  return {
    update(t) {
      const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
      if (!visible || pfOpen || document.hidden) return;
      step(t, dt); draw(t);
    },
  };
})();
$('#os-nav-home').onclick = osHome;

/* terminal (trimmed port of the old terminal site) */
function tmPrint(html, cls = '') {
  tmLines.push(`<div class="${cls}">${html}</div>`);
  const out = $('#tm-out'); if (out) { out.insertAdjacentHTML('beforeend', tmLines[tmLines.length - 1]); osBody.scrollTop = osBody.scrollHeight; }
}
const CMDS = {
  help: () => 'ls            list projects\nopen &lt;n&gt;      open project n\nwhoami        about me\nstack         tech stack\nawards        awards\ncontact       how to reach me\nclear         clear screen\nexit          back to home',
  ls: () => PROJECTS.map((p, i) => `${pad2(i + 1)}  ${esc(p.title)}`).join('\n'),
  open: a => { const n = parseInt(a, 10); if (!PROJECTS[n - 1]) return 'usage: open &lt;1-' + PROJECTS.length + '&gt;'; setTimeout(() => osGo('project', n - 1), 200); return 'opening ' + esc(PROJECTS[n - 1].title) + '…'; },
  whoami: () => 'Muhammad Edo Raduputu Aprima\nInformatics @ ITB\nFullstack Developer Intern @ XLSMART\nResearch Software Engineer Intern @ Nakayama ITB de Labo',
  stack: () => Object.entries(STACK).map(([k, v]) => `${esc(k.padEnd(21))}${esc(v.join(', '))}`).join('\n'),
  awards: () => AWARDS.map(a => `${esc(a.year)}  ${esc(a.rank + (a.suffix || ''))} · ${esc(a.title)}`).join('\n'),
  contact: () => esc(LINKS.email),
  clear: () => { tmLines.length = 0; $('#tm-out').innerHTML = ''; return ''; },
  exit: () => { setTimeout(osHome, 150); return ''; },
  sudo: () => 'permission denied. nice try though.',
};
const tmHistory = []; let tmHi = 0;
osBody.addEventListener('submit', e => {
  if (e.target.id !== 'tm-form') return;
  e.preventDefault();
  const inp = $('#tm-in'), raw = inp.value.trim(); inp.value = '';
  if (!raw) return;
  tmHistory.push(raw); tmHi = tmHistory.length;
  tmPrint(`<span class="p">edo@os:~$</span> ${esc(raw)}`);
  const [c, ...a] = raw.split(/\s+/);
  const fn = Object.hasOwn(CMDS, c.toLowerCase()) ? CMDS[c.toLowerCase()] : null;
  const out = fn ? fn(a.join(' ')) : `command not found: ${esc(c)}. try help`;
  if (out) tmPrint(out, fn ? '' : 'e');
});
osBody.addEventListener('keydown', e => {
  if (e.target.id !== 'tm-in' || !tmHistory.length) return;
  if (e.key === 'ArrowUp') tmHi = Math.max(0, tmHi - 1);
  else if (e.key === 'ArrowDown') tmHi = Math.min(tmHistory.length, tmHi + 1);
  else return;
  e.preventDefault();
  e.target.value = tmHistory[tmHi] || '';
});

/* page inert helper: background is not focusable while an overlay is open */
const pageParts = () => [$('header'), $('main'), $('footer')];
const setPageInert = on => pageParts().forEach(el => { el.inert = on; });

/* open / close with a FLIP zoom from the small computer */
const pf = $('#pf'), big = $('#big-device'), mini = $('#mini-device');
let pfOpen = false;
pf.inert = true; lb.inert = true;
const onScreen = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
function flipFrom() {
  const a = mini.getBoundingClientRect(), b = big.getBoundingClientRect();
  return `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})`;
}
/* focus the screen itself so Tab continues inside it (no ring on the first app) */
function focusOS() { osBody.focus({ preventScroll: true }); }
function openPortfolio(animate = true) {
  if (pfOpen) return;
  pfOpen = true;
  if (stack.length === 1) renderOS(0);
  pf.classList.add('on'); pf.setAttribute('aria-hidden', 'false'); pf.inert = false;
  setPageInert(true);
  lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden';
  document.title = 'Portfolio · Edo Aprima';
  if (location.hash !== '#portfolio') history.pushState(null, '', '#portfolio');
  if (!animate || reduced || !onScreen(mini)) { pf.classList.add('show'); big.style.transform = ''; focusOS(); return; }
  big.style.transition = 'none';
  big.style.transform = flipFrom();
  mini.style.visibility = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    big.style.transition = 'transform 1.1s cubic-bezier(.76,0,.24,1)';
    big.style.transform = 'none';
    pf.classList.add('show');
    setTimeout(focusOS, 1100);
  }));
}
function closePortfolio() {
  if (!pfOpen) return;
  pfOpen = false;
  document.title = 'Edo Aprima, Software Engineer';
  if (location.hash === '#portfolio') history.pushState(null, '', location.pathname + location.search);
  const done = () => {
    pf.classList.remove('on'); pf.setAttribute('aria-hidden', 'true'); pf.inert = true;
    setPageInert(false);
    mini.style.visibility = ''; big.style.transition = 'none'; big.style.transform = '';
    document.documentElement.style.overflow = ''; lenis && lenis.start();
    mini.focus({ preventScroll: true });
  };
  pf.classList.remove('show');
  if (reduced || !onScreen(mini)) return done();
  big.style.transition = 'transform .9s cubic-bezier(.76,0,.24,1)';
  big.style.transform = flipFrom();
  setTimeout(done, 900);
}
$('#pf-close').onclick = closePortfolio;
addEventListener('popstate', () => { location.hash === '#portfolio' ? openPortfolio(false) : closePortfolio(); });

/* ================================================================
   CURSOR (dot)
   ================================================================ */
const cursor = $('#cursor'), cLabel = $('#c-label');
let mx = -100, my = -100, cx = -100, cy = -100;
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) document.documentElement.classList.add('has-cursor');
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX; my = e.clientY; } });
document.addEventListener('pointerover', e => {
  const lab = e.target.closest('[data-label]');
  const link = e.target.closest('a, button, input');
  const labelled = lab && !(link && lab.contains(link) && link !== lab);
  cursor.classList.toggle('labelled', !!labelled && !pfOpen);
  cursor.classList.toggle('big', !!labelled && !pfOpen && lab.dataset.cursor === 'big');
  cursor.classList.toggle('link', !!link && !labelled);
  cLabel.textContent = labelled ? lab.dataset.label : '';
});
document.documentElement.addEventListener('mouseleave', () => { mx = my = -100; });

/* ================================================================
   SCROLL, REVEAL, KEYS, INTRO
   ================================================================ */
let lenis = null;
function frame(t) {
  if (lenis) lenis.raf(t);
  cx = lerp(cx, mx, .25); cy = lerp(cy, my, .25);
  cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
  cursor.classList.toggle('flip', cx > innerWidth - 170);   // keep side labels on-screen
  updateField();
  if (!pfOpen) updatePeek();
  bot.update(t);
  updatePop();
  requestAnimationFrame(frame);
}

const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add(en.target.matches('svg') ? 'draw' : 'in');
  io.unobserve(en.target);
}), { rootMargin: '0px 0px -10% 0px' });

addEventListener('keydown', e => {
  if (lb.classList.contains('on')) {
    if (e.key === 'ArrowLeft') openLightbox(lbIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(lbIdx + 1);
  }
  if (e.key !== 'Escape') return;
  if (!closeLightbox()) closePortfolio();
});

function start() {
  if (window.Lenis && !reduced) lenis = new Lenis({ lerp: .1 });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href');
    if (id === '#portfolio') { e.preventDefault(); return openPortfolio(true); }
    if (id.length < 2) return e.preventDefault();
    const el = $(id); if (!el) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(el, { offset: -20, duration: 1.4 }) : el.scrollIntoView({ behavior: 'smooth' });
    el.focus({ preventScroll: true });
  });
  buildField();
  let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(buildField, 150); });
  $$('.rv').forEach(el => io.observe(el));
  requestAnimationFrame(frame);

  // intro: draw the signature, then lift the curtain (once per browser session)
  const intro = $('#intro');
  const goHash = () => { if (location.hash === '#portfolio') openPortfolio(false); };
  const seen = sessionStorage.getItem('introSeen');
  if (reduced || seen || params.has('nointro')) { intro.remove(); goHash(); return; }
  sessionStorage.setItem('introSeen', '1');
  lenis && lenis.stop();
  $('.sig', intro).classList.add('draw');
  const reveal = () => {
    intro.classList.add('out'); setTimeout(() => intro.remove(), 1000);
    lenis && lenis.start(); goHash();
  };
  const t = setTimeout(reveal, (sigTotal + 0.9) * 1000);
  intro.addEventListener('click', () => { clearTimeout(t); reveal(); }, { once: true });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
