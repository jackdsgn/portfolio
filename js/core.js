/* Núcleo compartilhado pela home e pela página de projetos:
   logo JACK, scroll suave, cursor, botões magnéticos, vídeos e a ficha do case. */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const isMobile = () => innerWidth <= 760;
const G = window.gsap || null;
const ST = G && window.ScrollTrigger;
if (ST) G.registerPlugin(ST);
const P = window.PROFILE, PROJECTS = window.PROJECTS;
const med = (p, f) => `media/${p.slug}/${f}`;
const cliente = PROJECTS.filter((p) => !p.pessoal);
const pessoal = PROJECTS.filter((p) => p.pessoal);

/* ---------- Logo JACK (a mesma do site de motion) ---------- */
const JACK = { j: 'M8.27043 40.2349C6.5521 40.2349 4.97654 39.8779 3.53355 39.1691C2.09055 38.4552 0.912705 37.4506 0 36.1553L4.51763 31.4434C4.99183 32.0655 5.50173 32.5398 6.05241 32.8662C6.60309 33.1925 7.18436 33.3608 7.80643 33.3608C8.71914 33.3608 9.42279 33.1211 9.91738 32.6367C10.412 32.1522 10.6567 31.4383 10.6567 30.4847V0H17.4485V31.3057C17.4485 34.1359 16.6429 36.3338 15.0367 37.8942C13.4305 39.4547 11.1768 40.2349 8.27043 40.2349Z', a: 'M31.7152 0H26.9478L17.4485 39.8219H24.1842L25.1733 34.7989L26.8152 26.4918L29.3341 13.7176L31.8529 26.4918L33.505 34.8805L34.484 39.8219H41.2196L31.7152 0Z', c: 'M38.9097 20.3926C38.9097 7.41443 48.7812 0.00488281 60.4883 0.00488281C66.7803 0.00488281 71.3948 2.55462 74.5817 5.66021L71.3184 9.88258C68.1315 7.17475 64.7918 5.50212 60.7279 5.50212C51.8099 5.50212 45.681 11.4736 45.681 20.3926C45.681 29.3116 51.7334 35.125 60.5699 35.125C65.3475 35.125 69.3298 32.973 72.5115 30.2652L75.4587 34.5641C71.1603 38.3887 65.8268 40.6172 60.0906 40.6172C47.9857 40.6172 38.9097 33.2127 38.9097 20.3926Z', k: 'M77.7532 40.026V0.204102H84.5449V40.0311H77.7532V40.026ZM83.1478 33.7026V21.6219L90.8982 0.204102H98.5669L83.1478 33.7026ZM92.3769 40.026L87.4921 24.2584L85.6412 18.2767L90.2965 14.1971L99.8264 40.026H92.3769Z M87.4922 24.2632L84.5451 40.0257L83.1479 28.6691L87.4922 24.2632Z' };
let jkN = 0;
function jackSVG() {
  const id = 'jk' + jkN++;
  return `<svg class="jack" viewBox="-2 -4 104 49" fill="currentColor" aria-hidden="true"><defs><clipPath id="${id}"><rect x="-60" y="-1" width="220" height="42.5"/></clipPath></defs><g class="all"><g clip-path="url(#${id})"><path class="j" d="${JACK.j}"/><path class="a" d="${JACK.a}"/><path class="c" d="${JACK.c}"/></g><path class="k" d="${JACK.k}"/></g></svg>`;
}
function jackTimeline(svg, { loop = true, onFull } = {}) {
  const q = (s) => svg.querySelector(s), J = q('.j'), A = q('.a'), C = q('.c'), K = q('.k'), ALL = q('.all');
  const tl = G.timeline({ repeat: loop ? -1 : 0 });
  tl.set([J, A, C], { y: 46, x: 0 }).set(ALL, { x: 0 }).set(K, { x: -38.8, scale: 0, rotation: -180, transformOrigin: '50% 50%' })
    .to(K, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.7)' })
    .to(K, { x: 0, duration: 0.8, ease: 'expo.inOut' }, '+=.05')
    .to([J, A, C], { y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.13 }, '-=.45')
    .addLabel('full');
  if (onFull) tl.call(onFull, null, 'full+=.35');
  if (!loop) return tl;
  tl.to({}, { duration: 2.4 })
    .to([C, A], { y: 46, duration: 0.5, ease: 'expo.in', stagger: 0.08 })
    .to(K, { x: -57.3, duration: 0.8, ease: 'expo.inOut' }, '-=.15')
    .to({}, { duration: 2 })
    .to(J, { y: 46, duration: 0.45, ease: 'expo.in' })
    .to(K, { scale: 0, rotation: 180, duration: 0.5, ease: 'back.in(1.7)' }, '<.05')
    .to({}, { duration: 0.35 });
  return tl;
}
$$('#navLogo, #footLogo, #loaderLogo').forEach((el) => { el.innerHTML = jackSVG(); });
/* a logo do topo monta uma vez e repete a montagem quando o mouse passa por ela */
function playNavLogo() {
  const svg = $('#navLogo svg'); if (!svg || !G || reduce) return;
  const tl = jackTimeline(svg, { loop: false });
  $('#navLogo').addEventListener('pointerenter', () => { if (!tl.isActive()) tl.restart(); });
}
function watchFootLogo() {
  const svg = $('#footLogo svg'); if (!svg || !G || reduce) return;
  const ft = jackTimeline(svg); ft.pause(0);
  new IntersectionObserver((es) => (es[0].isIntersecting ? ft.play() : ft.pause())).observe($('#footLogo'));
}

