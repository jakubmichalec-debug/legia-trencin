import { defineConfig, devices } from '@playwright/test';

const PORT = 4322;
const ORIGIN = `http://localhost:${PORT}`;
/** A test measurement ID; tests block every request to Google, so nothing is sent. */
export const TEST_GA_ID = 'G-TEST000000';
/** A made-up Web3Forms key; tests intercept every request to Web3Forms. */
export const TEST_FORM_KEY = '00000000-0000-4000-8000-000000000000';
/** Most tests start with the cookie choice already made, so the bar covers nothing. */
const choiceMade = {
  cookies: [],
  origins: [{ origin: ORIGIN, localStorage: [{ name: 'legia-cookies', value: JSON.stringify({ choice: 'denied', at: new Date().toISOString() }) }] }],
};

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: ORIGIN, storageState: choiceMade },
  webServer: {
    command: `npx astro build && npx astro preview --port ${PORT}`,
    port: PORT,
    reuseExistingServer: false,
    env: { PUBLIC_GA_ID: TEST_GA_ID, PUBLIC_FORM_KEY: TEST_FORM_KEY },
    timeout: 180_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
