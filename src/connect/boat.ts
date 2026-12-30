// The footer's fishing boat: a clinker-built wooden sailing dinghy with a sailor boy fishing.
// Drawn in a 310 x 190 box. Fixed points other code relies on (see connect.css):
//   rod tip (300, 26) where the fishing line starts, waterline about y 152,
//   rod-arm pivot (108, 90), seagull head pivot (268, 97).

type P = [number, number];
const q = (a: P, c: P, b: P, t: number): P => {
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
};
const f = (n: number) => n.toFixed(1);

// near gunwale and far gunwale
const NEAR: [P, P, P] = [[24, 124], [150, 134], [288, 106]];
const FAR: [P, P, P] = [[31, 118], [150, 103], [284, 101]];
const near = (t: number) => q(...NEAR, t);
const far = (t: number) => q(...FAR, t);

const HULL = 'M24 124 Q150 134 288 106 L283 124 Q268 156 230 166 Q150 177 70 170 Q36 162 24 124 Z';
const INSIDE = 'M24 124 Q26 118 31 118 Q150 103 284 101 Q289 103 288 106 Q150 134 24 124 Z';

// ribs inside the far side of the hull
const ribs = Array.from({ length: 11 }, (_, i) => {
  const t = 0.06 + i * 0.088;
  const [x, y] = far(t);
  const [, ny] = near(t);
  const len = Math.max(4, (ny - y) * 0.55);
  return `<path d="M${f(x)} ${f(y + 1.5)} q1.2 ${f(len * 0.5)} 0.6 ${f(len)}" stroke="#2a1306" stroke-width="2.6" stroke-linecap="round" opacity=".55"/><path d="M${f(x + 1.3)} ${f(y + 2)} q1 ${f(len * 0.45)} 0.4 ${f(len * 0.9)}" stroke="#a8683a" stroke-width=".8" opacity=".5"/>`;
}).join('');

// a seat (thwart) running from the near side to the far side
const seat = (t: number, w: number) => {
  const a = near(t), b = near(t + w), c = far(t + w), d = far(t);
  const drop = 5;
  const top = `M${f(a[0])} ${f(a[1] - drop)} L${f(b[0])} ${f(b[1] - drop)} L${f(c[0])} ${f(c[1] + 2)} L${f(d[0])} ${f(d[1] + 2)} Z`;
  const edge = `M${f(a[0])} ${f(a[1] - drop)} L${f(b[0])} ${f(b[1] - drop)} L${f(b[0])} ${f(b[1] - drop + 3.2)} L${f(a[0])} ${f(a[1] - drop + 3.2)} Z`;
  return `<path d="${top}" fill="url(#bxSeat)"/><path d="${edge}" fill="#7a4220"/><path d="M${f(d[0] + 2)} ${f(d[1] + 3)} L${f(a[0] + 2)} ${f(a[1] - drop - 1)}" stroke="rgba(255,230,190,.35)" stroke-width=".8"/>`;
};

// clinker strakes: a shadow line with a lit edge just under it
const strakes = [
  ['M27 137 Q150 147 285 120'],
  ['M33 148 Q150 159.5 279 132.5'],
  ['M44 158.5 Q150 169.5 268 144.5'],
].map(([d]) => `<path d="${d}" stroke="#3a1a08" stroke-width="2.2" opacity=".6"/><path d="${d}" stroke="#f3b47a" stroke-width="1" opacity=".35" transform="translate(0 1.8)"/>`).join('');

// a little wood grain
const grain = [
  'M40 131 Q90 134 140 136 Q190 135 250 124',
  'M60 142 Q110 147 170 147 Q215 144 262 134',
  'M50 154 Q120 161 180 160 Q225 156 255 146',
  'M80 165 Q140 170 200 166',
].map((d) => `<path d="${d}" stroke="#4a2008" stroke-width=".6" opacity=".22"/>`).join('');

