/**
 * Google Analytics 4, loaded only after the visitor agrees in the cookie bar.
 * Also counts phone and e-mail clicks and sent enquiries (event "legia:lead").
 */
import { CONSENT_KEY, readConsent, serializeConsent, isMeasurementId, type ConsentChoice } from '../lib/consent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function loadStoredChoice(): ConsentChoice | null {
  try {
    return readConsent(localStorage.getItem(CONSENT_KEY), new Date());
  } catch {
    return null; // storage blocked (private mode): ask on every visit
  }
}

function storeChoice(choice: ConsentChoice): void {
  try {
    localStorage.setItem(CONSENT_KEY, serializeConsent(choice, new Date()));
  } catch {
    // storage blocked: the choice still applies to this page view
  }
}

function startAnalytics(id: string): void {
  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(script);
}

function stopAnalytics(): void {
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  const host = location.hostname;
  document.cookie.split(';').forEach((pair) => {
    const name = pair.split('=')[0].trim();
    if (!name.startsWith('_ga')) return;
    for (const domain of ['', `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  });
}

function track(name: string, params: Record<string, string> = {}): void {
  window.gtag?.('event', name, params);
}

function initTracking(): void {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="tel:"], a[href^="mailto:"]');
    if (!link) return;
    track(link.href.startsWith('tel:') ? 'phone_click' : 'email_click', { link_location: location.pathname });
  });
  document.addEventListener('legia:lead', (event) => {
    const service = (event as CustomEvent<{ service?: string }>).detail?.service ?? '';
    track('generate_lead', { service });
  });
}

function initConsent(bar: HTMLElement): void {
  const id = bar.dataset.gaId ?? '';
  if (!isMeasurementId(id)) return;

  const show = () => {
    bar.hidden = false;
    requestAnimationFrame(() => bar.classList.add('is-open'));
  };
  const hide = () => {
    bar.classList.remove('is-open');
    bar.hidden = true;
  };
  const choose = (choice: ConsentChoice) => {
    storeChoice(choice);
    hide();
    if (choice === 'granted') startAnalytics(id);
    else stopAnalytics();
  };

  bar.querySelector('[data-cookies-accept]')?.addEventListener('click', () => choose('granted'));
  bar.querySelector('[data-cookies-reject]')?.addEventListener('click', () => choose('denied'));
  document.querySelectorAll('[data-cookie-settings]').forEach((button) => button.addEventListener('click', show));

  const stored = loadStoredChoice();
  if (stored === 'granted') startAnalytics(id);
  else if (stored === null) show();
  initTracking();
}

const bar = document.querySelector<HTMLElement>('[data-cookies]');
if (bar) initConsent(bar);
