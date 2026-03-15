/**
 * utils.js – shared helper functions
 */

/**
 * Formats a number as a currency string.
 * @param {number} amount
 * @param {string} currency  ISO 4217 code, e.g. "USD"
 * @returns {string}  e.g. "$12.99"
 */
function formatPrice(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Converts a human-readable string into a URL-friendly slug.
 * @param {string} text
 * @returns {string}  e.g. "hello-world"
 */
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}

/**
 * Clamps a number between min and max.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

module.exports = { formatPrice, slugify, clamp };
