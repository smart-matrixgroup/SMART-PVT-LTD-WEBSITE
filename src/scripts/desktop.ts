import { initLang, ui, findService, waLink, reducedMotion, isDesktop, sendFormToWhatsApp, initPriceLocks, setPrice, logoHTML } from './shared';

export function initDesktop() {
  const root = document.getElementById('desktop');
  if (!root) return;

  // One orchestrated entrance: headline, head, ring, orbit.
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));

  initPriceLocks();
  initLang();
  initNav(root);
  initReveals(root);
  initDialog(root);
  initOrbit(root);
  initHeroScroll(root);
  initPicker(root);
  initSpotlight(root);
  initTilt(root);
  initChat(root);
  initSteps(root);
  initForm(root);
  initCert(root);
  root.querySelectorAll<HTMLElement>('[data-tel]').forEach((b) => b.addEventListener('click', () => { location.href = `tel:${b.dataset.tel}`; }));

  // three.js only on desktop, only after first paint, never blocking LCP.
  const startNeural = () => {
    if (!isDesktop()) return;
    const canvas = root.querySelector<HTMLCanvasElement>('[data-neural]');
    if (!canvas) return;
    import('./neural').then((m) => m.startNeural(canvas, root.querySelector('[data-halo]') || root.querySelector('[data-stage]'))).catch(() => {});
  };
  // wait for the page to finish loading (pictures, fonts) and the intro to settle, then load three.js when idle
  const later = () => setTimeout(() => {
    if ('requestIdleCallback' in window) requestIdleCallback(startNeural, { timeout: 2500 });
    else startNeural();
  }, 700);
  if (document.readyState === 'complete') later();
  else addEventListener('load', later, { once: true });
}

function initNav(root: HTMLElement) {
  const nav = root.querySelector<HTMLElement>('[data-nav]')!;
  // Hide the nav while scrolling down, bring it back on any scroll up.
  let lastY = scrollY;
  let holdUntil = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    const d = y - lastY;
    if (performance.now() < holdUntil || y < 120) nav.classList.remove('hide');
    else if (d > 6) nav.classList.add('hide');
    else if (d < -6) nav.classList.remove('hide');
    if (Math.abs(d) > 6) lastY = y;
  };
  // keep the nav visible right after a menu jump
  nav.addEventListener('click', () => { holdUntil = performance.now() + 1500; nav.classList.remove('hide'); });
  nav.addEventListener('focusin', () => nav.classList.remove('hide'));
  // read scrollY once per frame, in the frame: reading it inside every scroll event forced an extra full style pass each time
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; onScroll(); }); } }, { passive: true });
  onScroll();

  const links = [...nav.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]')];
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((l) => l.classList.toggle('active', l.hash === `#${e.target.id}`));
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  links.forEach((l) => {
    const t = root.querySelector(l.hash);
    if (t) io.observe(t);
  });
  root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (ev) => {
      const t = root.querySelector<HTMLElement>(a.hash);
      if (!t) return;
      ev.preventDefault();
      portalTo(t, ev as MouseEvent, a.textContent?.trim() || '');
      history.replaceState(null, '', a.hash);
    }),
  );
}

/**
 * Menu jump: instead of a long scroll, the page "opens a portal" from the click
 * point. The current view shrinks back and blurs away while the target section
 * grows in through an expanding circle, then its own reveal plays.
 * Uses the View Transitions API; falls back to a smooth scroll.
 */
function portalTo(target: HTMLElement, ev: MouseEvent, label: string) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
  const jump = () => {
    target.querySelectorAll<HTMLElement>('[data-rv]').forEach((el) => el.classList.remove('in'));
    window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - (target.id === 'top' ? 0 : 0), behavior: 'instant' as ScrollBehavior });
  };
  if (reducedMotion() || !doc.startViewTransition) {
    target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
    return;
  }
  const x = ev.clientX || innerWidth / 2;
  const y = ev.clientY || 60;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const root = document.documentElement;
  root.style.setProperty('--vt-x', `${x}px`);
  root.style.setProperty('--vt-y', `${y}px`);
  root.style.setProperty('--vt-r', `${r}px`);
  root.dataset.vtLabel = label;
  root.classList.add('vt-portal');
  const t = doc.startViewTransition(jump);
  t.finished.finally(() => root.classList.remove('vt-portal'));
}

