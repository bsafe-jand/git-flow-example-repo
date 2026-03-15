/**
 * runner.js – minimal test runner (no external dependencies)
 *
 * Usage:  node tests/runner.js
 */

let passed = 0;
let failed = 0;

function assert(description, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) {
    console.log(`  ✓  ${description}`);
    passed++;
  } else {
    console.error(`  ✗  ${description}`);
    console.error(`       expected: ${JSON.stringify(expected)}`);
    console.error(`       received: ${JSON.stringify(actual)}`);
    failed++;
  }
}

function describe(suite, fn) {
  console.log(`\n${suite}`);
  fn();
}

// Load test suites
require('./utils.test')({ describe, assert });
require('./products.test')({ describe, assert });

// Summary
console.log(`\n${'─'.repeat(40)}`);
console.log(`  ${passed} passed  |  ${failed} failed`);
console.log('─'.repeat(40));
if (failed > 0) process.exit(1);
