import { expect, test } from './fixtures';

const ROUTES = [
  '/',
  '/about',
  '/portfolio',
  '/contact',
  '/create',
  '/dashboard',
  '/privacy',
  '/user/john-doe',
  '/user/creative-portfolio',
];

for (const route of ROUTES) {
  test(`${route} renders without page errors or failed requests`, async ({ page }) => {
    const pageErrors: string[] = [];
    const failedRequests: string[] = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('response', response => {
      if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`);
    });

    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await page.waitForLoadState('networkidle');

    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });
}

// Status-only checks go through the request API: no page, so no stylesheets or images to wait for.
test('an unknown route is a real 404', async ({ request }) => {
  expect((await request.get('/junk-xyz')).status()).toBe(404);
});

test('an unknown profile slug is a real 404', async ({ request }) => {
  expect((await request.get('/user/nope')).status()).toBe(404);
});

test('sitemap.xml and robots.txt are served', async ({ request }) => {
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
  expect((await request.get('/robots.txt')).status()).toBe(200);
});

test('dashboard dates are the same on the server and in the browser', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByText('Created 1/1/2024')).toBeVisible();
});

test('a theme change reaches every component and survives a reload', async ({ page }) => {
  await page.goto('/contact');

  // The submit button takes its colour from useTheme; the footer switcher is another consumer.
  const submit = page.getByRole('button', { name: 'Send Message' });
  await expect(submit).toHaveCSS('background-color', 'rgb(0, 212, 255)');

  await page.locator('footer .p-dropdown').click();
  await page.getByRole('option', { name: 'Purple Haze' }).click();

  await expect(submit).toHaveCSS('background-color', 'rgb(139, 92, 246)', { timeout: 5000 });
  expect(await page.evaluate(() => localStorage.getItem('prismxy-theme'))).toBe('purple');

  await page.reload();
  await expect(page.getByRole('button', { name: 'Send Message' })).toHaveCSS(
    'background-color',
    'rgb(139, 92, 246)'
  );
});

// A browser in another locale and time zone than the machine that built the pages. Anything that
// formats numbers or dates with the runtime's own locale renders differently here than on the
// server, and React reports a hydration mismatch (#418).
test.describe('a German browser', () => {
  test.use({ locale: 'de-DE', timezoneId: 'Europe/Berlin' });

  for (const route of ROUTES) {
    test(`${route} hydrates without errors`, async ({ page }) => {
      const pageErrors: string[] = [];
      const consoleErrors: string[] = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      page.on('console', message => {
        // The fixture aborts third-party requests (fonts), which the browser logs as errors.
        if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) {
          consoleErrors.push(message.text());
        }
      });

      await page.goto(route);
      await page.waitForLoadState('networkidle');

      expect(pageErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);
    });
  }
});

test('a profile made on the dashboard has no dead View link and shows the local date', async ({
  page,
}) => {
  await page.goto('/dashboard');

  // The sample profiles have pages; the two View links point at routes that exist.
  await expect(page.getByRole('link', { name: 'View' })).toHaveCount(2);

  await page.getByRole('button', { name: 'Create New Profile' }).click();
  await page.getByRole('dialog').getByRole('textbox').fill('Evening Test');
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /create/i })
    .last()
    .click();

  const card = page
    .locator('h3', { hasText: 'Evening Test' })
    .locator('xpath=ancestor::*[contains(@class,"p-card")][1]');
  await expect(card).toBeVisible({ timeout: 5000 });
  await expect(card.getByRole('link', { name: 'View' })).toHaveCount(0);
  await expect(card.getByText('No public page yet')).toBeVisible();

  // The date is the visitor's today, not UTC's.
  const today = await page.evaluate(() => new Intl.DateTimeFormat('en-US').format(new Date()));
  await expect(card.getByText(`Created ${today}`)).toBeVisible();
});

test('the contact page makes no response-time promise', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByText(/within 24 hours/i)).toHaveCount(0);
  await expect(page.getByText(/response time/i)).toHaveCount(0);
});

test('theme switching is announced and keeps keyboard focus on the dropdown', async ({ page }) => {
  await page.goto('/contact');

  const dropdown = page.locator('footer .p-dropdown');
  const focusable = dropdown.locator('[tabindex="0"]').first();
  await focusable.focus();
  await page.keyboard.press('ArrowDown'); // opens the list
  await page.keyboard.press('ArrowDown'); // moves to the next theme
  await page.keyboard.press('Enter'); // picks it

  // While the switch runs, the live region carries the message and focus has not moved.
  await expect(page.getByRole('status').filter({ hasText: 'Switching theme' })).toBeAttached();
  await expect(focusable).toBeFocused();

  // After it finishes the status is empty again and focus is still on the dropdown.
  await expect(page.getByRole('status').filter({ hasText: 'Switching theme' })).toHaveCount(0, {
    timeout: 5000,
  });
  await expect(focusable).toBeFocused();
});
