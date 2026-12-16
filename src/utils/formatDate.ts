/**
 * Format a date the same way on the server and in every browser.
 *
 * `toLocaleDateString()` with no arguments uses the runtime's locale and time
 * zone, so a page prerendered on a UTC build machine disagrees with a browser in
 * another zone and React reports a hydration mismatch (#418).
 */
export const formatDate = (date: Date): string =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC' }).format(date);

/**
 * Format a date in the visitor's own time zone (still a fixed en-US layout).
 *
 * Use this only for dates created in the browser after hydration, such as a
 * profile made on the dashboard: formatting those in UTC can show tomorrow's
 * date for someone creating one in the evening. Dates that are also rendered on
 * the server must keep using `formatDate`.
 */
export const formatLocalDate = (date: Date): string => new Intl.DateTimeFormat('en-US').format(date);

/**
 * Format a number with en-US digit grouping on the server and in every browser.
 * `toLocaleString()` with no arguments follows the browser's locale ("15.420" in
 * de-DE), which disagrees with the server render and triggers React #418.
 */
export const formatNumber = (value: number): string => new Intl.NumberFormat('en-US').format(value);
