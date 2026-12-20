/* Ilustrações das disciplinas e do contato.
   Redesenhadas a partir do kit Bento Card, cada uma ligada a uma palavra do texto ao lado. */
(function () {
  const cursor = (x, y) => `<path class="i-cur" transform="translate(${x} ${y})" d="M0 0 L0 15 L4 11.5 L7 18 L9.6 16.8 L6.8 10.6 L12 10.6 Z"/>`;
  const chrome = '<circle class="i-dot" cx="18" cy="16" r="2.5"/><circle class="i-dot" cx="27" cy="16" r="2.5"/><circle class="i-dot" cx="36" cy="16" r="2.5"/>';
  const grade = (w, h, p) => {
    let g = '';
    for (let x = p; x < w; x += p) g += `<line class="i-grid" x1="${x}" y1="0" x2="${x}" y2="${h}"/>`;
    for (let y = p; y < h; y += p) g += `<line class="i-grid" x1="0" y1="${y}" x2="${w}" y2="${y}"/>`;
    return g;
  };

  /* UX/UI: "jornada" — um caminho com etapas até o teste */
  const jornada = `<svg viewBox="0 0 320 200" aria-hidden="true">${grade(320, 200, 40)}
    <path class="i-line" d="M30 160 H110 V100 H200 V56 H272"/>
    <path class="i-draw" pathLength="1" d="M30 160 H110 V100 H200 V56 H272"/>
    <circle class="i-node" cx="30" cy="160" r="4"/><circle class="i-node" cx="110" cy="100" r="4"/><circle class="i-node" cx="200" cy="56" r="4"/>
    <circle class="i-end" cx="272" cy="56" r="6"/>
    <g class="i-tag" transform="translate(196 20)"><rect width="96" height="22" rx="11"/><text x="48" y="15">teste ✓</text></g>
    ${cursor(278, 62)}</svg>`;

  /* Web design: "componentes e tokens" — um componente em edição e a barra de ferramentas */
  let tiles = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (!(r === 1 && c === 1)) tiles += `<rect class="i-tile" x="${70 + c * 62}" y="${8 + r * 46}" width="56" height="40" rx="10"/>`;
  const componente = `<svg viewBox="0 0 320 200" aria-hidden="true">${tiles}
    <g class="i-comp"><rect class="i-sel" x="118" y="48" width="84" height="48" rx="12"/><path class="i-wave" d="M140 72 q5 -8 10 0 t10 0 t10 0 t10 0"/></g>
    <rect class="i-bar" x="86" y="150" width="148" height="34" rx="17"/>
    <circle class="i-ico" cx="108" cy="167" r="5"/><circle class="i-ico" cx="134" cy="167" r="5"/><circle class="i-on" cx="160" cy="167" r="9"/><circle class="i-ico" cx="186" cy="167" r="5"/><circle class="i-ico" cx="212" cy="167" r="5"/>
    ${cursor(163, 170)}</svg>`;

  /* 3D interativo: o objeto no navegador, com órbita de câmera */
  const tresd = `<svg viewBox="0 0 320 200" aria-hidden="true"><rect class="i-win" x="6" y="4" width="308" height="192" rx="14"/>${chrome}
    <ellipse class="i-orbit" cx="160" cy="112" rx="104" ry="30"/>
    <g class="i-cube"><path class="i-face" d="M160 58 L206 82 L160 106 L114 82 Z"/><path class="i-face2" d="M114 82 L160 106 L160 156 L114 132 Z"/><path class="i-face3" d="M206 82 L160 106 L160 156 L206 132 Z"/>
    <path class="i-draw" pathLength="1" d="M160 58 L206 82 L206 132 L160 156 L114 132 L114 82 Z M114 82 L160 106 L206 82 M160 106 V156"/></g>
    <g class="i-sat"><circle class="i-end" cx="264" cy="112" r="6"/></g>
    <g class="i-tag" transform="translate(222 14)"><rect width="78" height="22" rx="11"/><text x="39" y="15">tempo real</text></g></svg>`;

  /* Motion: o player e a linha do tempo com quadros-chave */
  const motion = `<svg viewBox="0 0 320 200" aria-hidden="true"><rect class="i-win" x="6" y="4" width="308" height="192" rx="14"/>${chrome}
    <rect class="i-screen" x="62" y="34" width="196" height="104" rx="10"/>
    <circle class="i-play" cx="160" cy="86" r="22"/><path class="i-tri" d="M154 76 L170 86 L154 96 Z"/>
    <line class="i-track" x1="40" y1="166" x2="280" y2="166"/><line class="i-prog" pathLength="1" x1="40" y1="166" x2="280" y2="166"/>
    <path class="i-key" d="M76 160 l6 6 -6 6 -6 -6 Z"/><path class="i-key" d="M150 160 l6 6 -6 6 -6 -6 Z"/><path class="i-key" d="M236 160 l6 6 -6 6 -6 -6 Z"/>
    <g class="i-head"><line x1="40" y1="150" x2="40" y2="182"/><circle cx="40" cy="150" r="4"/></g></svg>`;

  /* Contato: "para onde você quer ir" — mapa com origem, rota e destino */
  let pts = '';
  const R = 190, cx = 230, cy = 250;
  for (let lat = -80; lat <= 80; lat += 8) {
    for (let lon = -180; lon < 180; lon += 7) {
      const la = lat * Math.PI / 180, lo = (lon + 20) * Math.PI / 180;
      const z = Math.cos(la) * Math.cos(lo);
      if (z < 0.08) continue;
      const x = cx + R * Math.cos(la) * Math.sin(lo), y = cy - R * Math.sin(la);
      if (y > 296 || y < 4) continue;
      pts += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.7 + z * 1.1).toFixed(2)}" opacity="${(0.25 + z * 0.6).toFixed(2)}"/>`;
    }
  }
  const mapa = `<svg viewBox="0 0 440 300" aria-hidden="true"><g class="i-globe">${pts}</g>
    <path class="i-arc" d="M-10 214 Q220 118 450 150"/>
    <path class="i-route" d="M120 206 C150 120 250 100 318 118"/>
    <path class="i-draw" pathLength="1" d="M120 206 C150 120 250 100 318 118"/>
    <circle class="i-node" cx="120" cy="206" r="5"/>
    <g class="i-tag" transform="translate(76 222)"><rect width="88" height="24" rx="12"/><text x="44" y="16">você</text></g>
    <circle class="i-end" cx="318" cy="118" r="7"/>
    <g class="i-tag i-tag-end" transform="translate(262 72)"><rect width="112" height="24" rx="12"/><text x="56" y="16">próximo projeto</text></g>
    ${cursor(324, 124)}</svg>`;

  window.ILUS = { 'UX/UI design': jornada, 'Web design': componente, '3D interativo': tresd, 'Motion design': motion, contato: mapa };
})();
