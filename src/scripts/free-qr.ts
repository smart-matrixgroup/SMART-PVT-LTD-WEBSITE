// Free QR maker. Everything runs on the visitor's device: nothing typed here is sent anywhere.
import qrcode from 'qrcode-generator';

// the library only handles Latin letters by default; this makes Tamil and Sinhala work
(qrcode as any).stringToBytes = (s: string) => Array.from(new TextEncoder().encode(s));

const root = document.querySelector<HTMLElement>('[data-fq]');
if (root) init(root);

function init(root: HTMLElement) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const val = (n: string) => ($<HTMLInputElement>(`[name=${n}]`)?.value ?? '').trim();
  const canvas = $<HTMLCanvasElement>('[data-fq-canvas]');
  const msg = $('[data-fq-msg]');
  const btns = root.querySelectorAll<HTMLButtonElement>('[data-fq-dl]');
  const share = $<HTMLButtonElement>('[data-fq-share]');
  const QUIET = 4; // empty border scanners need, in QR squares
  const SAMPLE = 'https://findoursmart.com';
  let type = 'link', logo: HTMLImageElement | null = null, logoData = '';
  let current: { text: string; ready: boolean } = { text: SAMPLE, ready: false };

  // ── what the QR contains ──
  /** 077 123 4567, +94 77…, 0094… and foreign +numbers → digits with country code. */
  const phone = (raw: string) => {
    let d = raw.replace(/[^\d+]/g, '');
    if (d.startsWith('+')) d = d.slice(1);
    else if (d.startsWith('00')) d = d.slice(2);
    else if (d.startsWith('0')) d = '94' + d.slice(1);
    else if (d.length === 9) d = '94' + d;
    if (d.startsWith('940')) d = '94' + d.slice(3);
    if (!/^\d{8,15}$/.test(d) || (d.startsWith('94') && d.length !== 11)) return '';
    return d;
  };
  const link = (raw: string) => {
    if (!raw || /\s/.test(raw)) return '';
    try {
      const u = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
      return /^https?:$/.test(u.protocol) && /\.[^.]{2,}$/.test(u.hostname) ? u.href : '';
    } catch { return ''; }
  };
  const wifi = (s: string) => s.replace(/([\\;,:"])/g, '\\$1');

  const content = (): { text?: string; ask?: string; error?: string } => {
    if (type === 'link' || type === 'review' || type === 'social') {
      const raw = val(type);
      if (!raw) return { ask: 'Paste your link to make your QR code.' };
      const u = link(raw);
      return u ? { text: u } : { error: 'That link does not look complete. Example: yourshop.lk' };
    }
    if (type === 'whatsapp' || type === 'phone') {
      const raw = val(type);
      if (!raw) return { ask: 'Type your number to make your QR code.' };
      const p = phone(raw);
      if (!p) return { error: 'Check the number. Example: 077 123 4567' };
      if (type === 'phone') return { text: `tel:+${p}` };
      const m = val('wamsg');
      return { text: `https://wa.me/${p}${m ? `?text=${encodeURIComponent(m)}` : ''}` };
    }
    const ssid = val('ssid'), sec = val('sec');
    const pass = $<HTMLInputElement>('[name=wpass]').value;
    if (!ssid) return { ask: 'Type your Wi-Fi name to make your QR code.' };
    if (sec === 'nopass') return { text: `WIFI:T:nopass;S:${wifi(ssid)};;` };
    if (!pass) return { ask: 'Now type the Wi-Fi password.' };
    if (sec === 'WPA' && pass.length < 8) return { error: 'Wi-Fi passwords have at least 8 characters.' };
    return { text: `WIFI:T:${sec};S:${wifi(ssid)};P:${wifi(pass)};;` };
  };

  // ── drawing ──
  const matrix = (text: string) => {
    const q = qrcode(0, logo ? 'H' : 'M');
    q.addData(text, 'Byte');
    q.make();
    return q;
  };
  const colour = () => $<HTMLInputElement>('[name=colour]').value;
  const shape = () => $<HTMLInputElement>('[name=shape]:checked').value;
  const contrast = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
  };

  type Pen = { rect(x: number, y: number, w: number, h: number, r: number, fill: string): void };
  /** One layout for the preview, PNG and SVG. Units are QR squares. */
  const layout = (text: string) => {
    const q = matrix(text), n = q.getModuleCount(), size = n + QUIET * 2;
    const cap = val('caption'), capH = cap ? size * 0.13 : 0;
    const box = logo ? Math.round(n * 0.24) | 1 : 0; // odd, so it sits exactly in the middle
    const from = (n - box) / 2;
    const paint = (pen: Pen) => {
      const c = colour(), s = shape();
      pen.rect(0, 0, size, size + capH, 0, '#ffffff');
      const eye = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        if (!q.isDark(y, x) || (box && x >= from && x < from + box && y >= from && y < from + box)) continue;
        if (s !== 'square' && eye(x, y)) continue;
        if (s === 'dots') pen.rect(QUIET + x, QUIET + y, 1, 1, 0.5, c);
        else if (s === 'soft') pen.rect(QUIET + x + 0.02, QUIET + y + 0.02, 0.96, 0.96, 0.28, c);
        else pen.rect(QUIET + x, QUIET + y, 1, 1, 0, c);
      }
      if (s !== 'square') for (const [x, y] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
        const r = s === 'dots' ? 1.9 : 1.6;
        pen.rect(QUIET + x, QUIET + y, 7, 7, r, c);
        pen.rect(QUIET + x + 1, QUIET + y + 1, 5, 5, r * 0.62, '#ffffff');
        pen.rect(QUIET + x + 2, QUIET + y + 2, 3, 3, r * 0.45, c);
      }
    };
    let img: { x: number; y: number; w: number; h: number } | null = null;
    if (logo && box) {
      const room = box - 1, k = Math.min(room / logo.naturalWidth, room / logo.naturalHeight);
      const w = logo.naturalWidth * k, h = logo.naturalHeight * k;
      img = { x: (size - w) / 2, y: (size - h) / 2, w, h };
    }
    return { size, height: size + capH, cap, capY: size + capH * 0.28, capSize: size * 0.075, paint, img };
  };

  const FONT = '"Plus Jakarta Sans", "Noto Sans Tamil Variable", "Noto Sans Sinhala Variable", system-ui, sans-serif';
  const draw = (cv: HTMLCanvasElement, text: string, px: number) => {
    const l = layout(text), k = px / l.size, g = cv.getContext('2d')!;
    cv.width = px; cv.height = Math.round(l.height * k);
    l.paint({
      rect(x, y, w, h, r, fill) {
        g.fillStyle = fill;
        if (!r) { const a = Math.round(x * k), b = Math.round(y * k); g.fillRect(a, b, Math.round((x + w) * k) - a, Math.round((y + h) * k) - b); return; }
        g.beginPath(); g.roundRect(x * k, y * k, w * k, h * k, r * k); g.fill();
      },
    });
    if (l.img && logo) { g.imageSmoothingQuality = 'high'; g.drawImage(logo, l.img.x * k, l.img.y * k, l.img.w * k, l.img.h * k); }
    if (l.cap) {
      let fs = l.capSize * k;
      g.fillStyle = colour(); g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `700 ${fs}px ${FONT}`;
      const max = px * 0.88, w = g.measureText(l.cap).width;
      if (w > max) { fs *= max / w; g.font = `700 ${fs}px ${FONT}`; }
      g.fillText(l.cap, px / 2, l.capY * k);
    }
  };
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  const svg = (text: string) => {
    const l = layout(text), f = (v: number) => +v.toFixed(3);
    let out = '';
    l.paint({ rect(x, y, w, h, r, fill) { out += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${r ? ` rx="${f(r)}"` : ' shape-rendering="crispEdges"'} fill="${fill}"/>`; } });
    if (l.img) out += `<image x="${f(l.img.x)}" y="${f(l.img.y)}" width="${f(l.img.w)}" height="${f(l.img.h)}" href="${logoData}"/>`;
    if (l.cap) {
      const g = document.createElement('canvas').getContext('2d')!;
      g.font = `700 100px ${FONT}`;
      const fs = Math.min(l.capSize, (l.size * 0.88 * 100) / g.measureText(l.cap).width);
      out += `<text x="${f(l.size / 2)}" y="${f(l.capY)}" font-family="sans-serif" font-weight="700" font-size="${f(fs)}" text-anchor="middle" dominant-baseline="central" fill="${colour()}">${esc(l.cap)}</text>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${Math.round((1000 * l.height) / l.size)}" viewBox="0 0 ${f(l.size)} ${f(l.height)}">${out}</svg>`;
  };

  const update = () => {
    const c = content();
    let text = c.text ?? SAMPLE, note = c.error ?? c.ask ?? '', bad = !!c.error, ready = !!c.text;
    if (contrast(colour()) < 4) { note = 'This colour is too light to scan. Pick a darker one.'; bad = true; ready = false; }
    try { draw(canvas, text, 720); } catch {
      note = 'That is too much text for one QR code. Please make it shorter.'; bad = true; ready = false;
    }
    current = { text, ready };
    root.toggleAttribute('data-ready', ready);
    msg.textContent = ready ? 'Ready. Test it with your phone camera before you print.' : note;
    msg.classList.toggle('bad', bad);
    canvas.setAttribute('aria-label', ready ? 'Your QR code' : 'Sample QR code');
    btns.forEach((b) => (b.disabled = !ready));
    share.disabled = !ready;
  };

  // ── saving ──
  const png = () => new Promise<Blob>((ok, no) => {
    const cv = document.createElement('canvas');
    draw(cv, current.text, 2000);
    cv.toBlob((b) => (b ? ok(b) : no(new Error('no image'))), 'image/png');
  });
  const save = (b: Blob, name: string) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  // only the kind of QR is counted, never what is in it
  const count = (how: string) => { try { (window as any).umami?.track('free-qr', { type, how }); } catch {} };
  btns.forEach((b) => b.addEventListener('click', async () => {
    if (!current.ready) return;
    const how = b.dataset.fqDl!;
    save(how === 'svg' ? new Blob([svg(current.text)], { type: 'image/svg+xml' }) : await png(), `qr-code-${type}.${how}`);
    count(how);
    msg.textContent = 'Saved. Test it with your phone camera before you print.';
  }));
  try {
    const t = new File([''], 'qr.png', { type: 'image/png' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [t] })) share.hidden = false;
  } catch {}
  share.addEventListener('click', async () => {
    try { await navigator.share({ files: [new File([await png()], `qr-code-${type}.png`, { type: 'image/png' })] }); count('share'); } catch { /* closed by the visitor */ }
  });

  // ── controls ──
  root.querySelectorAll<HTMLInputElement>('[name=type]').forEach((r) => r.addEventListener('change', () => {
    type = r.value;
    root.querySelectorAll<HTMLElement>('[data-fq-for]').forEach((p) => (p.hidden = p.dataset.fqFor !== type));
    update();
  }));
  const sec = $<HTMLSelectElement>('[name=sec]');
  sec.addEventListener('change', () => ($('[data-fq-pass]').hidden = sec.value === 'nopass'));
  const picker = $<HTMLInputElement>('[name=colour]');
  const swatches = root.querySelectorAll<HTMLButtonElement>('[data-fq-colour]');
  const mark = () => swatches.forEach((s) => s.setAttribute('aria-pressed', String(s.dataset.fqColour === picker.value)));
  swatches.forEach((s) => s.addEventListener('click', () => { picker.value = s.dataset.fqColour!; mark(); update(); }));
  picker.addEventListener('input', mark);

  const file = $<HTMLInputElement>('[name=logo]'), clear = $<HTMLButtonElement>('[data-fq-nologo]'), logoName = $('[data-fq-logoname]');
  file.addEventListener('change', async () => {
    const f = file.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    try {
      const im = new Image(); im.src = url; await im.decode();
      const w = im.naturalWidth || 512, h = im.naturalHeight || 512, k = Math.min(1, 512 / Math.max(w, h));
      const cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k));
      cv.getContext('2d')!.drawImage(im, 0, 0, cv.width, cv.height);
      logoData = cv.toDataURL('image/png');
      const small = new Image(); small.src = logoData; await small.decode();
      logo = small; clear.hidden = false; logoName.textContent = 'Change logo';
      update();
    } catch {
      msg.textContent = 'That picture could not be opened. Try a PNG or JPG.'; msg.classList.add('bad');
    } finally { URL.revokeObjectURL(url); file.value = ''; }
  });
  clear.addEventListener('click', () => { logo = null; logoData = ''; clear.hidden = true; logoName.textContent = 'Add your logo'; update(); });

  root.addEventListener('input', (e) => { if ((e.target as HTMLInputElement).type !== 'file') update(); });
  root.querySelector('form')!.addEventListener('submit', (e) => e.preventDefault());
  // a browser may keep old choices after "back": start from what is really selected
  type = root.querySelector<HTMLInputElement>('[name=type]:checked')?.value ?? 'link';
  root.querySelectorAll<HTMLElement>('[data-fq-for]').forEach((p) => (p.hidden = p.dataset.fqFor !== type));
  $('[data-fq-pass]').hidden = sec.value === 'nopass';
  mark(); update();
  document.fonts?.ready.then(update);
}