/**
 * Scroll reveals. Each element marked [data-rv] animates in once, when it first
 * enters the viewport. Headings split into words that rise out of a mask;
 * groups ([data-rv-group]) stagger their children.
 */
function initReveals(root: HTMLElement) {
  if (reducedMotion()) return;
  // Split section headings into masked words.
  root.querySelectorAll<HTMLElement>('main .h2, .vm-text').forEach((h) => {
    if (h.dataset.split) return;
    h.dataset.split = '1';
    const words = (h.textContent || '').trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent!.trim());
    h.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--wi:${i}">${w}</span></span>`).join(' ');
    h.setAttribute('data-rv', 'words');
  });
  // Stagger children of groups.
  root.querySelectorAll<HTMLElement>('[data-rv-group]').forEach((g) => {
    [...g.children].forEach((c, i) => {
      if (!(c instanceof HTMLElement) || c.classList.contains('steps-line')) return;
      c.setAttribute('data-rv', g.dataset.rvGroup || 'up');
      c.style.setProperty('--ri', String(i));
    });
  });
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
  );
  root.querySelectorAll<HTMLElement>('[data-rv]').forEach((el) => io.observe(el));
  // After a portal jump we re-arm the target's reveals.
  const mo = new MutationObserver((list) => {
    for (const m of list) {
      const el = m.target as HTMLElement;
      if (m.attributeName === 'class' && el.hasAttribute('data-rv') && !el.classList.contains('in')) io.observe(el);
    }
  });
  mo.observe(root, { subtree: true, attributes: true, attributeFilter: ['class'] });
  document.documentElement.classList.add('rv-on');
}

function initDialog(root: HTMLElement) {
  const dlg = root.querySelector<HTMLDialogElement>('[data-dialog]')!;
  const q = (k: string) => dlg.querySelector<HTMLElement>(`[data-d="${k}"]`)!;
  let opener: HTMLElement | null = null;

  root.addEventListener('click', (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLElement>('[data-service]');
    if (!btn) return;
    const s = findService(btn.dataset.service!);
    if (!s) return;
    opener = btn;
    q('icon').innerHTML = logoHTML(s.logo, 72);
    q('name').textContent = s.name;
    q('short').textContent = s.short;
    q('problem').textContent = s.problem;
    q('forWho').textContent = s.forWho;
    q('includes').innerHTML = s.includes
      .map((i) => `<li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${escapeHTML(i)}</li>`)
      .join('');
    setPrice(q('price'), s.price);
    q('note').textContent = [s.priceNote, s.delivery && ui('readyIn', { x: s.delivery })].filter(Boolean).join(' ');
    (q('cta') as HTMLAnchorElement).href = waLink(ui('waAsk', { x: s.name }));
    (q('more') as HTMLAnchorElement).href = `/services/${s.id}`;
    dlg.showModal();
  });

  dlg.addEventListener('click', (ev) => {
    if (ev.target === dlg || (ev.target as HTMLElement).closest('[data-close]')) dlg.close();
  });
  dlg.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}

