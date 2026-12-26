// Renders public/og-free-qr.jpg (the card shown when findoursmart.com/free-qr is shared).
// The QR on it is real and opens the page. Needs playwright-core and Chrome:  node scripts/og-free-qr.mjs
// After a change, raise ?v= on ogImage in src/pages/free-qr.astro so WhatsApp and Facebook refetch it.
import { chromium } from 'playwright-core';
import { writeFileSync, unlinkSync } from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const ROOT = process.env.SITE_ROOT || 'D:/PROJECTS/SMART PROJECTS/SMART-PVT-LTD-WEBSITE';
const PUB = pathToFileURL(ROOT + '/public').href;
const lib = createRequire(ROOT + '/package.json')('qrcode-generator');
const q = (lib.default ?? lib)(0, 'H');
q.addData('https://findoursmart.com/free-qr'); q.make();
const n = q.getModuleCount(), box = Math.round(n * 0.24) | 1, a = (n - box) / 2;
let dots = '';
for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
  const eye = (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  const mid = x >= a && x < a + box && y >= a && y < a + box;
  if (q.isDark(y, x) && !eye && !mid) dots += `<rect x="${x + 0.02}" y="${y + 0.02}" width=".96" height=".96" rx=".28"/>`;
}
for (const [x, y] of [[0, 0], [n - 7, 0], [0, n - 7]])
  dots += `<rect x="${x}" y="${y}" width="7" height="7" rx="1.6"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" rx="1" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".7" fill="#2563ff"/>`;

const st = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
const I = {
  chat: `<svg viewBox="0 0 24 24" ${st}><path d="M3.500 20.500 5 16.300A8.500 8.500 0 1 1 8.200 19.300Z"/><path d="M8.500 11.500h7M8.500 14.500h4"/></svg>`,
  wifi: `<svg viewBox="0 0 24 24" ${st}><path d="M2.500 9a14 14 0 0 1 19 0M6 12.800a9 9 0 0 1 12 0M9.200 16.400a4.200 4.200 0 0 1 5.600 0"/><circle cx="12" cy="19.600" r=".6" fill="currentColor"/></svg>`,
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.500 2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400l-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.9Z"/></svg>',
  globe: `<svg viewBox="0 0 24 24" ${st}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18"/></svg>`,
  ok: `<svg viewBox="0 0 24 24" ${st} style="stroke-width:3"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>`,
};
const tile = (i, t1, t2, css) => `<i class="t" style="--a:${t1};--b:${t2};${css}">${I[i]}</i>`;

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Sora;src:url(${PUB}/fonts/sora-latin.woff2) format('woff2');font-weight:100 800}
@font-face{font-family:Jak;src:url(${PUB}/fonts/jakarta-latin.woff2) format('woff2');font-weight:200 800}
*{box-sizing:border-box;margin:0;padding:0}
body{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Jak;color:#fff;-webkit-font-smoothing:antialiased;
 background:radial-gradient(620px 560px at 900px 315px,#2563ff 0,rgba(37,99,255,.35) 45%,transparent 72%),radial-gradient(420px 320px at 0 100%,rgba(72,214,255,.22),transparent 70%),#050b24}
.copy{position:absolute;left:64px;top:0;width:600px;height:630px;display:flex;flex-direction:column;justify-content:center}
.brand{width:178px;margin:0 0 30px -4px}
h1{font-family:Sora;font-weight:700;font-size:84px;line-height:1;letter-spacing:-.05em}
h1 b{display:block;font-weight:700;background:linear-gradient(95deg,#9fe7ff,#48d6ff 60%,#7fb0ff);-webkit-background-clip:text;color:transparent;padding-bottom:10px}
ul{list-style:none;display:flex;gap:24px;margin-top:24px}
li{display:flex;align-items:center;gap:9px;font-size:25px;font-weight:600;white-space:nowrap}
li svg{width:26px;height:26px;padding:4px;border-radius:50%;color:#04122e;background:#48d6ff}
.url{align-self:flex-start;margin-top:38px;padding:17px 30px 19px;border-radius:99px;font-size:29px;font-weight:700;letter-spacing:-.01em;color:#0a1230;background:#fff}
.card{position:absolute;left:722px;top:93px;width:356px;padding:32px 32px 22px;border-radius:40px;background:#fff;box-shadow:0 50px 90px -30px rgba(0,0,0,.75),0 0 0 10px rgba(255,255,255,.12);text-align:center;color:#0a1230;font:700 32px/1.2 Sora;letter-spacing:-.035em}
.qr{position:relative;display:block;width:292px;height:292px;margin-bottom:20px}
.qr svg{display:block;width:100%}.qr img{position:absolute;left:50%;top:50%;width:62px;height:62px;transform:translate(-50%,-50%)}
.t{position:absolute;display:grid;place-items:center;width:84px;height:84px;border-radius:26px;background:linear-gradient(145deg,var(--a),var(--b));box-shadow:0 2px 0 rgba(255,255,255,.5) inset,0 -4px 0 rgba(0,0,0,.12) inset,0 24px 40px -14px rgba(0,0,0,.65)}
.t svg{width:44px;height:44px}
</style><body>
<div class="copy"><img class="brand" src="${PUB}/img/wordmark-dark.webp"><h1><b>Free QR</b>code maker</h1>
<ul>${['Free', 'No login', 'Never expires'].map((x) => `<li>${I.ok}${x}</li>`).join('')}</ul><span class="url">findoursmart.com/free-qr</span></div>
<div class="card"><span class="qr"><svg viewBox="0 0 ${n} ${n}" fill="#0a1230">${dots}</svg><img src="${PUB}/img/head-240.webp"></span>Scan to try it</div>
${tile('chat', '#5df08f', '#10a34f', 'left:664px;top:138px;rotate:-10deg')}${tile('star', '#fcd34d', '#d97706', 'left:1050px;top:70px;rotate:9deg')}${tile('wifi', '#22d3ee', '#0891b2', 'left:1064px;top:404px;rotate:-7deg')}${tile('globe', '#a78bfa', '#7c3aed', 'left:672px;top:438px;rotate:8deg')}
</body>`;

const tmp = ROOT + '/scripts/.og-qr.html';
writeFileSync(tmp, html);
const b = await chromium.launch({ channel: 'chrome' });
try {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto(pathToFileURL(tmp).href);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: ROOT + '/public/og-free-qr.jpg', type: 'jpeg', quality: 90 });
} finally { await b.close(); unlinkSync(tmp); }
