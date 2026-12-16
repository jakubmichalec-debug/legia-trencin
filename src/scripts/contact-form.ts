import { validateContact, type ContactErrors, type ContactInput } from '../lib/contact';
import { isServiceKey, serviceFromQuery } from '../lib/preselect';
import { buildSubmission, isSuccess } from '../lib/web3forms';

const MESSAGES = {
  sending: 'Odosielame…',
  ok: 'Ďakujeme, ozveme sa vám čo najskôr.',
  failed: 'Správu sa nepodarilo odoslať. Skúste to znova alebo nám zavolajte na +421 32 652 12 85.',
  notConnected: 'Formulár zatiaľ nie je pripojený. Zavolajte nám na +421 32 652 12 85 alebo napíšte na legia@legia.sk.',
} as const;

function readInput(form: HTMLFormElement): ContactInput {
  const data = new FormData(form);
  return {
    meno: String(data.get('meno') ?? ''),
    kontakt: String(data.get('kontakt') ?? ''),
    sprava: String(data.get('sprava') ?? ''),
  };
}

function showErrors(form: HTMLFormElement, errors: ContactErrors): void {
  for (const field of ['meno', 'kontakt', 'sprava'] as const) {
    const input = form.elements.namedItem(field) as HTMLInputElement | null;
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
    const message = errors[field] ?? '';
    if (slot) slot.textContent = message;
    input?.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
}

function setStatus(form: HTMLFormElement, state: 'ok' | 'error' | 'info', text: string): void {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  if (!status) return;
  status.dataset.state = state;
  status.textContent = text;
}

function preselect(form: HTMLFormElement, key: string): void {
  const select = form.elements.namedItem('sluzba') as HTMLSelectElement | null;
  if (select && isServiceKey(key)) select.value = key;
}

async function submit(form: HTMLFormElement, endpoint: string, accessKey: string): Promise<void> {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  button?.setAttribute('disabled', '');
  setStatus(form, 'info', MESSAGES.sending);
  const data = new FormData(form);
  const service = String(data.get('sluzba') ?? '');
  const enquiry = {
    ...readInput(form),
    sluzba: service,
    botcheck: String(data.get('botcheck') ?? ''),
    page: window.location.pathname,
  };
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(buildSubmission(enquiry, accessKey)),
    });
    const body: unknown = await response.json().catch(() => null);
    if (!isSuccess(response.status, body)) throw new Error(`Form service answered HTTP ${response.status}`);
    form.reset();
    setStatus(form, 'ok', MESSAGES.ok);
    document.dispatchEvent(new CustomEvent('legia:lead', { detail: { service } }));
  } catch (error) {
    console.error('Contact form submission failed', error);
    setStatus(form, 'error', MESSAGES.failed);
  } finally {
    button?.removeAttribute('disabled');
  }
}

function initMapFacade(): void {
  const trigger = document.querySelector<HTMLButtonElement>('[data-map-load]');
  trigger?.addEventListener('click', () => {
    const container = trigger.closest('[data-map]')?.querySelector('.map__placeholder');
    const src = trigger.dataset.src;
    if (!container || !src) return;
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = 'Mapa – LEGIA a.s., Bratislavská 9, Trenčín';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    container.replaceWith(iframe);
  });
}

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  initMapFacade();
  if (!form) return;

  const fromQuery = serviceFromQuery(window.location.search);
  if (fromQuery) preselect(form, fromQuery);

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLElement>('[data-service]');
    if (link?.dataset.service) preselect(form, link.dataset.service);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const errors = validateContact(readInput(form));
    showErrors(form, errors);
    if (Object.keys(errors).length > 0) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    const endpoint = form.dataset.endpoint ?? '';
    const accessKey = form.dataset.accessKey ?? '';
    if (!endpoint || !accessKey) {
      setStatus(form, 'info', MESSAGES.notConnected);
      return;
    }
    void submit(form, endpoint, accessKey);
  });
}