function initOrbit(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const hero = root.querySelector<HTMLElement>('[data-hero]');
  const items = [...stage.querySelectorAll<HTMLElement>('.orbit-item')];
  const backSvg = stage.querySelector<SVGSVGElement>('[data-orbit-back]');
  const frontSvg = stage.querySelector<SVGSVGElement>('[data-orbit-front]');
  const n = items.length;
  let angle = -Math.PI / 2;
  let speed = 0.12; // rad/s
  let target = speed;
  let last = performance.now();
  let intro = 0; // 0 → 1 fly-out on load
  let visible = true;
  const tilt = (-5 * Math.PI) / 180;

  const hoverOn = () => (target = 0.015);
  const hoverOff = () => (target = 0.12);
  stage.addEventListener('pointerenter', hoverOn);
  stage.addEventListener('pointerleave', hoverOff);
  stage.addEventListener('focusin', hoverOn);
  stage.addEventListener('focusout', hoverOff);

  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(stage);

  // Orbit geometry: a wide ellipse around the head (like the poster), sized from the stage box.
  let W = 0, H = 0, RX = 0, RY = 0;
  const pt = (a: number, rx: number, ry: number, t = tilt) => {
    const ex = Math.cos(a) * rx;
    const ey = Math.sin(a) * ry;
    return [W / 2 + ex * Math.cos(t) - ey * Math.sin(t), H / 2 + ex * Math.sin(t) + ey * Math.cos(t)];
  };
  // half of an ellipse as a path: back = the far side (sin < 0), front = the near side
  const arc = (from: number, rx: number, ry: number, t = tilt) => {
    let d = '';
    for (let i = 0; i <= 48; i++) {
      const [x, y] = pt(from + (i / 48) * Math.PI, rx, ry, t);
      d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d;
  };
  // sparks are small HTML layers over the stage, moved with transform: moving circles inside the
  // ring SVGs made the browser repaint both (glow filters included) on every frame
  const SPARKS = 5;
  const sparks: HTMLElement[] = [];
  const sparkFront: boolean[] = [];
  for (let i = 0; i < SPARKS; i++) {
    const c = document.createElement('i');
    c.className = i % 2 ? 'spark sm' : 'spark';
    c.setAttribute('aria-hidden', 'true');
    stage.appendChild(c);
    sparks.push(c);
    sparkFront.push(false);
  }
  const draw = () => {
    W = stage.clientWidth;
    H = stage.clientHeight;
    RX = Math.min(W * 0.46, H * 1.45);
    RY = H * 0.3;
    for (const [svg, from] of [[backSvg, Math.PI], [frontSvg, 0]] as const) {
      if (!svg) continue;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML =
        `<path class="ol ol-outer" d="${arc(from, RX * 1.07, RY * 1.32, tilt - 0.05)}"/>` +
        `<path class="ol ol-main" d="${arc(from, RX, RY)}"/>`;
    }
  };
  draw();
  new ResizeObserver(draw).observe(stage);
  // the landscape behind the hero is sized like background-size: cover, anchored to the lake
  if (hero) new ResizeObserver(() => hero.style.setProperty('--hh', `${hero.clientHeight}px`)).observe(hero);

  // Bring one service to the front of the orbit (driven by the problem picker, if present).
  let focusAngle: number | null = null;
  const nodes = items.map((it) => it.querySelector<HTMLElement>('.orbit-node')!);
  stage.addEventListener('orbit-focus', (ev) => {
    const id = (ev as CustomEvent<string>).detail;
    const i = nodes.findIndex((nd) => nd.dataset.service === id);
    if (i < 0) return;
    focusAngle = Math.PI / 2 - (i / n) * Math.PI * 2;
    nodes.forEach((nd, j) => nd.classList.toggle('is-focus', j === i));
  });

  // Gentle pointer parallax for the whole scene (stars, stage, horizon read --px/--py).
  let px = 0, py = 0, tpx = 0, tpy = 0;
  let lpx = '', lpy = '';
  if (hero && !reducedMotion()) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      tpx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      tpy = ((e.clientY - r.top) / r.height - 0.5) * 2;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => (tpx = tpy = 0));
  }

  let t = 0;
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (visible) {
      t += dt;
      speed += (target - speed) * Math.min(1, dt * 3);
      if (focusAngle !== null) {
        let d = (focusAngle - angle) % (Math.PI * 2);
        if (d > Math.PI) d -= Math.PI * 2;
        if (d < -Math.PI) d += Math.PI * 2;
        angle += reducedMotion() ? d : d * Math.min(1, dt * 3.2);
      } else if (!reducedMotion()) angle += speed * dt;
      intro = Math.min(1, intro + dt / 1.6);
      const e = 1 - Math.pow(1 - intro, 4);
      for (let i = 0; i < n; i++) {
        const a = angle + (i / n) * Math.PI * 2;
        const [x, y] = pt(a, RX * e, RY * e);
        const depth = Math.sin(a); // +1 front, -1 back
        const k = (depth + 1) / 2;
        const el = items[i];
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${((0.86 + 0.16 * k) * (depth > 0 ? 0.85 + 0.15 * Math.min(1, Math.abs(x - W / 2) / (H * 0.56)) : 1)).toFixed(3)})`;
        // keep the head visible: a pill passing in front of it fades and shrinks out of the way
        const off = Math.min(1, Math.abs(x - W / 2) / (H * 0.56));
        const clear = depth > 0 ? 0.12 + 0.88 * off * off * (3 - 2 * off) : 1;
        el.style.opacity = String((0.8 + 0.2 * k) * e * clear);
        el.style.pointerEvents = clear < 0.5 ? 'none' : '';
        el.style.zIndex = depth > 0 ? '20' : '1';
      }
      // light sparks racing along the ring, passing behind the head on the far side
      if (!reducedMotion()) {
        for (let i = 0; i < sparks.length; i++) {
          const a = t * (0.5 + i * 0.07) + (i / sparks.length) * Math.PI * 2;
          const [x, y] = pt(a, RX, RY);
          const s = sparks[i];
          const front = Math.sin(a) > 0;
          // in front of the head on the near side of the ring, behind it on the far side
          if (front !== sparkFront[i] || !s.style.zIndex) { sparkFront[i] = front; s.style.zIndex = front ? '16' : '6'; }
          s.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
          s.style.opacity = String((0.35 + 0.65 * ((Math.sin(a) + 1) / 2)) * e);
        }
      }
      if (hero) {
        px += (tpx - px) * Math.min(1, dt * 2.5);
        py += (tpy - py) * Math.min(1, dt * 2.5);
        // write only when the value moves: every write restyles the whole hero (the vars inherit)
        const sx = px.toFixed(3), sy = py.toFixed(3);
        if (sx !== lpx) hero.style.setProperty('--px', (lpx = sx));
        if (sy !== lpy) hero.style.setProperty('--py', (lpy = sy));
      }
    }
    requestAnimationFrame(frame);
  };
  setTimeout(() => requestAnimationFrame((tt) => ((last = tt), frame(tt))), 500);
}

// Scrolling away from the hero: the copy drifts up and fades while the lake rises and widens
// into the next section. Drives one CSS variable, --sp (0 at the top, 1 when the hero has left).
function initHeroScroll(root: HTMLElement) {
  const hero = root.querySelector<HTMLElement>('[data-hero]');
  if (!hero || reducedMotion()) return;
  let queued = false;
  let hh = hero.offsetHeight; // cached: reading it on every scroll frame forced a layout each time
  let prev = '';
  new ResizeObserver(() => { hh = hero.offsetHeight; update(); }).observe(hero);
  const update = () => {
    queued = false;
    const v = Math.min(1, Math.max(0, scrollY / (hh * 0.85))).toFixed(3);
    if (v === prev) return; // past the hero the value stays 1: no restyle while reading the rest of the page
    prev = v;
    hero.style.setProperty('--sp', v);
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

function initPicker(root: HTMLElement) {
  const picker = root.querySelector<HTMLElement>('[data-picker]');
  const stage = root.querySelector<HTMLElement>('[data-stage]');
  if (!picker || !stage) return;
  const chips = [...picker.querySelectorAll<HTMLButtonElement>('[data-pick]')];
  const card = picker.querySelector<HTMLElement>('[data-answer]')!;
  const q = (k: string) => card.querySelector<HTMLElement>(`[data-a="${k}"]`)!;
  const CYCLE = 4200;
  let idx = 0;
  let auto = !reducedMotion();
  let t0 = performance.now();

  const pick = (i: number) => {
    idx = i;
    const chip = chips[i];
    const s = findService(chip.dataset.pick!);
    if (!s) return;
    chips.forEach((c) => c.setAttribute('aria-checked', String(c === chip)));
    q('icon').innerHTML = logoHTML(s.logo, 56);
    q('name').textContent = s.name;
    q('short').textContent = s.short;
    setPrice(q('price'), s.price);
    q('more').dataset.service = s.id;
    (q('wa') as HTMLAnchorElement).href = waLink(ui('waInterested', { x: s.name }));
    card.classList.remove('swap');
    void card.offsetWidth;
    card.classList.add('swap');
    stage.dispatchEvent(new CustomEvent('orbit-focus', { detail: s.id }));
    t0 = performance.now();
  };
  const stopAuto = () => {
    auto = false;
    card.style.setProperty('--prog', '0');
  };

  chips.forEach((c, i) =>
    c.addEventListener('click', () => {
      stopAuto();
      pick(i);
    }),
  );
  // Arrow keys move between options, like a native radio group.
  picker.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    stopAuto();
    const next = (idx + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + chips.length) % chips.length;
    pick(next);
    chips[next].focus();
  });
  stage.addEventListener('click', stopAuto);

  // Until someone interacts, walk through the problems so the hero explains itself.
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(picker);
  const tick = (now: number) => {
    if (auto && visible && !document.hidden) {
      const p = (now - t0) / CYCLE;
      if (p >= 1) pick((idx + 1) % chips.length);
      else card.style.setProperty('--prog', p.toFixed(3));
    } else if (auto) t0 = now - (Number(card.style.getPropertyValue('--prog')) || 0) * CYCLE;
    if (auto) requestAnimationFrame(tick);
  };
  setTimeout(() => {
    pick(0);
    if (auto) requestAnimationFrame(tick);
  }, 1400);
}

function initSpotlight(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-spot]').forEach((el) =>
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }),
  );
}

function initTilt(root: HTMLElement) {
  if (reducedMotion()) return;
  root.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translateY(-4px)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });
}

function initChat(root: HTMLElement) {
  const chat = root.querySelector<HTMLElement>('[data-chat]');
  if (!chat) return;
  const bubs = [...chat.querySelectorAll<HTMLElement>('.bub')];
  let timer = 0;
  const play = () => {
    bubs.forEach((b) => b.classList.remove('show'));
    bubs.forEach((b, i) => (timer = window.setTimeout(() => b.classList.add('show'), 400 + i * 1100)));
  };
  new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) play();
      else clearTimeout(timer);
    },
    { threshold: 0.5 },
  ).observe(chat);
}

function initSteps(root: HTMLElement) {
  const steps = root.querySelector<HTMLElement>('[data-steps]');
  if (!steps) return;
  const line = steps.querySelector<HTMLElement>('.steps-line span')!;
  // measured once per frame, and only while the steps are near the screen (it read the layout on every scroll event)
  let near = false, queued = false, prev = '';
  const update = () => {
    queued = false;
    const r = steps.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (innerHeight * 0.5))).toFixed(3);
    if (p !== prev) line.style.setProperty('--p', (prev = p));
  };
  new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) update(); }, { rootMargin: '200px 0px' }).observe(steps);
  addEventListener('scroll', () => { if (near && !queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

function initForm(root: HTMLElement) {
  root.querySelectorAll<HTMLFormElement>('[data-wa-form]').forEach((f) =>
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      sendFormToWhatsApp(f);
    }),
  );
}

function escapeHTML(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function initCert(root: HTMLElement) {
  const dlg = root.querySelector<HTMLDialogElement>('[data-cert]');
  if (!dlg) return;
  let opener: HTMLElement | null = null;
  root.querySelectorAll<HTMLElement>('[data-cert-open]').forEach((b) =>
    b.addEventListener('click', () => { opener = b; dlg.showModal(); }),
  );
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || (e.target as HTMLElement).closest('[data-cert-close]')) dlg.close();
  });
  dlg.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}
