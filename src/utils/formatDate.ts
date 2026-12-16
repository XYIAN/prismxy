/**
 * Format a date the same way on the server and in every browser.
 *
 * `toLocaleDateString()` with no arguments uses the runtime's locale and time
 * zone, so a page prerendered on a UTC build machine disagrees with a browser in
 * another zone and React reports a hydration mismatch (#418).
 */
export const formatDate = (date: Date): string =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC' }).format(date);
