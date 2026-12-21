// Hand-built SVG product renders (no photography needed, crisp at any size).
let uid = 0;

function panelGrid(cols, rows, x, y, w, h, gap = 2) {
  const cw = (w - gap * (cols - 1)) / cols;
  const ch = (h - gap * (rows - 1)) / rows;
  let out = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out += `<rect x="${(x + c * (cw + gap)).toFixed(1)}" y="${(y + r * (ch + gap)).toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" rx="1"/>`;
    }
  }
  return out;
}

function panel({ frame = '#2a3040', cell = ['#1b2b4d', '#0a1222'], glassSheen = 0.35, bifacial = false } = {}) {
  const id = `p${uid++}`;
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${cell[0]}"/><stop offset="1" stop-color="${cell[1]}"/></linearGradient>
      <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".48" stop-color="#fff" stop-opacity="${glassSheen}"/><stop offset=".56" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <clipPath id="${id}k"><rect x="90" y="40" width="220" height="320" rx="6"/></clipPath>
    </defs>
    <g transform="translate(200 200) rotate(-8) skewX(-6) translate(-200 -200)">
      <rect x="84" y="34" width="232" height="332" rx="9" fill="${frame}"/>
      <rect x="84" y="34" width="232" height="332" rx="9" fill="none" stroke="#fff" stroke-opacity=".25"/>
      <rect x="90" y="40" width="220" height="320" rx="6" fill="url(#${id}c)"/>
      <g fill="#0f1a31" opacity="${bifacial ? 0.55 : 0.85}" stroke="#2d4170" stroke-opacity=".5" stroke-width=".6">${panelGrid(6, 10, 96, 46, 208, 308, 3)}</g>
      ${bifacial ? `<g fill="none" stroke="#9FD3FF" stroke-opacity=".25">${panelGrid(6, 10, 96, 46, 208, 308, 3)}</g>` : ''}
      <rect x="90" y="40" width="220" height="320" rx="6" fill="url(#${id}s)" clip-path="url(#${id}k)"/>
      <rect x="90" y="40" width="220" height="2" fill="#fff" opacity=".25"/>
    </g>
  </svg>`;
}

function battery({ modules = 1 } = {}) {
  const id = `b${uid++}`;
  const h = modules === 1 ? 170 : 250;
  const y = 200 - h / 2 + 10;
  let seams = '';
  if (modules > 1) seams = `<rect x="132" y="${y + h / 2}" width="136" height="2" fill="#000" opacity=".12"/>`;
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${id}f" x1="0" x2="1"><stop offset="0" stop-color="#f6f1e7"/><stop offset=".55" stop-color="#e6dfd2"/><stop offset="1" stop-color="#cfc7b9"/></linearGradient>
      <linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#b9b1a3"/><stop offset="1" stop-color="#8f897d"/></linearGradient>
      <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D68F"/><stop offset="1" stop-color="#F2A541"/></linearGradient>
    </defs>
    <ellipse cx="205" cy="${y + h + 14}" rx="95" ry="10" fill="#000" opacity=".35"/>
    <path d="M268 ${y + 6} l20 -12 v${h} l-20 12z" fill="url(#${id}s)"/>
    <path d="M132 ${y + 6} l20 -12 h136 l-20 12z" fill="#fbf8f1"/>
    <rect x="132" y="${y + 6}" width="136" height="${h}" rx="6" fill="url(#${id}f)"/>
    ${seams}
    <rect x="196" y="${y + 30}" width="8" height="${Math.min(70, h * 0.4)}" rx="4" fill="url(#${id}l)"/>
    <rect x="196" y="${y + 30}" width="8" height="${Math.min(70, h * 0.4)}" rx="4" fill="#F2A541" opacity=".5" filter="blur(4px)"/>
    <text x="200" y="${y + h - 16}" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#0b1b33" opacity=".55" letter-spacing="2">SOLVANTA</text>
  </svg>`;
}

