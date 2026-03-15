/**
 * app.js – entry point
 *
 * A minimal HTTP server (no external dependencies) that exposes
 * a few JSON endpoints for the Shopmate product catalogue.
 *
 * Routes:
 *   GET /            → HTML status page
 *   GET /products    → all products (JSON)
 *   GET /products/in-stock → in-stock products (JSON)
 *   GET /products/:id      → single product (JSON)
 */

const http    = require('http');
const fs      = require('fs');
const path    = require('path');
const { getAllProducts, getProductById, getInStockProducts, formatProduct } = require('./products');

const PORT    = process.env.PORT || 4000;
const VERSION = require('../package.json').version;

function send(res, statusCode, body, contentType = 'application/json') {
  res.writeHead(statusCode, { 'Content-Type': contentType });
  res.end(typeof body === 'string' ? body : JSON.stringify(body, null, 2));
}

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  if (url === '/') {
    const html = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
    return send(res, 200, html, 'text/html');
  }

  if (url === '/products') {
    return send(res, 200, getAllProducts().map(formatProduct));
  }

  if (url === '/products/in-stock') {
    return send(res, 200, getInStockProducts().map(formatProduct));
  }

  const match = url.match(/^\/products\/(\d+)$/);
  if (match) {
    const product = getProductById(Number(match[1]));
    if (!product) return send(res, 404, { error: 'Product not found' });
    return send(res, 200, formatProduct(product));
  }

  send(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Shopmate v${VERSION} running → http://localhost:${PORT}`);
});
