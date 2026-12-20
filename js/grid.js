/* Todos os projetos: grade infinita que se arrasta em qualquer direção, levemente curva como uma lente. */
'use strict';

const gx = $('#gx'), world = $('#gxWorld');
const FILTERS = [
  { id: 'todos', nome: 'Todos', test: () => true },
  { id: 'clientes', nome: 'Clientes', test: (p) => !p.pessoal },
  { id: 'pessoais', nome: 'Pessoais', test: (p) => p.pessoal },
  { id: '3d', nome: '3D', test: (p) => /3D/i.test(p.tipo) },
  { id: 'web', nome: 'Sites e landing pages', test: (p) => /site|landing|página/i.test(p.tipo) && !/3D/i.test(p.tipo) },
];
let filter = FILTERS[0];
$('#chips').innerHTML = FILTERS.map((f, i) => `<button type="button" class="chip" data-f="${f.id}" aria-pressed="${i === 0}">${esc(f.nome)}<sup>${PROJECTS.filter(f.test).length}</sup></button>`).join('');
$('#gxList').innerHTML = PROJECTS.map((p) => `<li><button type="button" data-open="${p.slug}">${esc(p.titulo)} · ${esc(p.tipo)}</button></li>`).join('');

/* ---------- montagem da grade: cards grandes, em retrato, com o título por cima ---------- */
let tiles = [], C = 0, R = 0, cw = 0, ch = 0, WW = 0, WH = 0, tileW = 0, tileH = 0;
function build() {
  const vw = innerWidth, vh = innerHeight, mob = vw <= 760;
  tileW = mob ? Math.round(vw * 0.74) : Math.round(clamp(vw * 0.3, 300, 560));
  tileH = Math.round(tileW * 1.18);
  const gap = mob ? 10 : Math.round(clamp(vw * 0.007, 8, 14));
  cw = tileW + gap; ch = tileH + gap;
  C = Math.max(Math.ceil(vw / cw) + 2, 5);
  R = Math.max(Math.ceil(vh / ch) + 2, 4);
  WW = C * cw; WH = R * ch;
  world.innerHTML = '';
  tiles = [];
  const N = PROJECTS.length;
  // escolhe passos de linha e coluna para que nenhum vizinho (nem na volta infinita) repita o projeto
  const ok = (sr, sc) => { const seen = new Set(); for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) seen.add((r * sr + c * sc) % N); if (seen.size < Math.min(N, R * C)) return false; for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const i = (r * sr + c * sc) % N; if (i === ((r * sr + ((c + 1) % C) * sc) % N) || i === ((((r + 1) % R) * sr + c * sc) % N) || i === ((((r + 1) % R) * sr + ((c + 1) % C) * sc) % N)) return false; } return true; };
  let sr = 5, sc = 3;
  outer: for (const a of [5, 4, 7, 2, 6, 8]) for (const b of [3, 2, 4, 1]) if (ok(a, b)) { sr = a; sc = b; break outer; }
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const p = PROJECTS[(r * sr + c * sc) % N];
    const el = document.createElement('div');
    el.className = 'tile';
    el.style.width = tileW + 'px'; el.style.height = tileH + 'px';
    el.dataset.slug = p.slug; el.dataset.cursor = 'Abrir';
    const img = p.m.tall
      ? `<img class="tall" src="${med(p, 'tall.webp')}" alt="" loading="lazy" draggable="false">`
      : `<img class="fit" src="${med(p, 'cover.webp')}" alt="" loading="lazy" draggable="false">`;
    el.innerHTML = `<div class="tile-in" style="--th:${tileH}px"><div class="tile-media">${img}</div><div class="tile-shade"></div>
      <div class="tile-cap"><b>${esc(p.titulo)}</b><span>${esc(p.tipo)}<br>${esc(p.cliente)} · ${p.ano}</span></div></div>`;
    world.append(el);
    tiles.push({ el, p, c, r, bx: c * cw, by: r * ch });
  }
  applyFilter();
}

/* ---------- movimento: arrastar com inércia, roda do mouse e setas ---------- */
const cam = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0 };
let drag = null, moved = 0;
gx.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now() };
  moved = 0; cam.vx = cam.vy = 0;
  gx.setPointerCapture(e.pointerId);
  gx.classList.add('drag');
});
gx.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.lx, dy = e.clientY - drag.ly;
  drag.lx = e.clientX; drag.ly = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
  cam.tx += dx; cam.ty += dy;
  cam.vx = lerp(cam.vx, dx, 0.5); cam.vy = lerp(cam.vy, dy, 0.5);
  if (moved > 6) setHover(null);
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  gx.classList.remove('drag');
  const wasDrag = moved > 6;
  drag = null;
  if (wasDrag) {
    cam.tx += cam.vx * 22; cam.ty += cam.vy * 22; // inércia
  } else {
    const t = document.elementFromPoint(e.clientX, e.clientY);
    const tile = t && t.closest('.tile');
    if (tile && !tile.classList.contains('off')) openSheet(tile.dataset.slug);
  }
}
gx.addEventListener('pointerup', endDrag);
gx.addEventListener('pointercancel', endDrag);
gx.addEventListener('wheel', (e) => { e.preventDefault(); cam.tx -= e.deltaX * 1.1; cam.ty -= e.deltaY * 1.1; hideHint(); }, { passive: false });
addEventListener('keydown', (e) => {
  if (sheetOpen) return;
  const k = { ArrowLeft: [cw, 0], ArrowRight: [-cw, 0], ArrowUp: [0, ch], ArrowDown: [0, -ch] }[e.key];
  if (k && !e.target.closest('button,a')) { cam.tx += k[0]; cam.ty += k[1]; }
});
let hintGone = false;
function hideHint() { if (hintGone) return; hintGone = true; G ? G.to('#gxHint', { opacity: 0, y: 10, duration: 0.6, delay: 1.5 }) : ($('#gxHint').style.opacity = 0); }
gx.addEventListener('pointerdown', hideHint, { once: true });

