import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('home page', () => {
  test('shows what, where and how to contact above the fold', async ({ page }) => {
    await page.goto('/');
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toContainText('Trenčíne');
    await expect(h1).toBeInViewport();
    const cta = page.locator('.hero').getByRole('link', { name: 'Nezáväzná ponuka' });
    await expect(cta).toBeInViewport();
    await expect(page.locator('.hero a[href="tel:+421326521285"]')).toBeVisible();
  });

  test('has exactly one h1 and the LocalBusiness schema', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    expect(schema['@type']).toBe('LocalBusiness');
    expect(schema.openingHours).toBe('Mo-Fr 07:30-16:00');
  });

  test('the PIS demo button pre-selects PIS in the contact form', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Požiadať o ukážku' }).click();
    await expect(page.locator('#f-sluzba')).toHaveValue('pis');
  });

  test('a ?sluzba= link pre-selects the service on the contact page', async ({ page }) => {
    await page.goto('/kontakt?sluzba=ekasa');
    await expect(page.locator('#f-sluzba')).toHaveValue('ekasa');
  });

  test('empty submit shows Slovak validation messages and focuses the first field', async ({ page }) => {
    await page.goto('/#kontakt');
    await page.getByRole('button', { name: 'Odoslať požiadavku' }).click();
    await expect(page.getByText('Zadajte svoje meno.')).toBeVisible();
    await expect(page.getByText('Zadajte telefón alebo e-mail', { exact: false })).toBeVisible();
    await expect(page.locator('#f-meno')).toBeFocused();
  });

  test('a valid enquiry is sent to Web3Forms as a readable e-mail', async ({ page }) => {
    let sent: Record<string, string> | null = null;
    await page.route('https://api.web3forms.com/submit', async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' });
    });
    await page.goto('/#kontakt');
    await page.locator('#f-meno').fill('Ján Novák');
    await page.locator('#f-kontakt').fill('jan@firma.sk');
    await page.locator('#f-sluzba').selectOption('ekasa');
    await page.getByRole('button', { name: 'Odoslať požiadavku' }).click();
    await expect(page.locator('[data-form-status]')).toContainText('Ďakujeme, ozveme sa vám');
    await expect(page.locator('#f-meno')).toHaveValue('');
    expect(sent).toMatchObject({
      access_key: '00000000-0000-4000-8000-000000000000',
      subject: 'Dopyt z webu – eKasa a pokladničné systémy',
      email: 'jan@firma.sk',
      Meno: 'Ján Novák',
      Stránka: '/',
    });
  });

  test('when sending fails, the visitor keeps the text and is told to call', async ({ page }) => {
    await page.route('https://api.web3forms.com/submit', (route) =>
      route.fulfill({ status: 400, contentType: 'application/json', body: '{"success":false,"message":"Invalid"}' }),
    );
    await page.goto('/#kontakt');
    await page.locator('#f-meno').fill('Ján Novák');
    await page.locator('#f-kontakt').fill('0905 123 456');
    await page.getByRole('button', { name: 'Odoslať požiadavku' }).click();
    await expect(page.locator('[data-form-status]')).toContainText('nepodarilo odoslať');
    await expect(page.locator('#f-meno')).toHaveValue('Ján Novák');
  });

  test('every internal link resolves (no 404s)', async ({ page, request }) => {
    await page.goto('/');
    const hrefs = await page.$$eval('a[href^="/"]', (links) =>
      [...new Set(links.map((a) => a.getAttribute('href')!.split('#')[0].split('?')[0]).filter(Boolean))],
    );
    expect(hrefs.length).toBeGreaterThan(10);
    for (const href of hrefs) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });

  test('has no serious or critical accessibility violations', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => document.querySelectorAll('[data-reveal],[data-draw]').forEach((e) => e.classList.add('is-visible')));
    await page.waitForTimeout(1500);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(blocking.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
  });
});

