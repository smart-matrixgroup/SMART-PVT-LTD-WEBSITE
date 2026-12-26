// Renders Google Business Profile graphics from HTML templates using the site's own assets.
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const ROOT = 'D:/PROJECTS/SMART PROJECTS/SMART-PVT-LTD-WEBSITE';
const PUB = pathToFileURL(ROOT + '/public').href;
const OUT = ROOT + '/docs/google-profile/images';
mkdirSync(OUT, { recursive: true });
const fontCss = `
@font-face{font-family:Sora;src:url(${PUB}/fonts/sora-latin.woff2) format('woff2');font-weight:100 800}
@font-face{font-family:Jak;src:url(${PUB}/fonts/jakarta-latin.woff2) format('woff2');font-weight:200 800}
*{box-sizing:border-box;margin:0}body{font-family:Jak,sans-serif;-webkit-font-smoothing:antialiased}
.bg{position:absolute;inset:0;background:radial-gradient(rgba(150,190,255,.14) 1.4px,transparent 1.8px) 0 0/30px 30px,radial-gradient(900px 600px at 85% 20%,rgba(37,99,255,.55),transparent 65%),radial-gradient(600px 400px at 0% 110%,rgba(72,214,255,.22),transparent 60%),#040817}
.brand{position:absolute;display:flex;align-items:center;gap:10px}.brand img{height:100%}
h1,h2,b.d{font-family:Sora,sans-serif;letter-spacing:-.04em}
.chip{display:inline-flex;align-items:center;gap:10px;padding:10px 20px;border-radius:999px;font-weight:700;color:#48d6ff;background:rgba(72,214,255,.1);box-shadow:inset 0 0 0 2px rgba(72,214,255,.35)}
.btn{display:inline-flex;align-items:center;gap:12px;padding:18px 30px;border-radius:999px;font-weight:800;color:#fff;background:linear-gradient(180deg,#3a74ff,#1846d6);box-shadow:0 16px 40px -10px rgba(37,99,255,.9)}
.wa{background:#25d366;box-shadow:0 16px 40px -10px rgba(37,211,102,.8)}
`;
const head = `${PUB}/img/head-800.webp`, word = `${PUB}/img/wordmark-dark.webp`;
const svc = (id) => `${PUB}/img/svc/${id}.${id === 'kadabook' ? 'webp' : 'svg'}`;
const brand = (x, y, h) => `<div class="brand" style="left:${x}px;top:${y}px;height:${h}px"><img src="${head}"><img src="${word}" style="height:${h * 0.8}px"></div>`;
const foot = `<div style="position:absolute;left:60px;right:60px;bottom:44px;display:flex;justify-content:space-between;font-size:26px;font-weight:700;color:rgba(238,242,249,.8)"><span>findoursmart.com</span><span>078 999 9786 · Trincomalee</span></div>`;

const products = [
  ['portfolio-website', 'Portfolio Website', 'Your professional one-page website, live in a week', 'LKR 14,999 – 24,999', ['Domain & hosting included', 'WhatsApp & call buttons', 'Google Maps & mobile ready']],
  ['restaurant-ordering', 'RDOS Restaurant Ordering', 'Website, QR menu and WhatsApp orders in one package', 'LKR 45,000 / year', ['Or LKR 5,000 a month', 'No commission, ever', 'Google Business Profile setup'], 'Yearly plan'],
  ['websites-web-apps', 'Business Websites & Web Apps', 'Company sites, bookings, portals and dashboards', 'LKR 50,000 – 250,000', ['Multi-page & content editor', 'Bookings and payments', 'Fast and search friendly']],
  ['whatsapp-ai', 'WhatsApp AI Assistant', 'Replies to customers instantly, day and night', 'LKR 15,000 – 45,000', ['Tamil · Sinhala · English', 'Takes orders and bookings', 'Hands over to you']],
  ['mobile-apps', 'Mobile Apps', 'Android and iPhone apps, idea to app store', 'LKR 150,000 – 750,000', ['One codebase, both stores', 'Design you can try first', 'Updates after launch']],
  ['custom-software', 'Custom Software & POS', 'Systems built around how your business works', 'LKR 100,000 – 1,000,000', ['POS · Inventory · HR · ERP', 'Reports on your phone', 'Training and support']],
  ['digital-marketing', 'Digital Marketing', 'Posts, reels and ads that bring in customers', 'LKR 14,900 – 49,900 / month', ['Starter · Growth · Premium', 'Monthly posts and reels', 'Meta ads & Google profile (Premium)']],
  ['kadabook', 'KadaBook Shop App', 'Billing, stock and credit book on your phone', 'Free to start', ['Bills in seconds', 'Credit book reminders', 'English · தமிழ் · සිංහල']],
];