function inverter({ small = false } = {}) {
  const id = `i${uid++}`;
  const w = small ? 150 : 180;
  const h = small ? 170 : 210;
  const x = 200 - w / 2;
  const y = 200 - h / 2;
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4256"/><stop offset="1" stop-color="#151b28"/></linearGradient>
      <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1222"/><stop offset="1" stop-color="#05080f"/></linearGradient>
    </defs>
    <ellipse cx="205" cy="${y + h + 16}" rx="${w * 0.55}" ry="9" fill="#000" opacity=".35"/>
    <path d="M${x + w} ${y + 8} l14 -10 v${h} l-14 10z" fill="#0d121c"/>
    <path d="M${x} ${y + 8} l14 -10 h${w} l-14 10z" fill="#4b5368"/>
    <rect x="${x}" y="${y + 8}" width="${w}" height="${h}" rx="10" fill="url(#${id}f)"/>
    <rect x="${x}" y="${y + 8}" width="${w}" height="${h}" rx="10" fill="none" stroke="#fff" stroke-opacity=".12"/>
    <rect x="${x + 22}" y="${y + 34}" width="${w - 44}" height="${h * 0.34}" rx="6" fill="url(#${id}d)" stroke="#E8C36A" stroke-opacity=".3"/>
    <text x="${x + 34}" y="${y + 34 + h * 0.22}" font-family="monospace" font-size="${small ? 18 : 22}" fill="#E8C36A">${small ? '2,9' : '4,2'} kW</text>
    <path d="M${x + 34} ${y + 34 + h * 0.28} h${(w - 68) * 0.7}" stroke="#F2A541" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="${x + w / 2}" cy="${y + h - 30}" r="5" fill="#2BB673"/>
    <circle cx="${x + w / 2}" cy="${y + h - 30}" r="10" fill="#2BB673" opacity=".25"/>
    <g stroke="#000" stroke-opacity=".3">${[0, 1, 2, 3].map((i) => `<path d="M${x + 22} ${y + h * 0.62 + i * 8} h${w - 44}"/>`).join('')}</g>
  </svg>`;
}

function charger() {
  const id = `c${uid++}`;
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f1e7"/><stop offset="1" stop-color="#cfc7b9"/></linearGradient>
    </defs>
    <ellipse cx="200" cy="352" rx="100" ry="9" fill="#000" opacity=".35"/>
    <rect x="140" y="60" width="120" height="180" rx="30" fill="url(#${id}f)"/>
    <rect x="140" y="60" width="120" height="180" rx="30" fill="none" stroke="#fff" stroke-opacity=".6"/>
    <circle cx="200" cy="130" r="30" fill="#0b1b33"/>
    <circle cx="200" cy="130" r="30" fill="none" stroke="#F2A541" stroke-width="3" stroke-dasharray="140 200" stroke-linecap="round" transform="rotate(-90 200 130)"/>
    <path d="M203 113 l-12 20 h10 l-3 14 12 -20 h-10z" fill="#F3D68F"/>
    <rect x="182" y="196" width="36" height="22" rx="8" fill="#0b1b33"/>
    <path d="M200 218 C 200 280, 120 270, 130 330 S 250 350, 265 320" fill="none" stroke="#1b2338" stroke-width="9" stroke-linecap="round"/>
    <rect x="252" y="300" width="34" height="22" rx="7" fill="#0b1b33" transform="rotate(-25 269 311)"/>
  </svg>`;
}

function pack({ panels = 10, battery: withBattery = false } = {}) {
  const id = `k${uid++}`;
  const cols = panels > 10 ? 7 : 5;
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3346"/><stop offset="1" stop-color="#141a27"/></linearGradient>
      <linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#efe8db"/><stop offset="1" stop-color="#c9c1b3"/></linearGradient>
      <radialGradient id="${id}g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F2A541" stop-opacity=".9"/><stop offset="1" stop-color="#F2A541" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="200" cy="330" rx="150" ry="12" fill="#000" opacity=".35"/>
    <rect x="90" y="200" width="220" height="125" fill="url(#${id}w)"/>
    <rect x="120" y="240" width="54" height="85" fill="#1a2234"/>
    <rect x="120" y="240" width="54" height="85" fill="#F2A541" opacity=".35"/>
    <rect x="200" y="235" width="80" height="50" fill="#1a2234"/>
    <rect x="200" y="235" width="80" height="50" fill="#F3D68F" opacity=".45"/>
    <path d="M70 205 L200 95 L330 205 Z" fill="url(#${id}r)"/>
    <g transform="translate(200 150) skewX(-0) translate(-200 -150)">
      <path d="M102 196 L200 113 L298 196 Z" fill="none"/>
      <g fill="#0e1830" stroke="#3a5288" stroke-width=".7">
        ${(() => {
          let s = '';
          const rows = 2;
          for (let r = 0; r < rows; r++) {
            const yy = 150 + r * 22;
            const span = 70 + r * 40;
            const n = r === 0 ? cols - 1 : cols;
            const w = (span * 2) / n;
            for (let c = 0; c < n; c++) {
              const x0 = 200 - span + c * w;
              s += `<path d="M${(x0 + 2).toFixed(1)} ${yy + 20} L${(x0 + w * 0.92 + 4).toFixed(1)} ${yy + 20} L${(x0 + w * 0.92 + 8).toFixed(1)} ${yy} L${(x0 + 6).toFixed(1)} ${yy} Z"/>`;
            }
          }
          return s;
        })()}
      </g>
    </g>
    <circle cx="320" cy="80" r="60" fill="url(#${id}g)"/>
    <circle cx="320" cy="80" r="16" fill="#F3D68F"/>
    ${withBattery ? `<g><rect x="300" y="250" width="34" height="75" rx="4" fill="#f6f1e7" stroke="#0b1b33" stroke-opacity=".2"/><rect x="314" y="262" width="5" height="26" rx="2.5" fill="#F2A541"/></g>` : ''}
    <g font-family="monospace" font-size="11" fill="#E8C36A"><text x="70" y="365">${panels} × AURORA 430${withBattery ? ' · HAVEN 10' : ''}</text></g>
  </svg>`;
}

export function productArt(p) {
  const o = p.artOpt || {};
  switch (p.art) {
    case 'panel':
      return panel();
    case 'panel-glass':
      return panel({ frame: '#11151e', cell: ['#203868', '#0d1730'], glassSheen: 0.5, bifacial: true });
    case 'panel-silver':
      return panel({ frame: '#9aa3b3', cell: ['#22345c', '#0f1a33'], glassSheen: 0.3 });
    case 'battery':
      return battery(o);
    case 'inverter':
      return inverter(o);
    case 'charger':
      return charger();
    case 'package':
      return pack(o);
    default:
      return panel();
  }
}
