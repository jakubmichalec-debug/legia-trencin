import { test, expect, type Page } from '@playwright/test';

const GTAG = /googletagmanager\.com|google-analytics\.com/;

/** Block Google and count how often the analytics script was requested. */
async function watchGoogle(page: Page): Promise<() => number> {
  let requests = 0;
  await page.route(GTAG, (route) => {
    requests += 1;
    return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
  });
  return () => requests;
}

test.describe('cookie consent', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('a first visit shows the bar and loads nothing from Google', async ({ page }) => {
    const googleRequests = await watchGoogle(page);
    await page.goto('/');
    await expect(page.getByRole('region', { name: 'Môžeme merať návštevnosť?' })).toBeVisible();
    await page.waitForLoadState('networkidle');
    expect(googleRequests()).toBe(0);
  });

  test('declining hides the bar for good and never loads analytics', async ({ page }) => {
    const googleRequests = await watchGoogle(page);
    await page.goto('/servis');
    await page.getByRole('button', { name: 'Nesúhlasím' }).click();
    await expect(page.locator('[data-cookies]')).toBeHidden();
    await page.reload();
    await page.waitForLoadState('networkidle');
    await expect(page.locator('[data-cookies]')).toBeHidden();
    expect(googleRequests()).toBe(0);
  });

  test('agreeing loads analytics now and on the next page', async ({ page }) => {
    const googleRequests = await watchGoogle(page);
    await page.goto('/');
    await page.getByRole('button', { name: 'Súhlasím', exact: true }).click();
    await expect(page.locator('[data-cookies]')).toBeHidden();
    await expect.poll(googleRequests).toBeGreaterThan(0);
    const before = googleRequests();
    await page.goto('/kontakt');
    await expect(page.locator('[data-cookies]')).toBeHidden();
    await expect.poll(googleRequests).toBeGreaterThan(before);
  });

  test('the footer button reopens the choice', async ({ page }) => {
    await watchGoogle(page);
    await page.goto('/o-nas');
    await page.getByRole('button', { name: 'Nesúhlasím' }).click();
    await page.getByRole('button', { name: 'Nastavenia cookies' }).click();
    await expect(page.getByRole('region', { name: 'Môžeme merať návštevnosť?' })).toBeVisible();
  });
});
