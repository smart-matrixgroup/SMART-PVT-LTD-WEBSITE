// Renders public/og-image.jpg (the visiting card shown when the site is shared) from site.ts details.
// Needs playwright-core and Chrome:  node scripts/og-image.mjs
// After a change, raise ?v= in src/layouts/Base.astro and Post.astro so WhatsApp and Facebook refetch it.
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const ROOT = process.env.SITE_ROOT || 'D:/PROJECTS/SMART PROJECTS/SMART-PVT-LTD-WEBSITE';
const PUB = pathToFileURL(ROOT + '/public').href;
// site.ts only runs inside Astro (import.meta.env), so read the contact lines as text.
const block = readFileSync(ROOT + '/src/data/site.ts', 'utf8').match(/contact: \{[\s\S]*?hours:/)[0];
const c = Object.fromEntries([...block.matchAll(/(\w+): '([^']*)'/g)].map((m) => [m[1], m[2]]));

const I = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.200s.9 2.500 1 2.700c.1.2 1.800 2.800 4.400 3.900 1.600.7 2.300.7 3.100.6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3Z"/></svg>',
  tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.300 1.800.600 2.800.700a2 2 0 0 1 1.700 2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.500" y="4.500" width="19" height="15" rx="3"/><path d="m3.500 7 8.500 6 8.500-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
};
const row = (icon, bg, text, big) => `<li><i style="background:${bg}">${I[icon]}</i><span class="${big ? 'big' : ''}">${text}</span></li>`;

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Sora;src:url(${PUB}/fonts/sora-latin.woff2) format('woff2');font-weight:100 800}
@font-face{font-family:Jak;src:url(${PUB}/fonts/jakarta-latin.woff2) format('woff2');font-weight:200 800}
*{box-sizing:border-box;margin:0;padding:0}
body{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Jak;color:#0a1230;background:linear-gradient(160deg,#fff,#e9eef8);-webkit-font-smoothing:antialiased}
.edge{position:absolute;inset:0}
.logo{position:absolute;left:0;top:0;width:500px;height:630px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}
.logo .h{width:306px}.logo .w{width:350px}
.info{position:absolute;left:622px;top:0;width:530px;height:630px;display:flex;flex-direction:column;justify-content:center}
h1{font-family:Sora;font-size:52px;font-weight:700;letter-spacing:-.045em;line-height:1}
p{margin-top:16px;font-size:25px;font-weight:500;line-height:1.35;color:#4a567a}
hr{width:72px;height:4px;margin:28px 0 26px;border:0;border-radius:4px;background:#2563ff}
ul{list-style:none;display:grid;gap:17px}
li{display:flex;align-items:center;gap:18px;font-size:25px;font-weight:600;line-height:1.3}
li i{flex:none;display:grid;place-items:center;width:48px;height:48px;border-radius:14px;color:#fff}
li svg{width:26px;height:26px}.big{font-size:33px;font-weight:800;letter-spacing:-.02em}
</style><body>
<svg class="edge" viewBox="0 0 1200 630"><defs>
<radialGradient id="n" cx=".42" cy=".42" r=".75"><stop offset="0" stop-color="#12338f"/><stop offset=".5" stop-color="#081645"/><stop offset="1" stop-color="#040817"/></radialGradient>
<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7fc"/><stop offset=".25" stop-color="#8794ad"/><stop offset=".5" stop-color="#fff"/><stop offset=".75" stop-color="#7f8ba4"/><stop offset="1" stop-color="#e8edf6"/></linearGradient>
<linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1846d6"/><stop offset=".5" stop-color="#48d6ff"/><stop offset="1" stop-color="#1846d6"/></linearGradient></defs>
<path d="M0 0H478Q640 315 478 630H0Z" fill="url(#s)"/><path d="M0 0H462Q624 315 462 630H0Z" fill="url(#b)"/><path d="M0 0H454Q616 315 454 630H0Z" fill="url(#n)"/></svg>
<div class="logo"><img class="h" src="${PUB}/img/head-880.webp"><img class="w" src="${PUB}/img/wordmark-dark.webp"></div>
<div class="info"><h1>findoursmart.com</h1><p>Websites, apps and software<br>for your business</p><hr>
<ul>${row('wa', '#1fb757', c.phoneDisplay, true)}${row('tel', '#2563ff', c.landlineDisplay)}${row('mail', '#2563ff', c.email)}${row('pin', '#2563ff', `${c.address},<br>${c.city}, ${c.country}`)}</ul></div>
</body>`;

const tmp = ROOT + '/scripts/.og.html';
writeFileSync(tmp, html);
const b = await chromium.launch({ channel: 'chrome' });
try {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto(pathToFileURL(tmp).href);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: ROOT + '/public/og-image.jpg', type: 'jpeg', quality: 90 });
} finally { await b.close(); unlinkSync(tmp); }
