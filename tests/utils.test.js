/**
 * tests/utils.test.js
 */

const { formatPrice, slugify, clamp } = require('../src/utils');

module.exports = function ({ describe, assert }) {
  describe('utils › formatPrice', () => {
    assert('formats whole number', formatPrice(10), '$10.00');
    assert('formats decimal',      formatPrice(49.99), '$49.99');
    assert('formats EUR',          formatPrice(9.5, 'EUR'), '€9.50');
  });

  describe('utils › slugify', () => {
    assert('lowercases text',         slugify('Hello World'), 'hello-world');
    assert('removes special chars',   slugify('USB-C Hub!'),  'usb-c-hub');
    assert('collapses multiple dashes', slugify('foo  bar'),  'foo-bar');
    assert('trims whitespace',        slugify('  trim me  '), 'trim-me');
  });

  describe('utils › clamp', () => {
    assert('returns value within range', clamp(5, 1, 10),  5);
    assert('clamps to min',             clamp(-5, 0, 10),  0);
    assert('clamps to max',             clamp(20, 0, 10), 10);
  });
};
