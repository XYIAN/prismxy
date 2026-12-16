import { expect, test as base } from '@playwright/test';

const LOCAL_HOSTS = ['localhost', '127.0.0.1'];

// Every page `@import`s a Google Fonts stylesheet, and a page's `load` event waits for it. If that
// request stalls, `page.goto` hangs until the 30 s test timeout, which showed up as a random
// failure of whichever test happened to be navigating. The tests are about this app, so nothing
// outside localhost is fetched.
export const test = base.extend({
  page: async ({ page }, provide) => {
    await page.route(
      url => !LOCAL_HOSTS.includes(url.hostname),
      route => route.abort()
    );
    await provide(page);
  },
});

export { expect };
