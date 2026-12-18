// Small, dependency-free motion helpers. Re-run after every client-side navigation.
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function reveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (reduce() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
}

function tilt() {
  if (reduce() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = '1';
    const target = card.querySelector<HTMLElement>('.tilt') ?? card;
    card.addEventListener('pointermove', (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width;
      const y = (ev.clientY - r.top) / r.height;
      target.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
      target.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
      target.style.setProperty('--gx', `${x * 100}%`);
      target.style.setProperty('--gy', `${y * 100}%`);
      target.style.setProperty('--lift', '-6px');
    });
    card.addEventListener('pointerleave', () => {
      for (const p of ['--rx', '--ry', '--lift']) target.style.removeProperty(p);
    });
  });
}

function header() {
  const h = document.querySelector<HTMLElement>('.site-header');
  if (!h) return;
  const update = () => (h.dataset.scrolled = String(window.scrollY > 12));
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function parallax() {
  if (reduce()) return;
  const els = document.querySelectorAll<HTMLElement>('[data-parallax]');
  if (!els.length) return;
  let ticking = false;
  const run = () => {
    const y = window.scrollY;
    els.forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0.15;
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
}

export function initMotion() {
  reveal();
  tilt();
  header();
  parallax();
}
