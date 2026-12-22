// Screenshot and survey a client site for a case study (needs: npm i -D playwright-core, Google Chrome).
// node scripts/survey-project.mjs <outDir> <slug> <url> [<slug> <url> ...]
import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'node:fs';
// usage: node survey.mjs outDir slug url [slug url ...]
const [out, ...pairs] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
for (let i = 0; i < pairs.length; i += 2) {
  const slug = pairs[i], url = pairs[i + 1];
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  try {
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  } catch (e) { console.log('ERR', slug, String(e).slice(0, 100)); }
  await p.waitForTimeout(2500);
  for (let k = 0; k < 6 && /checking your browser/i.test(await p.title().catch(() => 'checking your browser')); k++) await p.waitForTimeout(3000);
  await p.waitForLoadState('networkidle').catch(() => {});
  await p.waitForTimeout(1500);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
  const info = await p.evaluate(() => {
    const t = (e) => (e.innerText || '').replace(/\s+/g, ' ').trim();
    return {
      title: document.title,
      description: document.querySelector('meta[name=description]')?.content || '',
      nav: [...document.querySelectorAll('nav a, header a')].map(t).filter(Boolean).slice(0, 20),
      headings: [...document.querySelectorAll('h1,h2,h3')].map((h) => h.tagName + ': ' + t(h)).filter((x) => x.length > 4).slice(0, 60),
      sections: [...document.querySelectorAll('section[id], section')].map((s) => (s.id || '') + ' | ' + t(s).slice(0, 160)).slice(0, 25),
      buttons: [...new Set([...document.querySelectorAll('a.btn, button, a[class*=btn], a[class*=button]')].map(t).filter((x) => x && x.length < 40))].slice(0, 30),
      forms: [...document.querySelectorAll('form')].map((f) => [...f.querySelectorAll('input,select,textarea')].map((x) => x.name || x.placeholder || x.type).join(',')),
      images: document.images.length,
      iframes: [...document.querySelectorAll('iframe')].map((f) => f.src.slice(0, 60)),
      wa: [...document.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]')].length,
      langs: [...document.querySelectorAll('[hreflang], [lang]')].map((e) => e.getAttribute('hreflang') || e.getAttribute('lang')).filter(Boolean),
      height: document.documentElement.scrollHeight,
    };
  });
  writeFileSync(`${out}/${slug}.json`, JSON.stringify(info, null, 2));
  // three screenshots down the page for the case study gallery
  const shots = [0, 0.33, 0.66];
  for (let k = 0; k < shots.length; k++) {
    await p.evaluate((y) => scrollTo(0, y), Math.round(info.height * shots[k]));
    await p.waitForTimeout(1200);
    await p.screenshot({ path: `${out}/${slug}-${k}.png` });
  }
  const m = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const mp = await m.newPage();
  try { await mp.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); await mp.waitForTimeout(2500); await mp.screenshot({ path: `${out}/${slug}-m.png` }); } catch {}
  await m.close();
  console.log('ok', slug, info.title, '| h:', info.height);
  await ctx.close();
}
await b.close();
