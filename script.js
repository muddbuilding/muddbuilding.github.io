/* ── Header scroll state ──────────────── */
const header = document.querySelector('[data-header]');
const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();

/* ── Mobile nav toggle ────────────────── */
const toggle  = document.querySelector('[data-nav-toggle]');
const navList = document.querySelector('[data-nav-list]');

toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  navList.classList.toggle('open', !isOpen);
});

navList.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    navList.classList.remove('open');
  });
});

/* ── Scroll reveals ───────────────────── */
function makeObserver(opts) {
  return new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, opts);
}

const revealObs = makeObserver({ threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
const heroObs   = makeObserver({ threshold: 0.05, rootMargin: '0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
document.querySelectorAll('.slide-in').forEach(el => heroObs.observe(el));

/* ── Active nav link ──────────────────── */
const navLinks = document.querySelectorAll('[data-nav-link]');
const sections = document.querySelectorAll('[data-section]');

const activeObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.id;
      navLinks.forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`)
      );
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => activeObs.observe(s));
