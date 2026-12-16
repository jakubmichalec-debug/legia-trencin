/** Live calculator on the eKasa page: shows what a customer pays in cash for a given amount. */
import { parseEuroToCents, roundCashCents, formatEuro } from '../lib/cash-rounding';

const HINT = 'Zadajte sumu a uvidíte, koľko zaplatí zákazník.';

function render(result: HTMLElement, value: string): void {
  if (value.trim() === '') {
    result.dataset.state = '';
    result.textContent = HINT;
    return;
  }
  const cents = parseEuroToCents(value);
  if (cents === null) {
    result.dataset.state = 'error';
    result.textContent = 'Zadajte sumu ako číslo, napríklad 12,37.';
    return;
  }
  const rounded = roundCashCents(cents);
  const diff = rounded - cents;
  const change = diff === 0 ? 'bez zmeny' : diff > 0 ? `o ${formatEuro(diff)} viac` : `o ${formatEuro(-diff)} menej`;
  result.dataset.state = 'ok';
  result.replaceChildren(
    'V hotovosti zaplatí ',
    Object.assign(document.createElement('strong'), { textContent: formatEuro(rounded) }),
    ` (${change}), kartou ${formatEuro(cents)}.`,
  );
}

function initCashRounding(): void {
  document.querySelectorAll<HTMLElement>('[data-cash]').forEach((widget) => {
    const input = widget.querySelector<HTMLInputElement>('[data-cash-input]');
    const result = widget.querySelector<HTMLElement>('[data-cash-result]');
    if (!input || !result) return;
    input.addEventListener('input', () => render(result, input.value));
  });
}

initCashRounding();
