/**
 * tests/products.test.js
 */

const { getAllProducts, getProductById, getInStockProducts, formatProduct } = require('../src/products');

module.exports = function ({ describe, assert }) {
  describe('products › getAllProducts', () => {
    const all = getAllProducts();
    assert('returns an array',            Array.isArray(all), true);
    assert('returns 5 products',          all.length, 5);
    assert('first product has id 1',      all[0].id, 1);
  });

  describe('products › getProductById', () => {
    assert('finds product by id',         getProductById(2).name, 'USB-C Hub');
    assert('returns undefined for miss',  getProductById(99), undefined);
  });

  describe('products › getInStockProducts', () => {
    const inStock = getInStockProducts();
    assert('excludes out-of-stock items', inStock.every(p => p.stock > 0), true);
    assert('Desk Lamp is excluded',       inStock.find(p => p.name === 'Desk Lamp LED'), undefined);
  });

  describe('products › formatProduct', () => {
    const p = formatProduct(getProductById(1));
    assert('adds slug',           p.slug,           'wireless-keyboard');
    assert('adds formattedPrice', p.formattedPrice, '$49.99');
    assert('adds inStock flag',   p.inStock,        true);
  });
};
