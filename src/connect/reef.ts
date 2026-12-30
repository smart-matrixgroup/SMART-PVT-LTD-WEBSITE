// Footer reef scenery, drawn here (no outside artwork): misty far rocks, two coral reefs that sit in the
// bottom corners, and a sandy floor. Shapes come from a seeded random generator, so every build is identical.

const rng = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const f = (n: number) => n.toFixed(1);

// smooth closed blob through jittered points (Catmull-Rom turned into cubic Béziers)
function blob(cx: number, cy: number, rx: number, ry: number, seed: number, n = 9, jitter = 0.22, flat = 0.55) {
  const r = rng(seed);
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const k = 1 + (r() - 0.5) * 2 * jitter;
    let y = cy + Math.sin(a) * ry * k;
    y = Math.min(y, cy + ry * flat); // rocks sit flat on the sand
    pts.push([cx + Math.cos(a) * rx * k, y]);
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + ' Z';
}

const rock = (cx: number, cy: number, rx: number, ry: number, seed: number, tone = 'rock') =>
  `<path d="${blob(cx, cy, rx, ry, seed)}" fill="url(#rf-${tone})"/>` +
  `<path d="${blob(cx - rx * 0.12, cy - ry * 0.28, rx * 0.62, ry * 0.42, seed + 3, 7, 0.3, 0.9)}" fill="#fff" opacity=".08"/>` +
  `<path d="M${f(cx - rx * 0.5)} ${f(cy - ry * 0.05)} q${f(rx * 0.2)} ${f(ry * 0.25)} ${f(rx * 0.45)} ${f(ry * 0.18)}" stroke="#0b2140" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>`;

// branching coral: a stem that splits two or three times
function coral(x: number, y: number, len: number, ang: number, depth: number, w: number, color: string, seed: number) {
  const r = rng(seed);
  const segs: string[] = [];
  const grow = (x0: number, y0: number, l: number, a: number, d: number, sw: number) => {
    const x1 = x0 + Math.sin(a) * l, y1 = y0 - Math.cos(a) * l;
    const bend = (r() - 0.5) * l * 0.4;
    segs.push(`<path d="M${f(x0)} ${f(y0)} Q${f((x0 + x1) / 2 + bend)} ${f((y0 + y1) / 2)} ${f(x1)} ${f(y1)}" stroke-width="${f(sw)}"/>`);
    if (d <= 0) { segs.push(`<circle cx="${f(x1)}" cy="${f(y1)}" r="${f(sw * 0.55)}"/>`); return; }
    const kids = r() < 0.35 ? 3 : 2;
    for (let i = 0; i < kids; i++) {
      const spread = (i / (kids - 1) - 0.5) * (0.9 + r() * 0.4);
      grow(x1, y1, l * (0.62 + r() * 0.2), a + spread, d - 1, sw * 0.72);
    }
  };
  grow(x, y, len, ang, depth, w);
  return `<g class="rf-sway" style="transform-origin:${f(x)}px ${f(y)}px;--sd:${f(-r() * 4)}s" stroke="${color}" fill="${color}" stroke-linecap="round">${segs.join('')}</g>`;
}

// tube sponges
const tubes = (x: number, y: number, seed: number, color = '#a855f7') => {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < 3; i++) {
    const h = 26 + r() * 30, w = 11 + r() * 5, tx = x + i * 13 - 10, ty = y - h;
    s += `<rect x="${f(tx)}" y="${f(ty)}" width="${f(w)}" height="${f(h)}" rx="${f(w / 2)}" fill="${color}"/>` +
      `<rect x="${f(tx + 2)}" y="${f(ty + 3)}" width="${f(w * 0.28)}" height="${f(h - 8)}" rx="2" fill="#fff" opacity=".18"/>` +
      `<ellipse cx="${f(tx + w / 2)}" cy="${f(ty + 3)}" rx="${f(w / 2 - 1.5)}" ry="2.6" fill="#3b0764" opacity=".7"/>`;
  }
  return `<g class="rf-sway" style="transform-origin:${f(x)}px ${f(y)}px;--sd:-1.3s">${s}</g>`;
};

// ribbon seaweed
const weed = (x: number, y: number, h: number, color: string, sd: number) =>
  `<path class="rf-sway rf-weed" style="transform-origin:${f(x)}px ${f(y)}px;--sd:${sd}s" d="M${f(x)} ${f(y)} C${f(x - 10)} ${f(y - h * 0.3)} ${f(x + 12)} ${f(y - h * 0.55)} ${f(x - 2)} ${f(y - h)} C${f(x + 6)} ${f(y - h * 0.6)} ${f(x - 4)} ${f(y - h * 0.35)} ${f(x + 6)} ${f(y)} Z" fill="${color}"/>`;