export const boatSvg = `
<defs>
  <clipPath id="bxHullClip"><path d="${HULL}"/></clipPath>
  <linearGradient id="bxHull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d58a47"/><stop offset=".35" stop-color="#b0652f"/><stop offset=".75" stop-color="#7d401b"/><stop offset="1" stop-color="#4e250d"/></linearGradient>
  <linearGradient id="bxHullSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd59a" stop-opacity=".28"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
  <linearGradient id="bxInside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1d0b"/><stop offset="1" stop-color="#6e3b1b"/></linearGradient>
  <linearGradient id="bxSeat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecb072"/><stop offset="1" stop-color="#b8743c"/></linearGradient>
  <linearGradient id="bxMast" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a2c14"/><stop offset=".45" stop-color="#a87444"/><stop offset="1" stop-color="#4a2c14"/></linearGradient>
  <linearGradient id="bxSail" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#fffdf6"/><stop offset=".55" stop-color="#f1e6cb"/><stop offset="1" stop-color="#d8c69c"/></linearGradient>
  <radialGradient id="bxSkin" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#f7d2a6"/><stop offset=".65" stop-color="#e4ad73"/><stop offset="1" stop-color="#c98d55"/></radialGradient>
  <linearGradient id="bxShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b1533" stop-opacity=".35"/><stop offset=".35" stop-color="#0b1533" stop-opacity="0"/><stop offset=".6" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#0b1533" stop-opacity=".4"/></linearGradient>
  <linearGradient id="bxCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d5deea"/></linearGradient>
  <linearGradient id="bxBrim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b4458"/><stop offset=".5" stop-color="#0f1422"/><stop offset="1" stop-color="#05070d"/></linearGradient>
  <radialGradient id="bxReel" cx=".35" cy=".35"><stop offset="0" stop-color="#e5e7eb"/><stop offset="1" stop-color="#4b5563"/></radialGradient>
  <radialGradient id="bxWarm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
  <pattern id="bxStripe" width="6" height="5.4" patternUnits="userSpaceOnUse"><rect width="6" height="5.4" fill="#f8fafc"/><rect y="3" width="6" height="2.2" fill="#1e3a8a"/></pattern>
</defs>

<!-- rigging behind the sail -->
<path d="M165 10 L32 117 M165 10 L284 102" stroke="#2a1a0c" stroke-width=".8" opacity=".55"/>

<!-- inside of the boat -->
<path d="${INSIDE}" fill="url(#bxInside)"/>
${ribs}
<path d="M31 118 Q150 103 284 101" stroke="#6b3416" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<path d="M32 116.4 Q150 101.4 283 99.6" stroke="#e7a96d" stroke-width="1.1" fill="none" opacity=".8"/>
${seat(0.12, 0.07)}
${seat(0.66, 0.07)}

<!-- mast, boom and sail -->
<rect x="162.6" y="8" width="5" height="114" rx="2" fill="url(#bxMast)"/>
<path d="M169 24 L169 108 L242 106 Q218 62 169 24 Z" fill="url(#bxSail)" stroke="#cdbb90" stroke-width="1"/>
<path d="M169 44 Q196 74 226 102 M169 70 Q190 86 210 104" stroke="#b9a273" stroke-width="1" fill="none" opacity=".35"/>
<path d="M172 30 L172 104" stroke="#fff" stroke-width="1.4" opacity=".6"/>
<g fill="none" stroke="#2563ff" stroke-width="2.6" stroke-linecap="round"><circle cx="196" cy="64" r="3.6"/><path d="M196 67.6 V89 M189 73 H203 M185 82 Q196 97 207 82"/></g>
<path d="M164 109 L244 107" stroke="#5a3519" stroke-width="3.4" stroke-linecap="round"/>
<path class="cx-flag" d="M167 9 Q178 5 188 10 Q198 15 208 11 L208 25 Q198 29 188 24 Q178 19 167 23 Z" fill="url(#cxgFlag)"/>
<text class="cx-flag" x="188" y="20.5" text-anchor="middle" font-family="Sora, sans-serif" font-size="7" font-weight="700" fill="#fff">SMART</text>
<circle cx="165" cy="7" r="2.4" fill="#d4a24c"/>

<!-- lantern on the stern -->
<circle class="cx-lamp-glow" cx="45" cy="94" r="24" fill="url(#cxgLamp)"/>
<path d="M34 120 V82 M34 84 H45" stroke="#3b2210" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M45 84 V87" stroke="#3b2210" stroke-width="1.2"/>
<path d="M40.5 88 H49.5 L48.5 101 H41.5 Z" fill="#ffe08a" stroke="#2a1a0c" stroke-width="1.3"/>
<path d="M43 90 V99" stroke="#fff" stroke-width="1.2" opacity=".7"/>
<path d="M39.5 88 H50.5 M40.5 101 H49.5" stroke="#2a1a0c" stroke-width="2.2" stroke-linecap="round"/>

<!-- the sailor boy, sitting on the seat -->
<g class="cx-sailor">
  <!-- far arm, behind the body -->
  <path d="M91 94 Q100 108 122 106" stroke="#cbd5e1" stroke-width="7.5" stroke-linecap="round" fill="none"/>
  <path d="M91 94 Q100 108 122 106" stroke="url(#bxStripe)" stroke-width="7.5" stroke-linecap="round" fill="none" opacity=".9"/>
  <!-- body in a striped shirt with a sailor collar -->
  <path d="M84 127 L85 99 Q86 88 96 86 L104 86 Q114 88 115.5 99 L117 127 Z" fill="url(#bxStripe)"/>
  <path d="M84 127 L85 99 Q86 88 96 86 L104 86 Q114 88 115.5 99 L117 127 Z" fill="url(#bxShade)"/>
  <path d="M88 87 L100 104 L112 87 L109 85.5 L100 97 L91 85.5 Z" fill="#1e3a8a"/>
  <path d="M89.6 88.6 L100 102 L110.4 88.6" stroke="#fff" stroke-width=".9" fill="none"/>
  <path d="M96.5 97 L100 101 L103.5 97 L102 108 L100 111 L98 108 Z" fill="#dc2626"/>
  <path d="M98.3 99 L100 101 L101.7 99" stroke="#7f1d1d" stroke-width=".8" fill="none"/>
  <!-- neck and head -->
  <path d="M96 76 H104.5 V86 Q100 89 96 86 Z" fill="#cf9560"/>
  <path d="M89 68 Q89 56 100.5 56 Q112 56 112.5 67 Q113 78 105 82.5 Q100.5 84 96.5 82.5 Q90 79.5 89 68 Z" fill="url(#bxSkin)"/>
  <path d="M111.5 69 Q114 71.5 111.4 74" stroke="#b77c47" stroke-width="1.3" fill="#e4ad73"/>
  <ellipse cx="90.6" cy="70.5" rx="2.6" ry="3.6" fill="#d9995e"/><path d="M90.2 68.8 Q91.6 70.5 90.4 72.4" stroke="#a8683a" stroke-width=".8" fill="none"/>
  <path d="M102.6 64.6 Q105 63.4 107.2 64.4 M108.8 64.4 Q110.6 63.8 112 64.8" stroke="#3a2212" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <ellipse cx="105" cy="68" rx="1.9" ry="1.4" fill="#fff"/><circle cx="105.5" cy="68" r="1.15" fill="#2a1a0c"/><circle cx="105.9" cy="67.6" r=".38" fill="#fff"/>
  <ellipse cx="110.3" cy="68" rx="1.4" ry="1.25" fill="#fff"/><circle cx="110.7" cy="68" r=".95" fill="#2a1a0c"/>
  <ellipse cx="108.4" cy="75" rx="3" ry="1.8" fill="#f08080" opacity=".28"/>
  <path d="M104.6 77.2 Q107.6 79.6 110.6 77.4" stroke="#8a3c22" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <path d="M93 80 Q100 85 107 81.5" stroke="#b0753f" stroke-width="1" fill="none" opacity=".5"/>
  <!-- hair -->
  <path d="M88.4 70 Q86 60 92 56.5 Q100 52 109 56 Q113.5 58.5 113 64 Q108 60.5 101 61.5 Q95 61.5 92.4 66 Q91.6 69 90.6 71 Z" fill="#2b170a"/>
  <path d="M93 58.6 Q100 56 107 57.6" stroke="#6b3f1f" stroke-width="1" fill="none" opacity=".7"/>
  <!-- sailor cap -->
  <path d="M84.5 58.5 Q86 47 100 46 Q114 47 115.5 58.5 Q100 54 84.5 58.5 Z" fill="url(#bxCap)"/>
  <ellipse cx="100" cy="47.4" rx="10.5" ry="2.2" fill="#eef2f7"/>
  <path d="M85 59.4 Q100 54.4 115 59.4 L115 63.4 Q100 58.6 85 63.4 Z" fill="#1e3a8a"/>
  <path d="M85 59.4 Q100 54.4 115 59.4" stroke="#3b5bdb" stroke-width=".8" fill="none"/>
  <text x="100" y="62.2" text-anchor="middle" font-family="Sora, sans-serif" font-size="3.2" font-weight="700" fill="#fbbf24" letter-spacing=".4">SMART</text>
  <path class="cx-ribbon" d="M86 61 Q81 66 82 73 L84.4 72.6 Q84 67 87.4 62.6 Z" fill="#1e3a8a"/>
  <path d="M101 63.4 Q112 61 120 65.4 Q111 67 101 65 Z" fill="url(#bxBrim)"/>
  <path d="M103 63.6 Q111 62.2 117 64.6" stroke="#6b7280" stroke-width=".7" fill="none"/>
  <path d="M101 65.4 Q110 66.4 118 66" stroke="#000" stroke-width="1.4" opacity=".18" fill="none"/>
  <!-- near arm, hands, reel and the rod -->
  <g class="cx-rod-arm">
    <path d="M109 92 Q117 104 124 108" stroke="#f8fafc" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M109 92 Q117 104 124 108" stroke="url(#bxStripe)" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M109 92 Q117 104 124 108" stroke="#0b1533" stroke-width="8" stroke-linecap="round" fill="none" opacity=".18"/>
    <path d="M122 107 Q127 107.4 130 104.4" stroke="#e4ad73" stroke-width="5.6" stroke-linecap="round" fill="none"/>
    <path d="M118 113 Q150 88 175 74" stroke="#1f140b" stroke-width="3.4" stroke-linecap="round" fill="none"/>
    <path d="M118 113 Q210 46 300 26" stroke="#2b1d12" stroke-width="1.7" stroke-linecap="round" fill="none"/>
    <path d="M150 89 Q190 64 220 51" stroke="#7b5a3a" stroke-width=".6" fill="none" opacity=".7"/>
    <circle cx="205" cy="55" r="1.3" fill="none" stroke="#cbd5e1" stroke-width=".7"/><circle cx="255" cy="37" r="1.1" fill="none" stroke="#cbd5e1" stroke-width=".7"/>
    <circle cx="124" cy="113.5" r="4.4" fill="url(#bxReel)" stroke="#1f2937" stroke-width=".8"/>
    <path d="M124 113.5 L127.5 117" stroke="#1f2937" stroke-width="1.4" stroke-linecap="round"/>
    <ellipse cx="131.2" cy="102.4" rx="3.8" ry="3.2" fill="url(#bxSkin)"/>
    <ellipse cx="121.6" cy="108.4" rx="3.6" ry="3" fill="url(#bxSkin)"/>
    <path d="M129.2 100.6 Q132 101.4 133.6 103.6" stroke="#b77c47" stroke-width=".7" fill="none"/>
  </g>
</g>

<!-- near side of the hull: clinker planks, a painted stripe and the name -->
<path d="${HULL}" fill="url(#bxHull)"/>
<g clip-path="url(#bxHullClip)" fill="none">
  ${grain}
  ${strakes}
  <path d="M26 130 Q150 141 286 112" stroke="#2563ff" stroke-width="4.6"/>
  <path d="M27 134.6 Q150 145.6 285 116.6" stroke="#48d6ff" stroke-width="1.5"/>
  <path d="${HULL}" fill="url(#bxHullSide)"/>
  <ellipse cx="52" cy="132" rx="40" ry="20" fill="url(#bxWarm)"/>
  <path d="M20 160 Q150 182 290 140 L290 190 L20 190 Z" fill="#000" opacity=".25"/>
</g>
<g transform="rotate(-5 153 151)"><rect x="118" y="143" width="70" height="17" rx="4" fill="#fdf6e3" stroke="#6b3416" stroke-width="1.6"/><rect x="120.5" y="145.4" width="65" height="12.2" rx="2.6" fill="none" stroke="#d4b07a" stroke-width=".7"/><text x="153" y="155.4" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" letter-spacing="1.8" fill="#1e3a8a">SMART</text></g>
<!-- gunwale -->
<path d="M24 124 Q150 134 288 106" stroke="#5e2c10" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M25.4 121.8 Q150 131.6 287.4 103.8" stroke="#f0b57a" stroke-width="1.5" fill="none"/>
<path d="M24 127 Q150 137 288 109" stroke="#2a1306" stroke-width="1.2" fill="none" opacity=".5"/>
<!-- bow stem, stern and a rope -->
<path d="M286 108 Q295.5 94 290 81" stroke="#5e2c10" stroke-width="6.5" fill="none" stroke-linecap="round"/>
<path d="M287.6 104 Q294 93.5 290.4 83" stroke="#d9965a" stroke-width="1.2" fill="none"/>
<path d="M25 124 Q18 112 22 100" stroke="#5e2c10" stroke-width="5.4" fill="none" stroke-linecap="round"/>
<path d="M289 112 Q299 130 293.5 146" stroke="#d4b07a" stroke-width="2.4" fill="none"/>
<path d="M289 112 Q299 130 293.5 146" stroke="#8a6a3a" stroke-width="2.4" fill="none" stroke-dasharray="1.2 2"/>
<circle cx="293.5" cy="149.4" r="3.4" fill="none" stroke="#c9a46a" stroke-width="2"/>

<!-- a seagull resting on the bow -->
<g class="cx-gull">
  <path d="M258 106 V111 M264 106 V110" stroke="#f59e0b" stroke-width="1.3"/>
  <path d="M252 101 L244.5 98 L247.6 104.4 Z" fill="#475569"/>
  <ellipse cx="261" cy="101" rx="10" ry="6.2" fill="#fff"/>
  <ellipse cx="261" cy="103.6" rx="8" ry="3" fill="#e2e8f0"/>
  <path d="M253.6 99 Q263 93.6 269.6 101 Q262 104.4 253.6 99 Z" fill="#94a3b8"/>
  <path d="M254 99.4 Q258 101.6 262 101.8" stroke="#334155" stroke-width=".9" fill="none"/>
  <g class="cx-gull-head"><circle cx="269.5" cy="94" r="4.8" fill="#fff"/><path d="M273.6 93.6 L280.4 95 L273.6 96.4 Z" fill="#f59e0b"/><circle cx="279" cy="95.4" r=".7" fill="#dc2626"/><circle cx="271" cy="93" r="1" fill="#111"/></g>
</g>
`;