/* ---------- Scroll suave ---------- */
let lenis = null;
function startLenis() {
  if (reduce || !window.Lenis || lenis) return;
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  if (ST) lenis.on('scroll', ST.update);
  if (G) { G.ticker.add((t) => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
  else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const navH = () => ($('#nav') ? $('#nav').offsetHeight : 0);
function goTo(target) {
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY - navH() + 1;
  if (lenis) lenis.scrollTo(y, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href').slice(1);
  const el = id === 'topo' ? 0 : document.getElementById(id);
  if (el === null) return;
  e.preventDefault();
  goTo(el);
  if (el && id !== 'topo') { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
});

/* ---------- Cursor ---------- */
const mouse = { x: innerWidth / 2, y: innerHeight / 2, on: false };
const cursor = $('#cursor'), ring = $('.cursor-ring'), dot = $('.cursor-dot'), cLabel = $('#cursorLabel');
const rp = { x: mouse.x, y: mouse.y };
if (fine && !reduce && cursor) {
  document.body.classList.add('has-cursor');
  addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; });
  document.addEventListener('pointerleave', () => { mouse.on = false; });
  addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  addEventListener('pointerup', () => cursor.classList.remove('is-down'));
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor],a,button');
    cursor.classList.toggle('is-label', !!(t && t.dataset.cursor));
    cursor.classList.toggle('is-hover', !!t && !t.dataset.cursor);
    if (t && t.dataset.cursor) cLabel.textContent = t.dataset.cursor;
  });
} else if (fine) addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; });
function drawCursor() {
  if (!cursor || !document.body.classList.contains('has-cursor')) return;
  rp.x = lerp(rp.x, mouse.x, 0.2); rp.y = lerp(rp.y, mouse.y, 0.2);
  dot.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
  ring.style.transform = `translate(${rp.x}px,${rp.y}px)`;
  cursor.style.opacity = mouse.on ? 1 : 0;
}
const tickers = [drawCursor];
const onTick = (f) => tickers.push(f);
if (G) G.ticker.add(() => tickers.forEach((f) => f())); else { const loop = () => { tickers.forEach((f) => f()); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }

/* ---------- Botões magnéticos ---------- */
if (fine && !reduce && G) {
  document.addEventListener('pointermove', (e) => {
    const m = e.target.closest('[data-magnetic]');
    $$('[data-magnetic].is-mag').forEach((el) => { if (el !== m) { el.classList.remove('is-mag'); G.to(el, { x: 0, y: 0, duration: 0.8, ease: 'expo.out' }); } });
    if (!m) return;
    m.classList.add('is-mag');
    const r = m.getBoundingClientRect();
    G.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.6, ease: 'expo.out' });
  });
}

/* ---------- Vídeos: carregam perto da tela, tocam só visíveis, na metade da velocidade ---------- */
const vio = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target;
  if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!reduce) v.play().catch(() => {}); }
  else v.pause();
}), { rootMargin: '200px 0px' });
const LOOP_RATE = 0.5; // as prévias são gravações de 5 s que rolam o site inteiro
document.addEventListener('play', (e) => {
  const v = e.target;
  if (v.tagName === 'VIDEO' && v.dataset.rate !== '1' && v.playbackRate !== LOOP_RATE) { v.defaultPlaybackRate = LOOP_RATE; v.playbackRate = LOOP_RATE; }
}, true);
const watchVideos = (root) => $$('video[data-src]', root).forEach((v) => vio.observe(v));

