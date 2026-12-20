/* Home: abertura, globo de capas, lista de projetos com prévia, sobre e contato. */
'use strict';

/* ---------- Hero: título quebrado em letras (para a abertura e o efeito do cursor) ---------- */
const heroTitle = $('#heroTitle');
function splitChars(node) {
  [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      [...n.textContent].forEach((c) => {
        if (c === ' ') { frag.append(' '); return; }
        const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; s.setAttribute('aria-hidden', 'true'); frag.append(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) splitChars(n);
  });
}
$$('.ht-line', heroTitle).forEach(splitChars);
const BASE_W = 800, BASE_D = 62;
let heroChars = [];
function measureChars() {
  heroChars = $$('.ch', heroTitle).map((el) => {
    const r = el.getBoundingClientRect();
    return { el, x: r.left + r.width / 2, y: r.top + r.height / 2 + scrollY, w: BASE_W, d: BASE_D, k: '' };
  });
}
let heroOn = true, introDone = false;
new IntersectionObserver((es) => { heroOn = es[0].isIntersecting; }).observe($('#hero'));
/* letras perto do cursor ficam mais largas e mais pesadas (eixos wdth e wght da Archivo) */
function proxHero() {
  if (!fine || reduce || !heroOn || !introDone || !heroChars.length) return;
  const mx = mouse.x, my = mouse.y + scrollY, R = 220;
  heroChars.forEach((c) => {
    const dist = mouse.on ? Math.hypot(c.x - mx, c.y - my) : 9999;
    let t = clamp(1 - dist / R, 0, 1); t = t * t * (3 - 2 * t);
    c.w = lerp(c.w, BASE_W + (900 - BASE_W) * t, 0.14);
    c.d = lerp(c.d, BASE_D + (92 - BASE_D) * t, 0.14);
    const key = `${c.d.toFixed(1)}|${c.w.toFixed(0)}`;
    if (key !== c.k) { c.k = key; c.el.style.fontVariationSettings = `'wdth' ${c.d.toFixed(1)},'wght' ${c.w.toFixed(0)}`; }
  });
}
onTick(proxHero);

/* ---------- Globo de capas ----------
   Módulo à parte (Three.js): se o WebGL ou a rede falhar, o hero continua inteiro só com o texto. */
const palco = $('#palco'), globoNome = $('#globoNome');
let globo = null, globoJa = false;
const tituloDe = (slug) => (PROJECTS.find((p) => p.slug === slug) || {}).titulo || '';
function apontarCapa(slug) {
  if (slug) globoNome.textContent = tituloDe(slug);
  globoNome.classList.toggle('on', !!slug);
  $('#cursor').classList.toggle('is-hover', !!slug);
}
import('./globo.js?v=32')
  .then((m) => m.criarGlobo({ palco, canvas: $('#globo'), esperar: true, aoApontar: apontarCapa, aoAbrir: (slug) => openSheet(slug) }))
  .then((g) => { globo = g; if (globoJa) g.iniciar(); })
  .catch((e) => console.warn('Globo indisponível:', e));
function iniciarGlobo() { globoJa = true; if (globo) globo.iniciar(); }
palco.addEventListener('pointermove', (e) => {
  const vira = innerWidth - e.clientX < 240; // perto da borda direita o nome passa para o outro lado
  globoNome.style.transform = `translate(${e.clientX + (vira ? -16 : 18)}px,${e.clientY + 18}px) translateX(${vira ? -100 : 0}%)`;
});
addEventListener('scroll', () => globoNome.classList.remove('on'), { passive: true });
document.addEventListener('sheet', (e) => {
  if (globo) globo.pausar(!!e.detail);
  if (e.detail) globoNome.classList.remove('on');
});
if (G && ST && !reduce) {
  const st = { trigger: '#hero', end: 'bottom top', scrub: true };
  G.to('#globo', { yPercent: 14, ease: 'none', scrollTrigger: { ...st, start: 'top top' } });
  G.to('.gh-txt', { yPercent: -10, opacity: 0, ease: 'none', scrollTrigger: { ...st, start: '35% top' } });
}

/* ---------- Projetos: abas + lista gigante ---------- */
const list = $('#workList'), peek = $('#peek'), peekIn = $('.peek-in', peek), peekImg = $('img', peek), peekVid = $('video', peek);
$('#nCliente').textContent = cliente.length;
$('#nPessoal').textContent = pessoal.length;
$('#nTodos').textContent = `(${PROJECTS.length})`;
let tab = 'cliente';
const rowHTML = (p, i) => `<li class="row">
  <button type="button" data-open="${p.slug}" data-cursor="Abrir" data-cover="${med(p, 'cover.webp')}" ${p.m.loop ? `data-loop="${med(p, 'loop.mp4')}"` : ''}>
    <span class="row-n">${String(i + 1).padStart(2, '0')}</span>
    <span class="row-t${p.linhas ? ' row-t2' : ''}">${p.linhas ? p.linhas.map((l) => `<span>${esc(l)}</span>`).join(' ') : esc(p.titulo)}</span>
    <span class="row-meta"><b>${esc(p.tipo)}</b><span>${esc(p.cliente)} · ${p.ano}</span></span>
    <span class="row-thumb" aria-hidden="true"><img src="${med(p, 'cover.webp')}" alt="" loading="lazy"></span>
  </button></li>`;
function renderList(animate) {
  const items = tab === 'pessoal' ? pessoal : cliente;
  const draw = () => {
    list.innerHTML = items.map(rowHTML).join('');
    list.setAttribute('aria-labelledby', 'tab-' + tab);
    if (animate && G && !reduce) G.from($$('.row-t, .row-n, .row-meta', list), { yPercent: 60, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.025 });
  };
  if (animate && G && !reduce && list.children.length) G.to($$('.row button', list), { opacity: 0, y: -20, duration: 0.25, ease: 'power2.in', stagger: 0.015, onComplete: draw });
  else draw();
}
renderList(false);
const tabs = $$('.tab');
function selectTab(btn, focus) {
  if (btn.dataset.tab === tab) return;
  tab = btn.dataset.tab;
  tabs.forEach((t) => { const on = t === btn; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
  if (focus) btn.focus();
  hidePeek();
  renderList(true);
}
tabs.forEach((t) => t.addEventListener('click', () => selectTab(t)));
$('.tabs').addEventListener('keydown', (e) => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault();
  const i = tabs.indexOf(document.activeElement);
  const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
  selectTab(tabs[n], true);
});

/* prévia que segue o cursor, com leve inclinação pela velocidade */
const pv = { x: innerWidth / 2, y: innerHeight / 2, on: false, cur: null, tilt: 0 };
function showPeek(btn) {
  if (pv.cur === btn) return;
  pv.cur = btn;
  peekImg.src = btn.dataset.cover;
  peekVid.classList.remove('on'); peekVid.pause();
  if (btn.dataset.loop && !reduce) {
    peekVid.src = btn.dataset.loop;
    peekVid.oncanplay = () => { if (pv.cur === btn) { peekVid.play().catch(() => {}); peekVid.classList.add('on'); } };
  } else peekVid.removeAttribute('src');
  if (!pv.on) {
    pv.on = true; pv.x = mouse.x; pv.y = mouse.y;
    if (G && !reduce) { G.to(peek, { opacity: 1, duration: 0.3 }); G.fromTo(peekIn, { scale: 0.6 }, { scale: 1, duration: 0.6, ease: 'expo.out' }); } else peek.style.opacity = 1;
  }
}
function hidePeek() {
  if (!pv.on) return;
  pv.on = false; pv.cur = null; peekVid.pause();
  if (G && !reduce) { G.to(peek, { opacity: 0, duration: 0.3 }); G.to(peekIn, { scale: 0.8, duration: 0.35, ease: 'power2.in' }); } else peek.style.opacity = 0;
}
if (fine) {
  list.addEventListener('pointerover', (e) => { const b = e.target.closest('[data-open]'); if (b) showPeek(b); });
  list.addEventListener('pointerleave', hidePeek);
  list.addEventListener('focusin', (e) => { const b = e.target.closest('[data-open]'); if (b && !mouse.on) { const r = b.getBoundingClientRect(); mouse.x = r.right - 380; mouse.y = r.top + r.height / 2; showPeek(b); } });
  list.addEventListener('focusout', (e) => { if (!list.contains(e.relatedTarget)) hidePeek(); });
  document.addEventListener('sheet', (e) => { if (e.detail) hidePeek(); });
}
onTick(() => {
  if (!pv.on) return;
  const nx = lerp(pv.x, mouse.x, 0.13), ny = lerp(pv.y, mouse.y, 0.13);
  pv.tilt = lerp(pv.tilt, clamp((nx - pv.x) * 0.6, -10, 10), 0.12);
  pv.x = nx; pv.y = ny;
  peek.style.transform = `translate(${(pv.x + 24).toFixed(1)}px,${(pv.y - peek.offsetHeight / 2).toFixed(1)}px) rotate(${pv.tilt.toFixed(2)}deg)`;
});

/* ---------- Sobre ---------- */
const story = $('#story');
story.innerHTML = story.textContent.trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(' ');
$('#brandsRow').innerHTML = [...P.marcas, ...P.marcas].map((m, i) => `<span${i >= P.marcas.length ? ' aria-hidden="true"' : ''}>${esc(m)}</span>`).join('');
$('#skills').innerHTML = P.disciplinas.map((d, i) => `<div class="skill">${window.ILUS && ILUS[d.nome] ? `<div class="ilus">${ILUS[d.nome]}</div>` : ''}<small>${String(i + 1).padStart(2, '0')}</small><h3>${esc(d.nome)}</h3><p>${esc(d.texto)}</p></div>`).join('');
if (window.ILUS && $('#contactMap')) $('#contactMap').innerHTML = ILUS.contato;
/* As ilustrações tocam uma vez ao entrar na tela e de novo no hover */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: 0.45 });
  $$('.ilus').forEach((el) => io.observe(el));
} else $$('.ilus').forEach((el) => el.classList.add('on'));
$$('.skill, .contact').forEach((c) => c.addEventListener('mouseenter', () => {
  const il = $('.ilus.on', c); if (!il || reduce) return;
  il.classList.toggle('on', false); void il.offsetWidth; il.classList.add('on');
}));
$('#tools').innerHTML = P.ferramentas.map((f) => `<li>${esc(f)}</li>`).join('');

