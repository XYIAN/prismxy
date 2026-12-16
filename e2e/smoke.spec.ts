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