test.describe('motion and resilience', () => {
  test('with reduced motion, nothing is moved by transforms', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const heroSubAnimation = await page.locator('.hero__sub').evaluate((el) => getComputedStyle(el).animationName);
    expect(heroSubAnimation).toBe('none');
    const pack = page.locator('.pack-wrap').first();
    await pack.scrollIntoViewIfNeeded();
    await expect(pack).toHaveCSS('transform', 'none');
    await expect(page.locator('.pack__img').first()).toHaveCSS('animation-name', 'none');
    await expect(page.locator('.hero__media')).toHaveCSS('animation-name', 'none');
  });

  test('with JavaScript disabled, all content is visible', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('.guide__fallback-link').first()).toBeVisible();
    await expect(page.locator('[data-guide]')).toBeHidden();
    for (const selector of ['.pack', '.spot', '.board__name', '.svc li']) {
      const opacities = await page.locator(selector).evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
      expect(opacities.every((o) => o === '1'), selector).toBe(true);
    }
    await context.close();
  });
});

test.describe('header call to action', () => {
  test('the header always offers a quote, at any width', async ({ page, isMobile }) => {
    await page.goto('/');
    const name = isMobile ? 'Chcem ponuku' : 'Nezáväzná ponuka';
    const cta = page.getByRole('banner').getByRole('link', { name, exact: true });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute('href', '#kontakt');
    await page.mouse.wheel(0, 2500);
    await expect(cta).toBeInViewport();
  });
});

/** Clicks a guide chip the way a visitor does: on the chip (its <label>), not the hidden input. */
const pick = (scope: import('@playwright/test').Locator, label: string) =>
  scope.locator('label.chip').filter({ hasText: new RegExp(`^${label}$`) }).click();

test.describe('guide', () => {
  // Smooth scrolling keeps elements moving while Playwright re-scrolls between retries; visitors are unaffected.
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      document.addEventListener('DOMContentLoaded', () => {
        document.documentElement.style.scrollBehavior = 'auto';
      });
    });
  });

  test('recommends the shop package and hands the answers to the contact form', async ({ page }) => {
    await page.goto('/');
    const guide = page.locator('[data-guide]');
    const next = guide.locator('[data-guide-next]');
    await guide.scrollIntoViewIfNeeded();
    await expect(next).toBeDisabled();

    await pick(guide, 'Obchod, kaviareň, salón');
    await expect(guide.getByText('Krok 2 z 3')).toBeVisible();
    await pick(guide, 'Pokladnica eKasa');
    await pick(guide, 'Kamery');
    await next.click();
    await pick(guide, 'Do mesiaca');
    await expect(guide.getByText('Hotovo')).toBeVisible();

    await expect(guide.getByText('Balík pre prevádzku')).toBeVisible();
    await guide.getByRole('link', { name: 'Poslať dopyt' }).click();
    await expect(page.locator('#f-sluzba')).toHaveValue('balik-prevadzka');
    await expect(page.locator('#f-sprava')).toHaveValue(/Pokladnica eKasa, Kamery/);
  });

  test('an urgent problem leads to a phone call, and the guide can go back and restart', async ({ page }) => {
    await page.goto('/');
    const guide = page.locator('[data-guide]');
    await guide.scrollIntoViewIfNeeded();
    await pick(guide, 'Firma / kancelária');
    await guide.getByRole('button', { name: 'Späť' }).click();
    await expect(guide.getByText('Krok 1 z 3')).toBeVisible();
    await guide.locator('[data-guide-next]').click();
    await pick(guide, 'Pokazená technika');
    await guide.locator('[data-guide-next]').click();
    await pick(guide, 'Niečo nefunguje – súrne');

    const call = guide.getByRole('link', { name: 'Zavolať hneď' });
    await expect(call).toBeVisible();
    await expect(call).toHaveAttribute('href', 'tel:+421326521285');
    await expect(guide.getByRole('link', { name: 'Servis' })).toHaveCount(0);
    await expect(guide.getByRole('link', { name: 'Pokazená technika' })).toHaveAttribute('href', '/servis');

    await guide.getByRole('button', { name: 'Začať znova' }).click();
    await expect(guide.getByText('Krok 1 z 3')).toBeVisible();
    await expect(guide.locator('input[name="audience"]:checked')).toHaveCount(0);
  });

  test('can be completed with the keyboard alone', async ({ page }) => {
    await page.goto('/');
    const guide = page.locator('[data-guide]');
    await guide.locator('input[name="audience"]').first().focus();
    await page.keyboard.press('Space');
    await expect(guide.getByText('Krok 1 z 3')).toBeVisible(); // keyboard picks do not jump ahead
    await guide.locator('[data-guide-next]').press('Enter');
    await expect(guide.locator('legend', { hasText: 'Čo riešite?' })).toBeFocused();
  });
});