/* ---------- Contato ---------- */
$('#contactLinks').innerHTML = [
  `<li><a href="${esc(P.whatsapp.url)}" target="_blank" rel="noopener" data-magnetic>WhatsApp <small>${esc(P.whatsapp.rotulo)}</small></a></li>`,
  ...P.redes.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener" data-magnetic>${esc(r.nome)} <span aria-hidden="true">↗</span></a></li>`),
].join('');
$('#copyMail').addEventListener('click', async (e) => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(P.email); b.textContent = 'E-mail copiado'; b.classList.add('ok'); }
  catch { b.textContent = P.email; }
  setTimeout(() => { b.textContent = 'Copiar e-mail'; b.classList.remove('ok'); }, 2200);
});
$('#backTop').addEventListener('click', () => goTo(0));

/* ---------- Revelações no scroll ---------- */
function setupReveals() {
  if (!G || !ST || reduce) return;
  $$('.about-title, .contact-title').forEach((h) => {
    G.from(h, { yPercent: 30, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
  });
  G.fromTo($$('.w', story), { opacity: 0.18 }, { opacity: 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: story, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  $$('.label, .skill, .tools li, .contact-lede, .contact-mail, .contact-links li').forEach((el) => {
    G.from(el, { y: 30, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  G.from('.work-head', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#projetos', start: 'top 80%' } });
  ScrollTrigger.batch('#workList .row', {
    start: 'top 92%', once: true,
    onEnter: (rows) => G.from(rows.map((r) => $('button', r)), { yPercent: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.06, overwrite: true }),
  });
}

/* ---------- Abertura: a logo JACK monta, a cortina sobe e o globo se monta ---------- */
const loader = $('#loader'), countEl = $('#loaderCount'), nav = $('#nav');
const seen = document.documentElement.classList.contains('seen');
const fromAd = /[?&](utm_[a-z]+|gclid|fbclid)=/i.test(location.search);
const fontsReady = document.fonts
  ? Promise.race([Promise.all(['800 1em Archivo', '500 1em "JetBrains Mono"'].map((f) => document.fonts.load(f))).then(() => document.fonts.ready), new Promise((r) => setTimeout(r, 3000))]).catch(() => {})
  : Promise.resolve();
let loaded = 0, exiting = false;
fontsReady.then(() => { loaded = Math.max(loaded, 0.7); });
addEventListener('load', () => { loaded = 1; });
if (G && !reduce) nav.classList.add('pre');

function afterIntro() {
  introDone = true;
  measureChars();
  nav.classList.remove('pre');
  playNavLogo(); watchFootLogo();
  setupReveals();
  openFromHash();
}
function revealHero(fast) {
  document.body.classList.remove('is-loading');
  startLenis();
  if (!G || reduce) { loader.style.display = 'none'; iniciarGlobo(); afterIntro(); return; }
  const k = fast ? 0.5 : 0.75;
  const curtain = getComputedStyle(loader).display !== 'none';
  const tl = G.timeline({ onComplete: afterIntro });
  if (curtain) {
    tl.to('#loaderLogo', { y: -30, opacity: 0, duration: 0.5 * k, ease: 'power2.in' })
      .to('.loader-foot', { opacity: 0, duration: 0.3 * k }, '<')
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.1 * k, ease: 'expo.inOut' }, '-=.15');
  }
  tl.set(loader, { display: 'none' })
    .call(iniciarGlobo, null, curtain ? '-=.7' : 0)
    .from('#heroTitle .ch', { yPercent: 110, duration: 1.2 * k, ease: 'expo.out', stagger: 0.02 * k }, '<.2')
    .from('.gh-pe > p, .gh-ac > *', { y: 24, opacity: 0, duration: 1 * k, ease: 'expo.out', stagger: 0.06 }, '<.3')
    .call(() => nav.classList.remove('pre'), null, '<');
}
function exitLoader(fast) {
  if (exiting) return;
  exiting = true;
  countEl.textContent = '100';
  try { localStorage.setItem('jack:vista', '1'); } catch {}
  revealHero(fast);
}
if (!G || reduce || fromAd || seen) {
  countEl.textContent = '100';
  fontsReady.then(() => exitLoader(true));
  setTimeout(() => exitLoader(true), seen ? 700 : 1200);
} else {
  const CAP = 1800, t0 = performance.now();
  let logoDone = false, shown = 0;
  jackTimeline($('#loaderLogo svg'), { loop: false, onFull: () => { logoDone = true; } }).timeScale(1.5);
  const counter = () => {
    shown = Math.max(lerp(shown, loaded, 0.06), Math.min(1, (performance.now() - t0) / (CAP - 200)));
    countEl.textContent = String(Math.round(shown * 100)).padStart(3, '0');
    if (shown >= 1 && logoDone) { exitLoader(false); return; }
    if (!exiting) requestAnimationFrame(counter);
  };
  requestAnimationFrame(counter);
  setTimeout(() => exitLoader(false), CAP + 400);
}
$('#loaderSkip').addEventListener('click', () => exitLoader(true));

let rz;
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (introDone) measureChars(); ST && ST.refresh(); }, 200); });