const productHtml = ([id, name, line, price, pts, priceLabel = 'Price range']) => `
<div style="position:relative;width:1200px;height:900px;overflow:hidden;color:#eef2f9">
 <div class="bg"></div>${brand(60, 48, 64)}
 <div style="position:absolute;right:-40px;top:110px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(72,214,255,.35),transparent 65%)"></div>
 <img src="${svc(id)}" style="position:absolute;right:70px;top:170px;width:400px;height:400px;object-fit:contain;filter:drop-shadow(0 40px 60px rgba(0,0,0,.6))">
 <div style="position:absolute;left:60px;top:150px;width:640px">
  <span class="chip" style="font-size:24px">SMART [PVT] LTD</span>
  <h1 style="margin-top:22px;font-size:72px;line-height:1.02;font-weight:700;background:linear-gradient(180deg,#fff 30%,#b9c6de);-webkit-background-clip:text;color:transparent">${name}</h1>
  <p style="margin-top:20px;font-size:32px;line-height:1.35;color:rgba(238,242,249,.8)">${line}</p>
  <ul style="list-style:none;padding:0;margin-top:30px;display:grid;gap:14px;font-size:27px;font-weight:600">${pts.map((p) => `<li>✓&nbsp; ${p}</li>`).join('')}</ul>
 </div>
 <div style="position:absolute;left:60px;bottom:104px;padding:16px 26px;border-radius:22px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 2px rgba(255,255,255,.14)"><small style="display:block;font-size:20px;color:#9fd8ff;font-weight:700">${priceLabel}</small><b class="d" style="font-size:40px">${price}</b></div>
 ${foot}
</div>`;

const shots = [['scbcmatrix', 'scbc'], ['lovecakehouse', 'lovecake'], ['uncampus', 'uncampus'], ['shalashian', 'shalashian'], ['mehala', 'mehala'], ['vaikunthan', 'vaikunthan']];
const names = { scbc: 'scbcmatrix.com', lovecake: 'lovecakehouse.com', uncampus: 'uncampusacademy.com', shalashian: 'shalashian.pro', mehala: 'mehala.me', vaikunthan: 'vaikunthan.com' };
const kinds = { scbc: 'Website for S&C Business Consultants', lovecake: 'Website for Love Cake House, Trincomalee', uncampus: 'Website for UN Campus Academy', shalashian: 'Portfolio for Shalashian Deo', mehala: 'Portfolio for Mehala Thandayuthapani', vaikunthan: 'Portfolio for K. Vaikunthan' };
const workHtml = (k) => `
<div style="position:relative;width:1200px;height:900px;overflow:hidden;color:#eef2f9">
 <div class="bg"></div>${brand(60, 44, 58)}
 <div style="position:absolute;left:60px;right:60px;top:140px;border-radius:24px;overflow:hidden;background:#fff;box-shadow:0 50px 90px -30px rgba(0,0,0,.8),0 0 80px -20px rgba(37,99,255,.6)">
  <div style="height:46px;display:flex;align-items:center;gap:9px;padding:0 18px;background:#eef2f9"><i style="width:13px;height:13px;border-radius:50%;background:#ff8a8a"></i><i style="width:13px;height:13px;border-radius:50%;background:#ffd27a"></i><i style="width:13px;height:13px;border-radius:50%;background:#7ee0a0"></i><span style="margin:0 auto;font-size:20px;font-weight:700;color:#36405e;background:#fff;padding:5px 26px;border-radius:9px">🔒 ${names[k]}</span></div>
  <img src="${PUB}/img/work/${k}-0.webp" style="display:block;width:100%;height:520px;object-fit:cover;object-position:top">
 </div>
 <div style="position:absolute;left:60px;bottom:96px;font-size:34px;font-weight:700">${kinds[k]}</div>
 ${foot}
</div>`;

const offerHtml = `
<div style="position:relative;width:1200px;height:900px;overflow:hidden;color:#eef2f9">
 <div class="bg"></div>${brand(60, 48, 64)}
 <img src="${head}" style="position:absolute;right:-30px;top:150px;width:520px;filter:drop-shadow(0 40px 60px rgba(0,0,0,.6))">
 <div style="position:absolute;left:60px;top:200px;width:700px">
  <span class="chip" style="font-size:26px;color:#fde68a;background:rgba(251,191,36,.12);box-shadow:inset 0 0 0 2px rgba(251,191,36,.45)">★ This month only</span>
  <h1 style="margin-top:28px;font-size:96px;line-height:1;font-weight:700;background:linear-gradient(180deg,#fff 30%,#b9c6de);-webkit-background-clip:text;color:transparent">Free website check & consultation</h1>
  <p style="margin-top:26px;font-size:32px;line-height:1.4;color:rgba(238,242,249,.82)">30 minutes with our team. We review your site or social pages and give you an exact price.</p>
  <div style="margin-top:40px;display:flex;gap:16px"><span class="btn" style="font-size:30px">Book at findoursmart.com/book</span></div>
 </div>
 ${foot}
</div>`;

