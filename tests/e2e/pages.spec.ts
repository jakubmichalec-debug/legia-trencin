import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SERVICE_PAGES = [
  { path: '/servis', formKey: 'servis' },
  { path: '/ekasa', formKey: 'ekasa' },
  { path: '/siete', formKey: 'siete' },
  { path: '/zabezpecovacie-systemy', formKey: 'kamery' },
  { path: '/kancelarska-technika', formKey: 'kancelarska-technika' },
  { path: '/mailove-riesenia', formKey: 'mail' },
  { path: '/prenajom', formKey: 'prenajom' },
  { path: '/dalsie-sluzby', formKey: 'ine' },
];
const OTHER_PAGES = ['/informacny-system-pis', '/o-nas', '/kontakt', '/ochrana-osobnych-udajov'];

test.describe('inner pages', () => {
  for (const path of [...SERVICE_PAGES.map((p) => p.path), ...OTHER_PAGES]) {
    test(`${path} has one h1, a breadcrumb and no serious accessibility issues`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.getByRole('navigation', { name: 'Omrvinková navigácia' })).toBeVisible();
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
      const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }

  for (const { path, formKey } of SERVICE_PAGES) {
    test(`${path} pre-selects its service in the contact form`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('#f-sluzba')).toHaveValue(formKey);
    });
  }

  test('the topic bar marks the section in view', async ({ page }) => {
    await page.addInitScript(() => { document.documentElement.style.scrollBehavior = 'auto'; });
    await page.goto('/zabezpecovacie-systemy');
    await page.locator('[data-topic-link="pristup"]').click();
    await expect(page.locator('[data-topic-link="pristup"]')).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('[data-topic-link="kamery"]')).toHaveAttribute('aria-current', 'false');
  });

  test('the eKasa calculator rounds a cash payment to five cents', async ({ page }) => {
    await page.goto('/ekasa');
    await page.getByLabel('Vyskúšajte: suma nákupu').fill('12,37');
    await expect(page.locator('[data-cash-result]')).toContainText('12,35');
    await page.getByLabel('Vyskúšajte: suma nákupu').fill('abc');
    await expect(page.locator('[data-cash-result]')).toContainText('Zadajte sumu ako číslo');
  });

  test('the e-mail price list switches to yearly billing', async ({ page }) => {
    await page.goto('/mailove-riesenia');
    const basic = page.locator('.plan').first();
    await expect(basic).toContainText('8,80');
    const yearly = page.getByRole('radio', { name: /Platba na rok/ });
    await yearly.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await yearly.check();
    await expect(basic.locator('.plan__price--year')).toBeVisible();
    await expect(basic.locator('.plan__price--year')).toContainText('88,00');
    await expect(basic.locator('.plan__price--quarter')).toBeHidden();
  });

  test('the PIS module tabs switch with mouse and keyboard', async ({ page }) => {
    await page.goto('/informacny-system-pis');
    await page.getByRole('tab', { name: /Mzdy/ }).click();
    await expect(page.getByRole('tabpanel', { name: /Mzdy/ })).toBeVisible();
    await expect(page.locator('#modul-system')).toBeHidden();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('tab', { name: /Dochádzka/ })).toBeFocused();
    await expect(page.locator('#modul-dochadzka')).toBeVisible();
  });

  test('an old legia.sk address leads to the new page', async ({ page }) => {
    await page.goto('/sk/sluzby/servis-vypoctovej-techniky/a-41/');
    await expect(page).toHaveURL(/\/servis\/?$/);
    await expect(page.locator('h1')).toHaveText('Servis výpočtovej techniky');
  });

  test('the privacy page keeps the original applicant text', async ({ page }) => {
    await page.goto('/ochrana-osobnych-udajov');
    await expect(page.getByText('vedenia databázy uchádzačov o zamestnanie', { exact: false })).toBeVisible();
    await expect(page.getByText('NÁVRH – na schválenie', { exact: false })).toHaveCount(2);
  });
});

test.describe('inner pages without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every PIS module and the e-mail prices are readable', async ({ page }) => {
    await page.goto('/informacny-system-pis');
    for (const id of ['system', 'personalistika', 'mzdy', 'dochadzka', 'sklad', 'uctovnictvo']) {
      await expect(page.locator(`#modul-${id}`)).toBeVisible();
    }
    await page.goto('/mailove-riesenia');
    await expect(page.locator('.plan').first()).toContainText('8,80');
  });
});
