/**
 * Progressive-enhancement motion: header state, reveals, count-up.
 * Content is fully visible without this script (see .js gating in global.css).
 */
import { isOpenAt } from '../lib/hours';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const HEADER_SCROLL_THRESHOLD = 80;
const COUNT_DURATION_MS = 1200;

function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const hero = document.querySelector<HTMLElement>('.hero');
  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > HEADER_SCROLL_THRESHOLD);
    // Set once and kept: the call to action shines a single time per visit.
    if (hero && window.scrollY > hero.offsetHeight * 0.6) header.classList.add('is-past-hero');
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/** Swaps the header's hours line for "Teraz otvorené" while the office is open. */
function initOpenStatus(): void {
  const status = document.querySelector<HTMLElement>('[data-open-status]');
  const text = status?.querySelector<HTMLElement>('[data-open-text]');
  if (!status || !text || !isOpenAt(new Date())) return;
  status.classList.add('is-open');
  text.textContent = 'Teraz otvorené';
}

function countUp(el: HTMLElement): void {
  const target = Number(el.dataset.countTo);
  const suffix = el.dataset.suffix ?? '';
  if (!Number.isFinite(target) || reducedMotion) return;
  const start = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - start) / COUNT_DURATION_MS);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initReveals(): void {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-count-to], [data-draw]');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-visible');
        if (el.dataset.countTo) countUp(el);
        observer.unobserve(el);
      }
    },
    { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
  );
  targets.forEach((el) => observer.observe(el));
}

/** Cards marked [data-tilt] lean slightly toward a mouse pointer. Touch and reduced motion: off. */
const TILT_MAX_DEG = { x: 4, y: 6 };
function initTilt(): void {
  if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    let frame = 0;
    card.addEventListener('pointermove', (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.classList.add('is-tilting');
        card.style.setProperty('--ry', `${(x * 2 * TILT_MAX_DEG.y).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-y * 2 * TILT_MAX_DEG.x).toFixed(2)}deg`);
      });
    });
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      card.classList.remove('is-tilting');
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  });
}

initHeader();
initOpenStatus();
initReveals();
initTilt();