const star = (x: number, y: number, s: number, rot: number) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + rot, rr = i % 2 ? s * 0.42 : s;
    d += (i ? 'L' : 'M') + f(x + Math.sin(a) * rr) + ' ' + f(y - Math.cos(a) * rr);
  }
  return `<path d="${d}Z" fill="#fb923c" stroke="#ea580c" stroke-width="1.2" stroke-linejoin="round"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(s * 0.18)}" fill="#fdba74"/>`;
};

const pebble = (x: number, y: number, rx: number, ry: number) =>
  `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#rf-rock)"/><ellipse cx="${f(x - rx * 0.2)}" cy="${f(y - ry * 0.35)}" rx="${f(rx * 0.5)}" ry="${f(ry * 0.3)}" fill="#fff" opacity=".18"/>`;

const defs = `<defs>
  <linearGradient id="rf-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d8fb5"/><stop offset=".55" stop-color="#40618a"/><stop offset="1" stop-color="#253f63"/></linearGradient>
  <linearGradient id="rf-rock2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c9cc0"/><stop offset="1" stop-color="#3b5a82"/></linearGradient>
</defs>`;

// left reef: anchored to the bottom-left corner, 460 x 300 box
export const reefLeft = `${defs}
${rock(70, 238, 120, 70, 3)}
${rock(210, 262, 80, 42, 8, 'rock2')}
${coral(40, 196, 30, -0.2, 3, 7, '#fb7185', 21)}
${coral(120, 186, 26, 0.15, 3, 6, '#fbbf24', 22)}
${tubes(176, 236, 5)}
${weed(24, 300, 150, '#16a34a', -0.4)}${weed(44, 300, 110, '#22c55e', -1.6)}${weed(250, 300, 90, '#15803d', -0.9)}
${coral(300, 290, 30, 0.1, 3, 6.5, '#f472b6', 23)}
${coral(350, 296, 20, -0.25, 2, 5, '#fb923c', 24)}
${weed(380, 300, 70, '#4ade80', -2.1)}
${pebble(150, 292, 18, 8)}${pebble(410, 296, 12, 6)}
${star(250, 290, 13, 0.3)}`;

// right reef: an arch of rock with coral, anchored to the bottom-right corner, 460 x 320 box
export const reefRight = `${defs}
<path d="${blob(330, 200, 140, 110, 41, 10, 0.16, 0.95)} M300 268 Q300 214 336 212 Q372 214 372 268 Z" fill="url(#rf-rock)" fill-rule="evenodd"/>
<path d="${blob(300, 150, 80, 40, 44, 8, 0.25, 0.9)}" fill="#fff" opacity=".07"/>
${rock(420, 288, 60, 50, 12, 'rock2')}
${rock(190, 300, 70, 32, 15)}
${coral(260, 108, 26, -0.2, 3, 6, '#fb7185', 31)}
${coral(380, 98, 24, 0.3, 3, 5.5, '#fbbf24', 32)}
${coral(330, 96, 20, 0, 2, 5, '#c084fc', 33)}
${tubes(430, 246, 9, '#c026d3')}
${weed(150, 320, 96, '#22c55e', -0.7)}${weed(440, 320, 130, '#16a34a', -1.9)}${weed(120, 320, 70, '#4ade80', -2.6)}
${coral(80, 316, 28, 0.15, 3, 6, '#fb923c', 34)}
${coral(40, 320, 20, -0.3, 2, 5, '#f472b6', 35)}
${pebble(240, 316, 16, 7)}
${star(110, 304, 11, 1.1)}`;

// far, misty rocks along the floor (1440 x 240, cropped to fit)
const far = rng(77);
let farRocks = '';
for (let i = 0; i < 9; i++) {
  const x = 60 + i * 165 + far() * 40, rx = 70 + far() * 60, ry = 36 + far() * 46;
  farRocks += `<path d="${blob(x, 240 - ry * 0.4, rx, ry, 100 + i, 8, 0.25, 0.4)}"/>`;
}
let nearRocks = '';
for (let i = 0; i < 6; i++) {
  const x = 140 + i * 240 + far() * 60, rx = 60 + far() * 40, ry = 26 + far() * 24;
  nearRocks += `<path d="${blob(x, 240 - ry * 0.3, rx, ry, 200 + i, 8, 0.25, 0.3)}"/>`;
}
export const reefFar = `<g fill="#4fa3d8" opacity=".55">${farRocks}</g><g fill="#3d86c2" opacity=".6">${nearRocks}</g>`;

// the sand: a gentle wavy top edge
export const sandPath = 'M0 40 C180 18 360 30 540 26 C720 22 900 6 1080 20 C1260 32 1350 22 1440 28 V120 H0 Z';
