import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(import.meta.dirname, '..');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

test('Includes Bootstrap 5 CSS and JS bundle', () => {
  assert.match(html, /bootstrap@5\.3\.3\/dist\/css\/bootstrap\.min\.css/);
  assert.match(html, /bootstrap@5\.3\.3\/dist\/js\/bootstrap\.bundle\.min\.js/);
});

test('Implements responsive Bootstrap 12-column grid layout', () => {
  assert.match(html, /class="container\b/);
  assert.match(html, /class="row\b/);
  assert.match(html, /col-12 col-lg-6/);
  assert.match(html, /img-fluid/);
  assert.match(html, /btn btn-primary/);
});

test('Includes accessible navbar toggle and landmark semantics', () => {
  assert.match(html, /aria-controls="mainNav"/);
  assert.match(html, /<main\b/);
  assert.match(html, /<footer\b/);
});
