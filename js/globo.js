/* Globo de projetos: placas 3D com as capas, giro contínuo, impulso do mouse,
   arraste, ondulação sob o cursor e clique para abrir o case. */
import * as THREE from 'three';

const ORDEM = ['cava', 'cut120-explore', 'informativo', 'blips-locacao', 'uni-participacoes', 'jackdsgn-motion',
  'dumo', 'ui-morph', 'cut120-produto', 'forno-vuze-380', 'upa-facil', 'gooday'];
const R = 1, LAD = [32, 20.5], ESP = 0.062;                 // raio, placa em graus, espessura
const FILEIRAS = [[0, 10, 0], [23.5, 9, 14], [-23.5, 9, 26], [47, 6, 8], [-47, 6, 38], [71, 3, 30], [-71, 3, 0]];
const SALTO = [0, 10, 7, 8, 6, 4, 0];                        // capa inicial de cada fileira: iguais ficam a ~60° entre si
const rad = THREE.MathUtils.degToRad, clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;

/* placa arredondada, com chanfro, já curvada sobre a esfera (centro em +Z) */
function placa(w, h, esp, canto, bisel) {
  const contorno = [], S = 14, Q = 7, cx = w / 2 - canto, cy = h / 2 - canto;
  [[cx, cy, 0], [-cx, cy, 90], [-cx, -cy, 180], [cx, -cy, 270]].forEach(([x, y, a], i, all) => {
    for (let k = 0; k <= Q; k++) { const t = rad(a + 90 * k / Q); contorno.push([x, y, Math.cos(t), Math.sin(t)]); }
    const n = all[(i + 1) % 4], t = rad(a + 90), nx = Math.cos(t), ny = Math.sin(t);
    for (let k = 1; k < S; k++) contorno.push([lerp(x, n[0], k / S), lerp(y, n[1], k / S), nx, ny]);
  });
  const N = contorno.length, pos = [], uv = [], face = [], idx = [];
  const anel = (escala, recuo, z, f) => contorno.forEach(([x, y, nx, ny]) => {
    const px = (x + nx * (canto - recuo)) * escala, py = (y + ny * (canto - recuo)) * escala;
    const lon = px / R, lat = py / R, r = R + z;
    pos.push(r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.cos(lon));
    uv.push(px / w + .5, py / h + .5); face.push(f);
  });
  const M = 9, B = 4; let aneis = 0;
  for (let i = 0; i <= M; i++, aneis++) anel(Math.max(i / M, .0001), bisel, esp / 2, 1);
  for (let i = 0; i <= B; i++, aneis++) { const t = i / B * Math.PI / 2; anel(1, bisel * (1 - Math.sin(t)), esp / 2 - bisel * (1 - Math.cos(t)), 0); }
  for (let i = B; i >= 0; i--, aneis++) { const t = i / B * Math.PI / 2; anel(1, bisel * (1 - Math.sin(t)), -esp / 2 + bisel * (1 - Math.cos(t)), 0); }
  for (let i = M; i >= 0; i--, aneis++) anel(Math.max(i / M, .0001), bisel, -esp / 2, 0);
  for (let a = 0; a < aneis - 1; a++) {
    if (a === M) continue;                                  // costura entre a capa e o chanfro
    for (let i = 0; i < N; i++) { const j = (i + 1) % N, p = a * N; idx.push(p + i, p + N + i, p + j, p + j, p + N + i, p + N + j); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aFace', new THREE.Float32BufferAttribute(face, 1));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/* estúdio de luz que aparece refletido no verniz das placas */
function estudio(renderer) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x050504);
  const luz = (cor, forca, w, h, x, y, z) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(forca), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  luz(0xfff3dc, 9, 7, 1.1, 1, 6, 3); luz(0xffe9c8, 5, 1, 7, -7, 1, 3);
  luz(0xc8ff2e, 6, .8, 8, 7, 1, -3); luz(0xfff3dc, 2.5, 8, .6, 0, -6, -1); luz(0xff9a52, 4, 3, 1, -4, -5, 2);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .025).texture; p.dispose();
  return t;
}

