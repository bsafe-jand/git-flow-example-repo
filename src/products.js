/**
 * products.js – product catalogue module
 */

const { slugify, formatPrice } = require('./utils');

const catalogue = [
  { id: 1, name: 'Wireless Keyboard', price: 49.99, stock: 120 },
  { id: 2, name: 'USB-C Hub',         price: 34.99, stock: 85  },
  { id: 3, name: 'Webcam HD 1080p',   price: 79.99, stock: 40  },
  { id: 4, name: 'Laptop Stand',      price: 27.50, stock: 200 },
  { id: 5, name: 'Desk Lamp LED',     price: 22.00, stock: 0   },
];

/**
 * Returns all products.
 * @returns {object[]}
 */
function getAllProducts() {
  return catalogue;
}

/**
 * Finds a product by its numeric id.
 * @param {number} id
 * @returns {object|undefined}
 */
function getProductById(id) {
  return catalogue.find((p) => p.id === id);
}

/**
 * Returns only in-stock products.
 * @returns {object[]}
 */
function getInStockProducts() {
  return catalogue.filter((p) => p.stock > 0);
}

/**
 * Formats a product for display.
 * @param {object} product
 * @returns {object}
 */
function formatProduct(product) {
  return {
    ...product,
    slug:           slugify(product.name),
    formattedPrice: formatPrice(product.price),
    inStock:        product.stock > 0,
  };
}

module.exports = { getAllProducts, getProductById, getInStockProducts, formatProduct };
