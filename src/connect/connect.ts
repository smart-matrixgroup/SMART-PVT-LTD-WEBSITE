// /connect page script: welcome sequence, 3D globe, orbiting platform icons, reveals, sea footer and waves, floating website advert and card tilt.
// Performance rules (learned on the main site): no layout reads while loading, sizes come from
// ResizeObserver, every animation loop pauses when off screen or when the tab is hidden.

const html = document.documentElement;
html.classList.add('cx-io'); // reveal-on-scroll styles only apply when this script runs
const still = html.classList.contains('cx-still');
const ready = () => html.classList.add('cx-ready');

// ── Welcome ──
const intro = document.querySelector<HTMLElement>('[data-intro]');
if (intro && html.classList.contains('cx-intro-on')) {
  const quick = html.classList.contains('cx-quick');
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    try { sessionStorage.setItem('cx-intro', '1'); } catch {}
    html.classList.add('cx-intro-out');
    ready();
    setTimeout(() => {
      html.classList.remove('cx-intro-on', 'cx-intro-out');
      intro.remove();
    }, 850);
  };
  // short on purpose: the social media pages should come quickly
  const timer = setTimeout(finish, quick ? 1300 : 2900);
  const skip = () => { clearTimeout(timer); finish(); };
  intro.addEventListener('click', skip);
  addEventListener('keydown', (e) => { if (!done && ['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); skip(); } });
} else {
  intro?.remove();
  ready();
}


// ── 3D globe of light (2D canvas, projected points) ──
function initGlobe(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const small = matchMedia('(max-width: 700px)').matches;
  const N = small ? 380 : 640;
  const pts = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * 2.399963;
    pts[i * 3] = Math.cos(phi) * r;
    pts[i * 3 + 1] = y;
    pts[i * 3 + 2] = Math.sin(phi) * r;
  }
  // a few glowing links that arc above the surface
  const links: [number, number, number][] = [];
  for (let k = 0; k < (small ? 10 : 16); k++) {
    const a = Math.floor(Math.random() * N);
    let b = -1;
    for (let tries = 0; tries < 60; tries++) {
      const c = Math.floor(Math.random() * N);
      const dx = pts[a * 3] - pts[c * 3], dy = pts[a * 3 + 1] - pts[c * 3 + 1], dz = pts[a * 3 + 2] - pts[c * 3 + 2];
      const d = dx * dx + dy * dy + dz * dz;
      if (d > 0.25 && d < 0.9) { b = c; break; }
    }
    if (b >= 0) links.push([a, b, Math.random()]);
  }

  let W = 0, H = 0, R = 0, dpr = Math.min(devicePixelRatio || 1, 1.5);
  new ResizeObserver(([e]) => {
    W = e.contentRect.width; H = e.contentRect.height; R = Math.min(W, H) * 0.36;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }).observe(cv);

  let ry = 0, mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });

  const tiltX = -0.32;
  const proj = (x: number, y: number, z: number, out: number[]) => {
    // rotate around Y, then tilt around X
    const cy = Math.cos(ry + mx * 0.4), sy = Math.sin(ry + mx * 0.4);
    const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    const ax = tiltX + my * 0.2;
    const cx = Math.cos(ax), sx = Math.sin(ax);
    const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
    const f = 1 / (1 - z2 * 0.18);
    out[0] = W / 2 + x1 * R * f; out[1] = H / 2 + y2 * R * f; out[2] = z2;
  };
  const p = [0, 0, 0], q = [0, 0, 0], m = [0, 0, 0];

  const draw = (t: number) => {
    ctx.clearRect(0, 0, W, H);
    if (!R) return;
    ctx.globalCompositeOperation = 'lighter';
    // outer halo rings (tilted ellipses)
    ctx.lineWidth = 1;
    for (let k = 0; k < 2; k++) {
      ctx.strokeStyle = k ? 'rgba(72,214,255,0.16)' : 'rgba(37,99,255,0.28)';
      ctx.beginPath();
      ctx.ellipse(W / 2, H / 2, R * (1.38 + k * 0.16), R * (0.36 + k * 0.05), -0.24, 0, Math.PI * 2);
      ctx.stroke();
    }
    // points
    for (let i = 0; i < N; i++) {
      proj(pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2], p);
      const front = (p[2] + 1) / 2; // 0 back → 1 front
      const s = 0.7 + front * 1.5;
      ctx.fillStyle = front > 0.55 ? `rgba(150,215,255,${0.25 + front * 0.7})` : `rgba(37,99,255,${0.12 + front * 0.5})`;
      ctx.fillRect(p[0] - s / 2, p[1] - s / 2, s, s);
    }
    // arcs with a travelling pulse
    for (const [a, b, off] of links) {
      const ax = pts[a * 3], ay = pts[a * 3 + 1], az = pts[a * 3 + 2];
      const bx = pts[b * 3], by = pts[b * 3 + 1], bz = pts[b * 3 + 2];
      let cx = ax + bx, cy = ay + by, cz = az + bz;
      const l = Math.hypot(cx, cy, cz) || 1;
      cx = (cx / l) * 1.32; cy = (cy / l) * 1.32; cz = (cz / l) * 1.32;
      proj(ax, ay, az, p); proj(bx, by, bz, q); proj(cx, cy, cz, m);
      const vis = (p[2] + q[2] + m[2]) / 3;
      if (vis < -0.25) continue;
      const alpha = 0.18 + Math.max(0, vis) * 0.4;
      ctx.strokeStyle = `rgba(72,214,255,${alpha})`;
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(m[0], m[1], q[0], q[1]); ctx.stroke();
      const u = (t * 0.00025 + off) % 1, iu = 1 - u;
      const px = iu * iu * p[0] + 2 * iu * u * m[0] + u * u * q[0];
      const py = iu * iu * p[1] + 2 * iu * u * m[1] + u * u * q[1];
      const g = ctx.createRadialGradient(px, py, 0, px, py, 7);
      g.addColorStop(0, `rgba(255,255,255,${0.5 + alpha})`); g.addColorStop(1, 'rgba(72,214,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  };

  if (still) { requestAnimationFrame(() => requestAnimationFrame(() => draw(0))); return; }
  let visible = true, last = 0;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(cv);
  const loop = (now: number) => {
    if (visible && !document.hidden) {
      const dt = Math.min(50, now - (last || now));
      ry += dt * 0.00018;
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      draw(now);
    }
    last = now;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ── Platform icons orbiting the emblem, passing behind and in front ──
function initOrbit(list: HTMLElement) {
  const items = [...list.querySelectorAll<HTMLElement>('li')];
  const box = list.parentElement!;
  let W = 0;
  new ResizeObserver(([e]) => (W = e.contentRect.width)).observe(box);
  let a = 0, visible = true, last = 0;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(box);
  const tilt = -0.24;
  const place = () => {
    const RX = W * (W < 520 ? 0.4 : 0.47), RY = W * 0.15;
    items.forEach((el, i) => {
      const t = a + (i / items.length) * Math.PI * 2;
      const ex = Math.cos(t) * RX, ey = Math.sin(t) * RY;
      const x = ex * Math.cos(tilt) - ey * Math.sin(tilt);
      const y = ex * Math.sin(tilt) + ey * Math.cos(tilt) + W * 0.02;
      const k = (Math.sin(t) + 1) / 2; // 1 = front
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.72 + 0.38 * k).toFixed(3)})`;
      el.style.zIndex = k > 0.5 ? '3' : '1';
      el.style.filter = k > 0.5 ? '' : `brightness(${(0.55 + k * 0.6).toFixed(2)})`;
    });
  };
  // first placement once the box has a size, then reveal
  requestAnimationFrame(() => { place(); list.classList.add('on'); });
  if (still) return;
  const loop = (now: number) => {
    if (visible && !document.hidden && W) {
      a += Math.min(50, now - (last || now)) * 0.00032;
      place();
    }
    last = now;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ── Reveal on scroll ──
function initReveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-rv]');
  if (still || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

// ── Header shadow, and the floating website advert ──
// The pill shows once the social cards have scrolled away, and hides while a website advert is on screen.
function initFloat() {
  const top = document.querySelector<HTMLElement>('.cx-top');
  const pill = document.querySelector<HTMLElement>('[data-float]');
  const hero = document.querySelector<HTMLElement>('.cx-hero');
  let heroIn = true;
  const adsIn = new Set<Element>();
  const set = () => pill?.classList.toggle('on', !heroIn && adsIn.size === 0);
  if (hero) new IntersectionObserver(([e]) => { heroIn = e.isIntersecting; set(); }, { rootMargin: '0px 0px -40% 0px' }).observe(hero);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? adsIn.add(e.target) : adsIn.delete(e.target);
    set();
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-ad]').forEach((el) => io.observe(el));
  let queued = false;
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; top?.classList.toggle('scrolled', scrollY > 30); });
  }, { passive: true });
}

// ── Waves, fish and bubbles only move while they are on screen ──
function initAnim() {
  const els = document.querySelectorAll<HTMLElement>('[data-anim]');
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('on')); return; }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle('on', e.isIntersecting);
  }, { rootMargin: '120px 0px' });
  els.forEach((el) => io.observe(el));
}

// ── Cards lean toward the pointer (mouse only) ──
function initTilt() {
  if (still || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    let r: DOMRect | null = null;
    card.addEventListener('pointerenter', () => (r = card.getBoundingClientRect()));
    card.addEventListener('pointermove', (e) => {
      if (!r) r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 9).toFixed(2)}deg) rotateY(${((x - 0.5) * 11).toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => { r = null; card.style.transform = ''; });
  });
}

const globe = document.querySelector<HTMLCanvasElement>('[data-globe]');
if (globe) initGlobe(globe);
const orbit = document.querySelector<HTMLElement>('.cx-orbit');
if (orbit) initOrbit(orbit);
initReveal();
initFloat();
initAnim();
initTilt();