async function capas() {
  const W = 1024, H = 640, dados = new Uint8Array(W * H * 4 * ORDEM.length);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const imgs = await Promise.all(ORDEM.map((s) => new Promise((ok) => {
    const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = `media/${s}/cover.webp`;
  })));
  imgs.forEach((im, k) => {
    cx.setTransform(1, 0, 0, -1, 0, H); cx.fillStyle = '#22201d'; cx.fillRect(0, 0, W, H);
    if (im) { const e = Math.max(W / im.width, H / im.height); cx.drawImage(im, (W - im.width * e) / 2, (H - im.height * e) / 2, im.width * e, im.height * e); }
    dados.set(cx.getImageData(0, 0, W, H).data, k * W * H * 4);
  });
  const t = new THREE.DataArrayTexture(dados, W, H, ORDEM.length);
  t.format = THREE.RGBAFormat; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

export async function criarGlobo({ palco, canvas, aoApontar = () => {}, aoAbrir = () => {}, esperar = false }) {
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toque = matchMedia('(hover: none)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1;
  const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 30);
  cena.environment = estudio(renderer);
  const chave = new THREE.DirectionalLight(0xfff1d8, 1.5); chave.position.set(-2, 3, 5); cena.add(chave);

  const tex = await capas(); tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const geo = placa(rad(LAD[0]), rad(LAD[1]), ESP, .034, .013);
  const itens = [];
  FILEIRAS.forEach(([lat, n, fase], f) => { for (let i = 0; i < n; i++) itens.push({ lat: rad(lat), lon: rad(fase + i * 360 / n), capa: (i + SALTO[f]) % ORDEM.length }); });
  const total = itens.length;
  geo.setAttribute('aCapa', new THREE.InstancedBufferAttribute(new Float32Array(itens.map((t) => t.capa)), 1));
  const acesa = new THREE.InstancedBufferAttribute(new Float32Array(total), 1); geo.setAttribute('aAcesa', acesa);

  const uni = { uCapas: { value: tex }, uPerto: { value: 4 }, uLonge: { value: 6 } };
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .34, metalness: 0, clearcoat: 1, clearcoatRoughness: .07, envMapIntensity: 1 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute float aFace,aCapa,aAcesa; varying float vFace,vCapa,vAcesa; varying vec2 vCuv;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vFace=aFace; vCapa=aCapa; vAcesa=aAcesa; vCuv=uv;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray uCapas; uniform float uPerto,uLonge;
      varying float vFace,vCapa,vAcesa; varying vec2 vCuv; vec3 capaCor;`)
      .replace('#include <map_fragment>', `
      capaCor=texture(uCapas,vec3(vCuv,floor(vCapa+.5))).rgb;
      float frente=step(.5,vFace);
      diffuseColor.rgb=mix(vec3(.018,.017,.015),capaCor*.44,frente);`)
      .replace('#include <emissivemap_fragment>', `
      float prof=1.-smoothstep(uPerto,uLonge,vViewPosition.z);
      totalEmissiveRadiance+=capaCor*frente*mix(.5,.74,vAcesa);
      float fres=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),2.4);
      /* luz verde de recorte: vem de trás, pela direita e por cima */
      float rec=pow(max(dot(normalize(vNormal),normalize(vec3(.8,.58,-.05))),0.),5.);
      totalEmissiveRadiance+=vec3(.58,1.,.03)*(1.-frente)*(rec*1.15+vAcesa*.95);
      totalEmissiveRadiance+=vec3(.55,1.,.03)*frente*fres*rec*.5;`)
      .replace('#include <opaque_fragment>', `
      outgoingLight*=mix(.055,1.,pow(prof,1.5));
      #include <opaque_fragment>`);
  };
  const malha = new THREE.InstancedMesh(geo, mat, total); malha.frustumCulled = false;
  const giro = new THREE.Group(), eixo = new THREE.Group(); giro.add(malha); eixo.add(giro); cena.add(eixo);

  const Z = new THREE.Vector3(0, 0, 1);
  itens.forEach((t, i) => {
    t.q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-t.lat, t.lon, 0, 'YXZ')); t.qi = t.q.clone().invert();
    t.n = Z.clone().applyQuaternion(t.q); t.sobe = 0; t.vel = 0; t.luz = 0;
    t.atraso = .1 + ((i * 37) % total) / total * .9; t.ent = parado ? 1 : 0;
  });

  /* enquadramento: o globo sangra pela direita e pelas bordas do painel */
  let W = 1, H = 1, visivel = true, dpr = Math.min(devicePixelRatio || 1, 2);
  function medir() {
    const b = palco.getBoundingClientRect(); W = b.width; H = b.height;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    const cel = W < 760, diam = cel ? Math.max(W * 1.16, 420) : clamp(W * .64, H * 1.02, H * 1.34);
    const dist = 5.1; cam.position.z = dist; cam.aspect = W / H;
    cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(Math.asin(1.03 / dist)) * H / diam));
    const dx = cel ? W * .16 : W * .215, dy = cel ? H * .035 : 0;
    cam.setViewOffset(W, H, -dx, -dy, W, H); cam.updateProjectionMatrix();
    uni.uPerto.value = dist - .72; uni.uLonge.value = dist + .95;
  }
  medir(); new ResizeObserver(medir).observe(palco);

  /* mouse */
  const m = { x: .5, y: .5, dx: 0, dy: 0, on: false, drag: false, andou: 0 };
  const BASE = parado ? 0 : .13; let vy = BASE, vx = 0, incl = 0, px = 0, py = 0;
  const pt = (e) => { const b = palco.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
  palco.addEventListener('pointermove', (e) => {
    const [x, y] = pt(e);
    if (m.on) { m.dx += x - m.x; m.dy += y - m.y; if (m.drag) m.andou += Math.abs(x - m.x) + Math.abs(y - m.y); }
    m.x = x; m.y = y; m.on = true;
  });
  palco.addEventListener('pointerleave', () => { m.on = false; m.drag = false; });
  canvas.addEventListener('pointerdown', (e) => { [m.x, m.y] = pt(e); m.on = true; m.drag = true; m.andou = 0; });
  addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') m.on = false; m.drag = false; });
  addEventListener('pointercancel', () => { m.on = m.drag = false; });
  let alvo = -1;
  canvas.addEventListener('click', () => { if (m.andou < .012) { apontar(); if (alvo >= 0) aoAbrir(ORDEM[itens[alvo].capa]); } });

  const raio = new THREE.Raycaster(), esfera = new THREE.Sphere(new THREE.Vector3(), R + ESP / 2), bate = new THREE.Vector3(), inv = new THREE.Matrix4(), v = new THREE.Vector3(), nd = new THREE.Vector2();
  let tocou = false;
  function apontar() {
    nd.set(m.x * 2 - 1, 1 - m.y * 2); raio.setFromCamera(nd, cam);
    tocou = !!raio.ray.intersectSphere(esfera, bate); alvo = -1;
    if (!tocou) return;
    bate.applyMatrix4(inv.copy(malha.matrixWorld).invert()).normalize();
    itens.forEach((t, i) => { v.copy(bate).applyQuaternion(t.qi); if (v.z > 0 && Math.abs(Math.atan2(v.x, v.z)) < rad(LAD[0] / 2) && Math.abs(Math.asin(v.y)) < rad(LAD[1] / 2)) alvo = i; });
  }

  const M4 = new THREE.Matrix4(), P = new THREE.Vector3(), E = new THREE.Vector3();
  let antes = performance.now(), t0 = null, ultimo = -2, lentos = 0;
  /* antes de iniciar(), um único quadro com as placas escondidas: sobe texturas e compila os shaders atrás da cortina */
  let ligado = !esperar, pausado = false, aquecido = false;
  function quadro(agora) {
    const dt = Math.min((agora - antes) / 1000, .05); antes = agora;
    if (!visivel || pausado || document.hidden || (!ligado && aquecido)) return;
    aquecido = true;
    if (ligado && t0 === null) t0 = agora;
    const T = ligado ? (agora - t0) / 1000 : -1;
    if (dt > .028 && T > 3) { if (++lentos > 50 && dpr > 1) { dpr = Math.max(1, dpr - .5); lentos = 0; medir(); } } else lentos = Math.max(0, lentos - 1);

    /* a passada do mouse vira impulso; a inércia devolve ao giro de repouso */
    const k = m.drag ? 2.9 : parado ? 0 : .62;
    if (m.drag) { giro.rotation.y += m.dx * k; vy = lerp(vy, m.dx * k / Math.max(dt, .008), .35); incl = clamp(incl + m.dy * 1.4, -.6, .6); }
    else { vy = clamp(vy + m.dx * k * 5.2, -3.4, 3.4); vx += m.dy * k * 2; giro.rotation.y += vy * dt; }
    m.dx = m.dy = 0;
    const repouso = (vy < -.02 ? -1 : 1) * BASE, freio = alvo >= 0 && !m.drag ? .35 : 1;
    vy += (repouso * freio - vy) * (1 - Math.exp(-dt * 1.15)); vx *= Math.exp(-dt * 3.2);
    incl = clamp((incl + vx * dt) * Math.exp(-dt * (m.drag ? 0 : .7)), -.6, .6);
    px = lerp(px, m.on ? m.x - .5 : 0, 1 - Math.exp(-dt * 3)); py = lerp(py, m.on ? m.y - .5 : 0, 1 - Math.exp(-dt * 3));
    eixo.rotation.set(.2 + incl + py * .3, px * .34, -.3 + px * .08); eixo.updateMatrixWorld(true);

    if (m.on && !(toque && !m.drag)) apontar(); else { alvo = -1; tocou = false; }
    itens.forEach((t, i) => {
      const perto = tocou ? Math.exp(-Math.pow(Math.acos(clamp(t.n.dot(bate), -1, 1)) / .42, 2)) : 0;
      const meta = perto * .1 + (i === alvo ? .05 : 0);
      t.vel += (meta - t.sobe) * 90 * dt; t.vel *= Math.exp(-dt * 11); t.sobe += t.vel * dt;
      t.luz = lerp(t.luz, i === alvo ? 1 : 0, 1 - Math.exp(-dt * 9)); acesa.array[i] = t.luz;
      if (t.ent < 1) { const e = clamp((T - t.atraso) / 1.5, 0, 1); t.ent = 1 - Math.pow(1 - e, 4); }
      const fora = t.sobe + (1 - t.ent) * 1.5, esc = lerp(.2, 1, t.ent) * (T < t.atraso && !parado ? 0 : 1);
      /* escala a partir do centro da placa, não do centro do globo */
      P.copy(t.n).multiplyScalar(R * (1 - esc) + fora); E.setScalar(esc);
      M4.compose(P, t.q, E); malha.setMatrixAt(i, M4);
    });
    malha.instanceMatrix.needsUpdate = true; acesa.needsUpdate = true;
    if (alvo !== ultimo) { ultimo = alvo; aoApontar(alvo < 0 ? null : ORDEM[itens[alvo].capa]); }
    renderer.render(cena, cam);
  }
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(palco);
  renderer.setAnimationLoop(quadro);
  return {
    iniciar() { ligado = true; },
    pausar(v) { pausado = v; },
    estado: () => ({ giro: giro.rotation.y, vy, incl, alvo, dpr, tri: renderer.info.render.triangles }),
  };
}