const posts = [
  ['post-1-portfolio', 'portfolio-website', 'Your name deserves a website.', 'Professional one-page sites from LKR 14,999. Live in a week.'],
  ['post-2-restaurant', 'restaurant-ordering', 'Stop paying 25% commission.', 'Your own QR menu sends orders straight to WhatsApp.'],
  ['post-3-whatsapp-ai', 'whatsapp-ai', 'Never miss a customer on WhatsApp.', 'AI replies in Tamil, Sinhala and English, day and night.'],
  ['post-5-kadabook', 'kadabook', 'Your shop\u2019s books, on your phone.', 'KadaBook: billing, stock and credit book. Coming to Google Play.'],
  ['post-6-guide', 'websites-web-apps', 'How much does a website cost in Sri Lanka?', 'Real 2026 price ranges and what to check before you pay.'],
];
const postHtml = ([, id, t, s]) => `
<div style="position:relative;width:1200px;height:900px;overflow:hidden;color:#eef2f9">
 <div class="bg"></div>${brand(60, 48, 64)}
 <div style="position:absolute;left:50%;top:160px;transform:translateX(-50%);width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(72,214,255,.4),transparent 65%)"></div>
 <img src="${svc(id)}" style="position:absolute;left:50%;top:170px;transform:translateX(-50%);width:320px;height:320px;object-fit:contain;filter:drop-shadow(0 30px 50px rgba(0,0,0,.6))">
 <div style="position:absolute;left:80px;right:80px;top:520px;text-align:center">
  <h2 style="font-size:68px;line-height:1.05;font-weight:700">${t}</h2>
  <p style="margin-top:20px;font-size:32px;color:rgba(238,242,249,.8)">${s}</p>
 </div>
 ${foot}
</div>`;

const coverHtml = `
<div style="position:relative;width:1080px;height:608px;overflow:hidden;color:#eef2f9">
 <div class="bg"></div>
 <img src="${head}" style="position:absolute;right:20px;top:60px;width:460px;filter:drop-shadow(0 40px 60px rgba(0,0,0,.6))">
 <div style="position:absolute;left:56px;top:70px;width:520px">
  <img src="${word}" style="height:96px">
  <h1 style="margin-top:30px;font-size:50px;line-height:1.08;font-weight:700;background:linear-gradient(180deg,#fff 30%,#b9c6de);-webkit-background-clip:text;color:transparent">Websites, apps & software for your business</h1>
  <p style="margin-top:20px;font-size:22px;color:rgba(238,242,249,.8)">Trincomalee, Sri Lanka<br>Tamil · Sinhala · English</p>
 </div>
 <div style="position:absolute;left:56px;bottom:40px;font-size:24px;font-weight:700;color:#48d6ff">findoursmart.com · 078 999 9786</div>
</div>`;

const logoHtml = `<div style="position:relative;width:720px;height:720px;overflow:hidden;background:radial-gradient(circle at 50% 45%,#13235c,#040817 70%)"><img src="${head}" style="position:absolute;left:60px;top:60px;width:600px;height:600px;object-fit:contain"></div>`;

const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ deviceScaleFactor: 1 });
const page = await ctx.newPage();
// ONLY=product-restaurant-ordering.jpg,cover.jpg renders just those files.
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
const render = async (html, w, h, file, type = 'jpeg') => {
  if (ONLY.length && !ONLY.includes(file)) return;
  await page.setViewportSize({ width: w, height: h });
  const tmp = ROOT + '/public/_gbp_tmp.html';
  writeFileSync(tmp, `<html><head><meta charset="utf-8"><style>${fontCss}</style></head><body>${html}</body></html>`);
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${OUT}/${file}`, type, ...(type === 'jpeg' ? { quality: 90 } : {}), clip: { x: 0, y: 0, width: w, height: h } });
};
await render(logoHtml, 720, 720, 'logo.png', 'png');
await render(coverHtml, 1080, 608, 'cover.jpg');
for (const p of products) await render(productHtml(p), 1200, 900, `product-${p[0]}.jpg`);
await render(offerHtml, 1200, 900, 'offer-free-consultation.jpg');
for (const p of posts) await render(postHtml(p), 1200, 900, `${p[0]}.jpg`);
for (const [, k] of shots) await render(workHtml(k), 1200, 900, `work-${k}.jpg`);
await render(workHtml('scbc'), 1200, 900, 'post-4-work.jpg');
await b.close();
unlinkSync(ROOT + '/public/_gbp_tmp.html');
console.log('done');
