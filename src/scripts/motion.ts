// Quiet, dependency-free motion helpers. Re-run after every client-side navigation.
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

function header() {
  const h = document.querySelector<HTMLElement>('.site-header');
  if (!h) return;
  const update = () => (h.dataset.scrolled = String(window.scrollY > 12));
  update();
  window.addEventListener('scroll', update, { passive: true });
}

export function initMotion() {
  reveal();
  header();
}
