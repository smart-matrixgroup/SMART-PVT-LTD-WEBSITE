// Post-build: GitHub Pages serves /free-qr from free-qr.html, but /free-qr/ (with a slash)
// was a 404, and /services (a folder with no page) redirected to /services/ and then 404'd.
// For every page this writes <page>/index.html: the page's own <head> (title, canonical,
// share tags, so WhatsApp and Google still see the right preview) without scripts, plus an
// instant redirect to the address without the slash. Folders with no page get a redirect too.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';

const DIST = existsSync('dist/index.html') ? 'dist' : 'dist/client';
const SKIP = new Set(['index', '404']);
// folders that have no page of their own: where they should go
const FOLDERS = { services: '/#services' };

const stub = (head, to, lang = 'en') => {
  const clean = head
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, '')
    .replace(/<link[^>]+rel="(?:preload|modulepreload|prefetch|stylesheet)"[^>]*>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '');
  return `<!DOCTYPE html><html lang="${lang}"><head>${clean}<meta name="robots" content="noindex,follow">`
    + `<meta http-equiv="refresh" content="0;url=${to}"><script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script>`
    + `</head><body><p><a href="${to}">Continue to the page</a></p></body></html>`;
};

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (['_astro', 'img', 'fonts', 'docs'].includes(e.name) ? [] : walk(`${dir}/${e.name}`)) : [`${dir}/${e.name}`]);

let n = 0;
for (const f of walk(DIST)) {
  if (!f.endsWith('.html')) continue;
  const rel = f.slice(DIST.length + 1, -5);
  if (SKIP.has(rel) || rel.endsWith('/index') || /^google[0-9a-f]+$/.test(rel)) continue;
  const out = `${DIST}/${rel}/index.html`;
  if (existsSync(out)) continue;
  const html = readFileSync(f, 'utf8');
  const head = (html.match(/<head>([\s\S]*?)<\/head>/i) || [, ''])[1];
  mkdirSync(`${DIST}/${rel}`, { recursive: true });
  const lang = (html.match(/<html[^>]*\slang="([^"]+)"/i) || [, 'en'])[1];
  writeFileSync(out, stub(head, `/${rel}`, lang));
  n++;
}
for (const [dir, to] of Object.entries(FOLDERS)) {
  const out = `${DIST}/${dir}/index.html`;
  if (existsSync(`${DIST}/${dir}`) && statSync(`${DIST}/${dir}`).isDirectory() && !existsSync(out)) {
    const home = readFileSync(`${DIST}/index.html`, 'utf8').match(/<head>([\s\S]*?)<\/head>/i)[1];
    writeFileSync(out, stub(home, to)); n++;
  }
}
console.log(`[slash-redirects] ${n} redirect pages written`);
