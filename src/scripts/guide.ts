import { withBase } from '../lib/base-path.mjs';
import { isComplete, recommend, type AudienceKey, type GuideAnswers, type NeedKey, type UrgencyKey } from '../lib/guide';

const STEPS = 3;
const RESULT_STEP = STEPS + 1;
/** Pause after a pointer pick on a single-choice step, so the visitor sees the tick land. */
const AUTO_ADVANCE_MS = 260;

interface GuideElements {
  root: HTMLElement;
  form: HTMLFormElement;
  steps: HTMLElement[];
  result: HTMLElement;
  count: HTMLElement;
  bar: HTMLElement;
  back: HTMLButtonElement;
  next: HTMLButtonElement;
  restart: HTMLButtonElement;
}

function query<T extends Element>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Guide markup is missing ${selector}`);
  return el;
}

function readAnswers(form: HTMLFormElement): GuideAnswers {
  const data = new FormData(form);
  return {
    audience: (data.get('audience') as AudienceKey | null) ?? null,
    needs: data.getAll('needs') as NeedKey[],
    urgency: (data.get('urgency') as UrgencyKey | null) ?? null,
  };
}

function stepAnswered(step: number, answers: GuideAnswers): boolean {
  if (step === 1) return answers.audience !== null;
  if (step === 2) return answers.needs.length > 0;
  return answers.urgency !== null;
}

function renderResult(el: GuideElements, answers: GuideAnswers): void {
  if (!isComplete(answers)) return;
  const rec = recommend(answers);

  el.result.querySelectorAll<HTMLElement>('[data-guide-pack]').forEach((pack) => {
    pack.hidden = pack.dataset.guidePack !== rec.packageKey;
  });
  query<HTMLElement>(el.result, '[data-guide-result-title]').textContent = rec.packageKey
    ? 'Odporúčame balík'
    : rec.services.length > 1 ? 'Odporúčame tieto služby' : 'Odporúčame';

  const list = query<HTMLUListElement>(el.result, '[data-guide-services]');
  list.replaceChildren(
    ...rec.services.map((s) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = withBase(s.href, import.meta.env.BASE_URL);
      a.textContent = s.label;
      li.append(a);
      return li;
    }),
  );

  const urgent = rec.primary === 'call';
  query<HTMLElement>(el.result, '[data-guide-call]').hidden = !urgent;
  query<HTMLElement>(el.result, '[data-guide-send]').hidden = urgent;
  query<HTMLElement>(el.result, '[data-guide-send-alt]').hidden = !urgent;
  el.root.dataset.formService = rec.formService;
  el.root.dataset.summary = rec.summary;
}

/** Hands the guide's answers to the contact form: selected service plus a summary message. */
function fillContactForm(root: HTMLElement): void {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  const select = form.elements.namedItem('sluzba') as HTMLSelectElement | null;
  const message = form.elements.namedItem('sprava') as HTMLTextAreaElement | null;
  if (select && root.dataset.formService) select.value = root.dataset.formService;
  if (message && root.dataset.summary) {
    const untouched = message.value.trim() === '' || message.value === message.dataset.fromGuide;
    if (untouched) {
      message.value = root.dataset.summary;
      message.dataset.fromGuide = root.dataset.summary;
    }
  }
  window.setTimeout(() => form.querySelector<HTMLInputElement>('#f-meno')?.focus({ preventScroll: true }), 450);
}

function show(el: GuideElements, step: number, dir: 'forward' | 'back', moveFocus: boolean): void {
  el.root.dataset.step = String(step);
  el.root.dataset.dir = dir;
  const panels = [...el.steps, el.result];
  panels.forEach((panel, index) => {
    const active = index + 1 === step;
    panel.hidden = !active;
    panel.classList.toggle('is-entering', active);
  });

  const onResult = step === RESULT_STEP;
  el.count.textContent = onResult ? 'Hotovo' : `Krok ${step} z ${STEPS}`;
  el.bar.style.setProperty('--progress', String(Math.min(step, STEPS) / STEPS));
  el.back.hidden = step === 1;
  el.next.hidden = onResult;
  el.restart.hidden = !onResult;
  el.next.textContent = step === STEPS ? 'Zobraziť odporúčanie' : 'Pokračovať';
  el.next.disabled = !onResult && !stepAnswered(step, readAnswers(el.form));

  if (onResult) renderResult(el, readAnswers(el.form));
  if (moveFocus) query<HTMLElement>(panels[step - 1], '.guide__q').focus({ preventScroll: true });
}

export function initGuide(): void {
  const root = document.querySelector<HTMLElement>('[data-guide]');
  if (!root) return;
  const form = query<HTMLFormElement>(root, '[data-guide-form]');
  const el: GuideElements = {
    root,
    form,
    steps: [...form.querySelectorAll<HTMLElement>('[data-guide-step]')],
    result: query(form, '[data-guide-result]'),
    count: query(root, '[data-guide-count]'),
    bar: query(root, '[data-guide-bar]'),
    back: query(form, '[data-guide-back]'),
    next: query(form, '[data-guide-next]'),
    restart: query(form, '[data-guide-restart]'),
  };
  const current = () => Number(root.dataset.step ?? '1');
  let pointerPick = false;

  form.addEventListener('pointerdown', () => { pointerPick = true; });
  form.addEventListener('keydown', () => { pointerPick = false; });
  form.addEventListener('submit', (event) => event.preventDefault());

  form.addEventListener('change', (event) => {
    const step = current();
    el.next.disabled = !stepAnswered(step, readAnswers(form));
    const input = event.target as HTMLInputElement;
    if (input.type === 'radio' && pointerPick) {
      window.setTimeout(() => { if (current() === step) show(el, step + 1, 'forward', true); }, AUTO_ADVANCE_MS);
    }
  });

  el.next.addEventListener('click', () => {
    if (!el.next.disabled) show(el, current() + 1, 'forward', true);
  });
  el.back.addEventListener('click', () => show(el, current() - 1, 'back', true));
  el.restart.addEventListener('click', () => {
    form.reset();
    show(el, 1, 'back', true);
  });
  el.result.querySelectorAll('[data-guide-send], [data-guide-send-alt]').forEach((link) =>
    link.addEventListener('click', () => fillContactForm(root)),
  );

  show(el, 1, 'forward', false);
}