function countUp(el) {
  const raw = el.dataset.count, m = raw.match(/^(\d+)(.*)$/);
  if (!m || !G || reduce) return;
  const o = { v: 0 }, end = +m[1];
  G.to(o, { v: end, duration: 1.6, ease: 'expo.out', onUpdate: () => { el.textContent = Math.round(o.v) + m[2]; } });
}

/* ---------- Ficha do case ---------- */
const sheet = $('#sheet'), sheetBody = $('#sheetBody'), sheetScroll = $('#sheetScroll');
let sheetOpen = null, lastFocus = null;
const factsHTML = (fs) => fs.map((f) => `<div class="fact"><b data-count="${esc(f.v)}">${esc(f.v)}</b><span>${esc(f.k)}</span></div>`).join('');
function sheetHTML(p) {
  const list = p.pessoal ? pessoal : cliente, i = list.indexOf(p);
  const next = list[(i + 1) % list.length];
  const shots = Array.from({ length: p.m.fotos }, (_, k) => `<img src="${med(p, `shot-${k + 1}.webp`)}" alt="Tela ${k + 1} de ${esc(p.titulo)}" loading="lazy">`).join('');
  const gallery = p.m.tall || p.m.mobile ? `<div class="s-gallery">
      ${p.m.tall ? `<div class="s-tall-box"><div class="s-tall" id="sTall"><img src="${med(p, 'tall.webp')}" alt="Página inteira de ${esc(p.titulo)}" loading="lazy"></div>
        <button type="button" class="btn btn-sm s-tall-more" aria-expanded="false" aria-controls="sTall">Ver a página inteira <span class="arr" aria-hidden="true">↓</span></button></div>` : ''}
      ${p.m.mobile ? `<div class="s-phone"><img src="${med(p, 'mobile.webp')}" alt="${esc(p.titulo)} no celular" loading="lazy"></div>` : ''}
    </div>` : '';
  return `
    <p class="s-meta"><b>${p.pessoal ? 'Projeto pessoal' : 'Projeto'} ${String(i + 1).padStart(2, '0')}/${String(list.length).padStart(2, '0')}</b><span>${p.ano}</span><span>${esc(p.tipo)}</span></p>
    <h2 class="s-title" id="sheetTitle"><span class="ht-line"><span class="rise">${esc(p.titulo)}</span></span></h2>
    <figure class="s-cover">${p.m.loop ? `<video muted loop playsinline autoplay poster="${med(p, 'cover.webp')}" src="${med(p, 'loop.mp4')}" aria-label="Prévia em vídeo de ${esc(p.titulo)}"></video>` : `<img src="${med(p, 'cover.webp')}" alt="Tela principal de ${esc(p.titulo)}">`}</figure>
    <p class="s-lede">${esc(p.impacto || p.resumo)}</p>
    ${p.impacto ? `<p class="s-sum">${esc(p.resumo)}</p>` : ''}
    <dl class="s-table">
      <div><dt>Cliente</dt><dd>${esc(p.cliente)}</dd></div>
      <div><dt>Ano</dt><dd>${p.ano}</dd></div>
      <div><dt>Papel</dt><dd>${p.papel.map(esc).join(', ')}</dd></div>
      <div><dt>Ferramentas</dt><dd>${p.stack.map(esc).join(', ')}</dd></div>
    </dl>
    ${p.fatos ? `<div class="s-facts">${factsHTML(p.fatos)}</div>` : ''}
    ${p.blocos ? `<div class="s-blocks">${p.blocos.map((b) => `<section class="s-block"><h3>${esc(b.t)}</h3><p>${esc(b.p)}</p></section>`).join('')}</div>` : ''}
    ${gallery}
    ${shots ? `<div class="s-shots">${shots}</div>` : ''}
    ${p.nota ? `<p class="s-note">${esc(p.nota)}</p>` : ''}
    ${p.link ? `<div class="s-actions"><a class="btn btn-lime" href="${esc(p.link.url)}" target="_blank" rel="noopener" data-magnetic>${esc(p.link.rotulo)} <span class="arr" aria-hidden="true">↗</span></a></div>` : ''}
    <button type="button" class="s-next" data-next="${next.slug}" data-cursor="Próximo"><small>Próximo projeto</small><span>${esc(next.titulo)} →</span></button>`;
}
function openSheet(slug) {
  const p = PROJECTS.find((x) => x.slug === slug); if (!p || !sheet) return;
  const swap = !!sheetOpen;
  if (!swap) lastFocus = document.activeElement;
  sheetOpen = slug;
  const fill = () => {
    sheetBody.innerHTML = sheetHTML(p);
    sheetScroll.scrollTop = 0;
    if (reduce) $$('video', sheetBody).forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });
    if (G && !reduce) {
      G.from($('.s-title .rise', sheetBody), { yPercent: 105, duration: 1.1, ease: 'expo.out', delay: swap ? 0 : 0.35 });
      G.from($$('.s-meta, .s-cover, .s-lede, .s-sum, .s-table', sheetBody), { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.07, delay: swap ? 0.1 : 0.45 });
      $$('[data-count]', sheetBody).forEach((el) => setTimeout(() => countUp(el), 700));
    }
  };
  try { history.replaceState(null, '', '#' + slug); } catch {}
  if (swap) {
    if (G && !reduce) G.to(sheetBody, { opacity: 0, y: -30, duration: 0.35, ease: 'power2.in', onComplete: () => { fill(); G.fromTo(sheetBody, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out' }); } });
    else fill();
    return;
  }
  fill();
  sheet.hidden = false; lenis && lenis.stop();
  document.documentElement.style.overflow = 'hidden';
  document.dispatchEvent(new CustomEvent('sheet', { detail: true }));
  $('#closeSheet').focus({ preventScroll: true });
  if (G && !reduce) G.fromTo(sheet, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' });
}
function closeSheet() {
  if (!sheetOpen) return;
  sheetOpen = null;
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  const done = () => {
    sheet.hidden = true; sheetBody.innerHTML = ''; document.documentElement.style.overflow = ''; lenis && lenis.start();
    document.dispatchEvent(new CustomEvent('sheet', { detail: false }));
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  if (G && !reduce) G.to(sheet, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7, ease: 'expo.inOut', onComplete: done }); else done();
}
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]'); if (o && !o.dataset.dragged) { openSheet(o.dataset.open); return; }
  const n = e.target.closest('[data-next]'); if (n) { openSheet(n.dataset.next); return; }
  const more = e.target.closest('.s-tall-more');
  if (more) {
    const box = more.closest('.s-tall-box'), open = !box.classList.contains('open');
    box.classList.toggle('open', open);
    more.setAttribute('aria-expanded', open);
    more.innerHTML = open ? 'Recolher a página <span class="arr" aria-hidden="true">↑</span>' : 'Ver a página inteira <span class="arr" aria-hidden="true">↓</span>';
    if (!open) sheetScroll.scrollTop += box.getBoundingClientRect().top - 90;
  }
});
if ($('#closeSheet')) $('#closeSheet').addEventListener('click', closeSheet);
addEventListener('hashchange', () => { const s = location.hash.slice(1); if (PROJECTS.some((p) => p.slug === s)) openSheet(s); });
const openFromHash = () => { const s = location.hash.slice(1); if (PROJECTS.some((p) => p.slug === s)) openSheet(s); };
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheetOpen) { closeSheet(); return; }
  if (e.key !== 'Tab' || !sheetOpen) return;
  const f = $$('a[href],button,[tabindex="0"]', sheet).filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], lastEl = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
  else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
});

/* ---------- Header: esconde ao descer, volta ao subir ---------- */
(() => {
  const nav = $('#nav'); if (!nav) return;
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    nav.classList.toggle('hide', y > lastY && y > innerHeight * 0.6 && !sheetOpen);
    lastY = y;
  }, { passive: true });
})();

/* ---------- troca de página: a tela escurece antes de sair, sem corte seco ---------- */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || url.pathname === location.pathname || !/\.html$|\/$/.test(url.pathname)) return;
  e.preventDefault();
  document.documentElement.classList.add('leaving');
  setTimeout(() => { location.href = url.href; }, reduce ? 0 : 420);
});
addEventListener('pageshow', (e) => { if (e.persisted) document.documentElement.classList.remove('leaving'); });