/* ---------- foco: o card sob o cursor acende, os outros escurecem e desfocam ---------- */
let hover = null, pt = null;
function setHover(t) {
  if (hover === t) return;
  if (hover) hover.el.classList.remove('on');
  hover = t;
  gx.classList.toggle('hovering', !!t);
  if (!t) return;
  // a página inteira rola dentro do card; páginas mais longas rolam por mais tempo
  const img = $('img.tall', t.el);
  if (img && img.naturalHeight) $('.tile-in', t.el).style.setProperty('--dur', (clamp(img.naturalHeight / img.naturalWidth, 1.5, 4) * 3).toFixed(1) + 's');
  t.el.classList.add('on');
}
function pick(x, y) {
  const el = document.elementFromPoint(x, y);
  const tile = el && el.closest('.tile');
  return tile && !tile.classList.contains('off') ? tiles.find((t) => t.el === tile) : null;
}
if (fine) {
  gx.addEventListener('pointermove', (e) => {
    pt = { x: e.clientX, y: e.clientY };
    if (!(drag && moved > 6)) setHover(pick(e.clientX, e.clientY));
  });
  gx.addEventListener('pointerleave', () => { pt = null; setHover(null); });
}

/* ---------- filtros ---------- */
function applyFilter() {
  tiles.forEach((t) => t.el.classList.toggle('off', !filter.test(t.p)));
  const n = PROJECTS.filter(filter.test).length;
  $('#gxCount').textContent = `${n} ${n === 1 ? 'projeto' : 'projetos'}${filter.id === 'todos' ? '' : ' · ' + filter.nome.toLowerCase()}`;
}
$('#chips').addEventListener('click', (e) => {
  const b = e.target.closest('.chip'); if (!b) return;
  filter = FILTERS.find((f) => f.id === b.dataset.f);
  $$('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
  applyFilter();
  if (G && !reduce) G.fromTo($$('.tile:not(.off) .tile-media', world), { scale: 0.92, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: { each: 0.012, from: 'random' }, clearProps: 'transform,opacity' });
});

/* ---------- desenho: posição com volta infinita + curvatura de lente ---------- */
const wrap = (v, m) => ((v % m) + m) % m;
function render() {
  const k = reduce ? 1 : drag ? 0.2 : 0.075;
  cam.x = lerp(cam.x, cam.tx, k); cam.y = lerp(cam.y, cam.ty, k);
  const vw = innerWidth, vh = innerHeight, hx = vw / 2, hy = vh / 2;
  const speed = Math.min(Math.hypot(cam.tx - cam.x, cam.ty - cam.y), 400);
  const squeeze = reduce ? 1 : 1 - speed / 5000;
  for (const t of tiles) {
    const x = wrap(t.bx + cam.x, WW) - cw;
    const y = wrap(t.by + cam.y, WH) - ch;
    const cx = x + tileW / 2, cy = y + tileH / 2;
    const nx = clamp((cx - hx) / hx, -1.8, 1.8), ny = clamp((cy - hy) / hy, -1.8, 1.8);
    const tr = reduce
      ? `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
      : `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${(-(nx * nx + ny * ny) * 120).toFixed(1)}px) rotateY(${(nx * 9).toFixed(2)}deg) rotateX(${(-ny * 7).toFixed(2)}deg) scale(${squeeze.toFixed(3)})`;
    if (tr !== t.tr) { t.tr = tr; t.el.style.transform = tr; }
  }
  // a grade desliza sob o mouse parado: o foco acompanha
  if (pt && !drag && speed > 0.5) setHover(pick(pt.x, pt.y));
}
onTick(render);

/* ---------- abertura ---------- */
build();
// um card exatamente no centro da tela ao abrir
cam.x = cam.tx = Math.round(innerWidth / 2 - tileW / 2 - cw);
cam.y = cam.ty = Math.round(innerHeight / 2 - tileH / 2 - ch);
render();
if (G && !reduce) {
  G.from(world, { scale: 1.16, duration: 1.8, ease: 'expo.out', transformOrigin: '50% 50%' });
  G.from($$('.tile-in', world), { opacity: 0, duration: 1.1, ease: 'power2.out', stagger: { each: 0.025, from: 'center', grid: [R, C] }, clearProps: 'opacity' });
  G.from('.gx-title, .gx-bar, #gxHint', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.5 });
}
playNavLogo();
openFromHash();
document.addEventListener('sheet', (e) => { if (e.detail) setHover(null); });
let rz;
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { build(); render(); }, 200); });
if (!fine) $('#gxHint span').textContent = 'Arraste para explorar · toque para abrir';
