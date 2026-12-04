// Post-build: store the phone app layout as inert text (<script type="text/html">) instead of a
// <template>, so SEO checkers that don't understand <template> don't count its text, headings,
// images and links a second time. The inline loader in MobileApp.astro handles both forms.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
let n = 0;
for (const f of walk('dist').filter((f) => f.endsWith('.html'))) {
  const h = readFileSync(f, 'utf8');
  const out = h.replace(/<template id="m-tpl">([\s\S]*?)<\/template>/, (_, body) => {
    if (/<\/script/i.test(body)) throw new Error(`${f}: mobile layout contains </script>`);
    n++;
    return `<script type="text/html" id="m-tpl">${body}</script>`;
  });
  if (out !== h) writeFileSync(f, out);
}
console.log(`[mobile-shell] ${n} page(s) converted`);
