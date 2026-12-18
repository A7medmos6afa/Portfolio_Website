// Interface behaviour written for QORVA: top bar, services menu, pointer light, scroll-driven process dial.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---- Top bar + services menu. Runs once: the header persists between pages. ---- */
export function initHeader() {
  const bar = document.querySelector('[data-bar]');
  if (!bar) return;
  const toggle = bar.querySelector('[data-menu-toggle]');
  const menu = bar.querySelector('[data-menu]');
  const group = toggle && toggle.parentElement;
  const isOpen = () => !!menu && menu.classList.contains('is-open');

  // Shrinks after a few pixels, hides while you read downward, returns the moment you scroll up.
  let lastY = scrollY, queued = false;
  const onScroll = () => {
    queued = false;
    const y = Math.max(0, scrollY), dy = y - lastY;
    bar.classList.toggle('is-scrolled', y > 8);
    if (isOpen() || document.body.classList.contains('menu-open') || y < 160) { bar.classList.remove('is-hidden'); lastY = y; }
    else if (dy > 8) { bar.classList.add('is-hidden'); lastY = y; }
    else if (dy < -8) { bar.classList.remove('is-hidden'); lastY = y; }
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  if (!toggle || !menu) return;
  const set = open => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) bar.classList.remove('is-hidden');
  };
  const hoverMode = matchMedia('(hover:hover) and (min-width:961px)').matches;
  let timer;
  toggle.addEventListener('click', e => set(e.detail === 0 ? !isOpen() : hoverMode ? true : !isOpen()));
  if (hoverMode) {
    group.addEventListener('pointerenter', () => { clearTimeout(timer); set(true); });
    group.addEventListener('pointerleave', () => { timer = setTimeout(() => set(false), 180); });
  }
  group.addEventListener('focusout', e => { if (!group.contains(e.relatedTarget)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { set(false); toggle.focus(); } });
  document.addEventListener('pointerdown', e => { if (isOpen() && !group.contains(e.target)) set(false); });
  menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('astro:page-load', () => set(false));
}

/* ---- A soft light that follows the pointer over cards and the closing banner. ---- */
export function initLight() {
  if (!matchMedia('(pointer:fine)').matches || reduce) return () => {};
  const offs = [];
  document.querySelectorAll('[data-light]').forEach(el => {
    const move = e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); };
    el.addEventListener('pointermove', move);
    offs.push(() => el.removeEventListener('pointermove', move));
  });
  return () => offs.forEach(f => f());
}

/* ---- Process dial: a row of ticks fills as you scroll through a pinned section; the step text follows. ---- */
export function initDial() {
  const root = document.querySelector('[data-process]');
  if (!root || reduce) return () => {};
  const svg = root.querySelector('[data-dial]');
  const steps = [...root.querySelectorAll('[data-step]')];
  if (!svg || !steps.length) return () => {};

  const NS = 'http://www.w3.org/2000/svg', N = 56, cx = 500, cy = 490, inner = 350, outer = 430;
  const ticks = [];
  for (let i = 0; i < N; i++) {
    const a = Math.PI * (1 - i / (N - 1));
    const c = Math.cos(a), s = Math.sin(a);
    const t = document.createElementNS(NS, 'line');
    t.setAttribute('x1', (cx + c * inner).toFixed(1)); t.setAttribute('y1', (cy - s * inner).toFixed(1));
    t.setAttribute('x2', (cx + c * outer).toFixed(1)); t.setAttribute('y2', (cy - s * outer).toFixed(1));
    t.setAttribute('class', 'tick');
    svg.appendChild(t); ticks.push(t);
  }
  root.classList.add('is-live');

  let lit = -1, step = -1, queued = false;
  const update = () => {
    queued = false;
    const span = Math.max(1, root.offsetHeight - innerHeight);
    const p = clamp(-root.getBoundingClientRect().top / span, 0, 1);
    const nextLit = Math.round(p * (N - 1));
    if (nextLit !== lit) { ticks.forEach((t, i) => t.classList.toggle('is-lit', i <= nextLit)); lit = nextLit; }
    const nextStep = Math.min(steps.length - 1, Math.floor(p * steps.length));
    if (nextStep !== step) { steps.forEach((s, i) => s.classList.toggle('is-active', i === nextStep)); step = nextStep; }
  };
  const on = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', on, { passive: true });
  addEventListener('resize', on);
  update();
  return () => { removeEventListener('scroll', on); removeEventListener('resize', on); root.classList.remove('is-live'); ticks.forEach(t => t.remove()); };
}
